<?php
/**
 * Plugin Name: Careers API
 * Description: Public read-only API for active Job Openings and their ACF detail fields.
 * Version: 1.3.0
 */

defined('ABSPATH') || exit;

// Enable native Excerpt and Tags after the job post type is registered.
add_action('init', function () {
    add_post_type_support('job_opening', 'excerpt');
    register_taxonomy_for_object_type('post_tag', 'job_opening');
}, 100);

// API property names map to the field names in the existing ACF Job Opening group.
function careers_api_section_fields() {
    return array(
        'responsibilities' => 'responsibilities',
        'requirements' => 'requirements',
        'preferredQualifications' => 'preferred_qualifications',
        'note' => 'note',
    );
}

function careers_api_has_section_content($post_id) {
    foreach (careers_api_section_fields() as $meta_key) {
        $value = get_post_meta($post_id, $meta_key, true);
        if (!is_string($value)) {
            continue;
        }
        $text = html_entity_decode(wp_strip_all_tags($value), ENT_QUOTES, 'UTF-8');
        if (trim(str_replace("\xc2\xa0", ' ', $text)) !== '') {
            return true;
        }
    }
    return false;
}

// ACF owns the editor UI, nonce validation, and field saves.
// Run after ACF saves the values (default priority 10).
add_action('acf/save_post', function ($post_id) {
    if ((!is_int($post_id) && !ctype_digit((string) $post_id)) ||
        get_post_type((int) $post_id) !== 'job_opening' ||
        (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) ||
        wp_is_post_revision((int) $post_id) || wp_is_post_autosave((int) $post_id) ||
        !current_user_can('edit_post', (int) $post_id)) {
        return;
    }
    // Remember migration so clearing every section does not restore old content.
    if (careers_api_has_section_content((int) $post_id)) {
        update_post_meta((int) $post_id, '_careers_sections_enabled', '1');
    }
}, 20);

add_action('rest_api_init', function () {
    register_rest_route('careers/v1', '/jobs', array(
        'methods' => WP_REST_Server::READABLE,
        'permission_callback' => '__return_true',
        'args' => array('slug' => array(
            'type' => 'string',
            'sanitize_callback' => 'sanitize_title',
        )),
        'callback' => function (WP_REST_Request $request) {
            $args = array(
                'post_type' => 'job_opening',
                'post_status' => 'publish',
                'has_password' => false,
                'posts_per_page' => -1,
                'no_found_rows' => true,
                'orderby' => array('menu_order' => 'ASC', 'date' => 'DESC'),
                // Match the existing careers.php Active toggle exactly.
                'meta_query' => array(array(
                    'key' => '_job_active',
                    'value' => 'true',
                    'compare' => '=',
                )),
            );
            $slug = $request->get_param('slug');
            if ($slug) {
                $args['name'] = $slug;
                $args['posts_per_page'] = 1;
            }
            $query = new WP_Query($args);

            $jobs = array();
            foreach ($query->posts as $post) {
                $text = $post->post_excerpt ?: $post->post_content;
                $description = wp_trim_words(wp_strip_all_tags(strip_shortcodes($text)), 35, '…');
                $jobs[] = array(
                    'id' => $post->ID,
                    'slug' => $post->post_name,
                    'title' => html_entity_decode(wp_strip_all_tags(get_the_title($post)), ENT_QUOTES, 'UTF-8'),
                    'location' => (string) get_post_meta($post->ID, 'location', true),
                    'jobType' => (string) get_post_meta($post->ID, 'job_type', true),
                    'experience' => (string) get_post_meta($post->ID, 'experience', true),
                    'shortDescription' => html_entity_decode($description, ENT_QUOTES, 'UTF-8'),
                    'link' => '/careers/' . rawurlencode($post->post_name),
                );
                if ($slug) {
                    $terms = get_the_terms($post->ID, 'post_tag');
                    $tags = array();
                    if ($terms && !is_wp_error($terms)) {
                        foreach ($terms as $term) {
                            $tags[] = array(
                                'id' => (int) $term->term_id,
                                'name' => html_entity_decode(wp_strip_all_tags($term->name), ENT_QUOTES, 'UTF-8'),
                                'slug' => $term->slug,
                            );
                        }
                    }
                    $jobs[count($jobs) - 1]['tags'] = $tags;
                    // Return safe editor HTML, without executing embedded shortcodes.
                    $jobs[count($jobs) - 1]['content'] = wp_kses_post(wpautop(strip_shortcodes($post->post_content)));
                    $sections = array();
                    foreach (careers_api_section_fields() as $key => $meta_key) {
                        $value = get_post_meta($post->ID, $meta_key, true);
                        $value = is_string($value) ? $value : '';
                        $sections[$key] = wp_kses_post(wpautop(strip_shortcodes($value)));
                    }
                    $jobs[count($jobs) - 1]['sectionsEnabled'] = get_post_meta($post->ID, '_careers_sections_enabled', true) === '1' || careers_api_has_section_content($post->ID);
                    $jobs[count($jobs) - 1]['sections'] = $sections;
                }
            }

            $response = new WP_REST_Response($jobs, 200);
            $response->header('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
            return $response;
        },
    ));
});
