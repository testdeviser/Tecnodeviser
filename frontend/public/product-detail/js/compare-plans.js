/* Dynamic plan comparison */
(function () {
  'use strict';

  var table = document.getElementById('comparisonTable');
  if (!table) return;

  var apiUrl = table.dataset.apiUrl;
  var projectName = document.getElementById('projectName');
  var planCount = document.getElementById('planCount');
  var planCountLabel = document.getElementById('planCountLabel');
  var featuredPlanLink = document.getElementById('featuredPlanLink');

  function element(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function showStatus(title, message, isLoading) {
    table.replaceChildren();
    table.style.setProperty('--plan-count', '1');
    table.style.setProperty('--table-min-width', '100%');

    var status = element('div', 'fc-status');
    status.setAttribute('role', isLoading ? 'status' : 'alert');
    if (isLoading) status.appendChild(element('span', 'fc-loader'));
    status.appendChild(element('strong', '', title));
    status.appendChild(element('p', '', message));

    if (!isLoading) {
      var retry = element('button', 'fc-retry', 'Try again');
      retry.type = 'button';
      retry.addEventListener('click', loadPlans);
      status.appendChild(retry);
    }

    table.appendChild(status);
  }

  function featureName(feature) {
    if (typeof feature === 'string') return feature.trim();
    if (feature && typeof feature.name === 'string') return feature.name.trim();
    return '';
  }

  function normalisePlan(plan) {
    return {
      id: plan.id,
      name: String(plan.plan_name || 'Plan').trim(),
      price: Number(plan.plan_price),
      duration: Number(plan.plan_duration),
      features: Array.isArray(plan.features)
        ? plan.features.map(featureName).filter(Boolean)
        : [],
      project: plan.project || {}
    };
  }

  function formatMoney(value) {
    if (!Number.isFinite(value)) return 'Price unavailable';
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: value % 1 === 0 ? 0 : 2,
      maximumFractionDigits: 2
    }).format(value);
  }

  function formatDuration(days) {
    if (!Number.isFinite(days) || days <= 0) return 'Duration unavailable';
    return days + (days === 1 ? ' day' : ' days');
  }

  function checkoutUrl(plan) {
    var params = new URLSearchParams({
      project: String(plan.project.id || 1),
      plan: String(plan.id)
    });
    return '/checkout/auth?' + params.toString();
  }

  function comparisonMark(included) {
    var mark = element('span', 'fc-mark ' + (included ? 'yes' : 'no'));
    mark.setAttribute('aria-label', included ? 'Included' : 'Not included');

    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', included ? '13' : '10');
    svg.setAttribute('height', included ? '13' : '10');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', included ? '3.2' : '3');
    svg.setAttribute('stroke-linecap', 'round');
    if (included) svg.setAttribute('stroke-linejoin', 'round');

    var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', included ? 'M4 12.5l5 5L20 6.5' : 'M6 6l12 12M18 6L6 18');
    svg.appendChild(path);
    mark.appendChild(svg);
    return mark;
  }

  function renderPlans(rawPlans) {
    var plans = rawPlans.map(normalisePlan);
    if (!plans.length) {
      planCount.textContent = '0';
      planCountLabel.textContent = 'Plans';
      table.setAttribute('aria-busy', 'false');
      showStatus('No plans available', 'There are currently no active plans to compare.', false);
      return;
    }

    var featuredIndex = plans.reduce(function (bestIndex, plan, index) {
      return plan.price > plans[bestIndex].price ? index : bestIndex;
    }, 0);
    var featureLabels = new Map();

    plans.forEach(function (plan) {
      plan.featureKeys = new Set();
      plan.features.forEach(function (feature) {
        var key = feature.toLocaleLowerCase();
        plan.featureKeys.add(key);
        if (!featureLabels.has(key)) featureLabels.set(key, feature);
      });
    });

    var minWidth = Math.max(760, 220 + plans.length * 180);
    table.style.setProperty('--plan-count', String(plans.length));
    table.style.setProperty('--table-min-width', minWidth + 'px');
    table.replaceChildren();

    var header = element('div', 'fc-header');
    header.setAttribute('role', 'row');
    var corner = element('div', 'fc-corner');
    corner.appendChild(element('span', 'pc-label', 'Features'));
    header.appendChild(corner);

    plans.forEach(function (plan, index) {
      var isFeatured = index === featuredIndex && plans.length > 1;
      var card = element('div', 'fc-plan' + (isFeatured ? ' is-pop' : ''));
      card.setAttribute('role', 'columnheader');
      card.appendChild(element('span', 'fc-num', String(index + 1).padStart(2, '0')));
      card.appendChild(element('span', 'fc-name', plan.name));
      card.appendChild(element('span', 'fc-price', formatMoney(plan.price)));
      card.appendChild(element('span', 'fc-tag', formatDuration(plan.duration)));

      var buy = element('a', 'fc-btn' + (isFeatured ? ' primary' : ''), 'Buy Now');
      buy.href = checkoutUrl(plan);
      buy.setAttribute('aria-label', 'Buy the ' + plan.name + ' plan');
      card.appendChild(buy);
      header.appendChild(card);
    });
    table.appendChild(header);

    table.appendChild(element('div', 'fc-group', 'Plan features'));

    featureLabels.forEach(function (label, key) {
      var row = element('div', 'fc-row');
      row.setAttribute('role', 'row');
      row.appendChild(element('span', 'fc-feature', label));

      plans.forEach(function (plan, index) {
        var cell = element('span', 'fc-cell' + (index === featuredIndex && plans.length > 1 ? ' is-pop' : ''));
        cell.setAttribute('role', 'cell');
        cell.appendChild(comparisonMark(plan.featureKeys.has(key)));
        row.appendChild(cell);
      });
      table.appendChild(row);
    });

    if (!featureLabels.size) {
      var empty = element('div', 'fc-status');
      empty.appendChild(element('strong', '', 'No features listed'));
      empty.appendChild(element('p', '', 'These plans do not have comparison features yet.'));
      table.appendChild(empty);
    }

    var project = plans[0].project;
    if (project && project.name) {
      projectName.textContent = project.name;
      document.title = project.name + ' | Compare Plans';
      table.setAttribute('aria-label', project.name + ' plan comparison');
    }

    planCount.textContent = String(plans.length);
    planCountLabel.textContent = plans.length === 1 ? 'Plan' : 'Plans';
    var featuredPlan = plans[featuredIndex];
    featuredPlanLink.textContent = 'Choose ' + featuredPlan.name + ' →';
    featuredPlanLink.href = checkoutUrl(featuredPlan);
    table.setAttribute('aria-busy', 'false');
  }

  async function loadPlans() {
    table.setAttribute('aria-busy', 'true');
    showStatus('Loading plans', 'Fetching the latest prices and features…', true);

    try {
      var response = await fetch(apiUrl, {
        method: 'GET',
        headers: { Accept: 'application/json' },
        cache: 'no-store'
      });
      if (!response.ok) throw new Error('The plans service returned HTTP ' + response.status + '.');

      var payload = await response.json();
      if (!payload || !Array.isArray(payload.data)) {
        throw new Error('The plans service returned an invalid response.');
      }
      renderPlans(payload.data);
    } catch (error) {
      table.setAttribute('aria-busy', 'false');
      showStatus(
        'Unable to load plans',
        (error && error.message ? error.message + ' ' : '') + 'Check that the API is available and permits requests from this site.',
        false
      );
    }
  }

  loadPlans();
})();
