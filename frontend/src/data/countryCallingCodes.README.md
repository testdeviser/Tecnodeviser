# Country calling codes

`countryCallingCodes.json` drives the course enquiry phone selector. It contains ISO region codes, English country/territory names, and international calling prefixes. Countries sharing a calling prefix remain separate choices.

Calling prefixes are derived from Google's libphonenumber `resources/PhoneNumberMetadata.xml`:
https://github.com/google/libphonenumber/blob/master/resources/PhoneNumberMetadata.xml

Source copyright: The Libphonenumber Authors. Source license: Apache License 2.0 (https://www.apache.org/licenses/LICENSE-2.0).
English region names are generated with JavaScript `Intl.DisplayNames`. Snapshot retrieved 2026-10-15. Non-geographical service codes (`001`) are excluded.

The JSON is bundled with the frontend, so searching does not require an external API. To update, regenerate the region and `countryCode` pairs from the source XML, map region names with `Intl.DisplayNames`, and sort by name. Keep each ISO code unique and dial codes in `+` followed by digits format.
