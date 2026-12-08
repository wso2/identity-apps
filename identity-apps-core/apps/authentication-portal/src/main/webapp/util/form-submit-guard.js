/**
 * Copyright (c) 2026, WSO2 LLC. (https://www.wso2.com).
 *
 * WSO2 LLC. licenses this file to you under the Apache License,
 * Version 2.0 (the "License"); you may not use this file except
 * in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied. See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

/**
 * Prevents a form from being submitted again while the first request is still in flight.
 *
 * Usage: FormSubmitGuard.guard(form, { validate: function () { return true; } });
 *
 * - The flag is stored in form.dataset.submitted and is set only after validation passes.
 * - The flag is cleared when the page is restored from the back-forward cache.
 * - When jQuery is available the handler is bound through jQuery, so submissions triggered with
 *   $(form).submit() are guarded as well. Native form.submit() calls skip submit handlers and must not be used
 *   on guarded forms.
 */
var FormSubmitGuard = (function (window, document) {
    "use strict";

    var guardedForms = [];

    function release(form) {
        delete form.dataset.submitted;
    }

    function guard(form, options) {
        if (typeof form === "string") {
            form = document.getElementById(form);
        }
        if (!form || guardedForms.indexOf(form) !== -1) {
            return;
        }
        options = options || {};
        guardedForms.push(form);

        var onSubmit = function (e) {
            if (form.dataset.submitted === "true") {
                console.warn("Prevented a possible double submit event");
                e.preventDefault();
                return false;
            }
            // Another handler has already cancelled this submission.
            if (e.isDefaultPrevented ? e.isDefaultPrevented() : e.defaultPrevented) {
                return;
            }
            if (typeof options.validate === "function" && options.validate() === false) {
                e.preventDefault();
                return false;
            }
            form.dataset.submitted = "true";
        };

        if (window.jQuery) {
            window.jQuery(form).on("submit", onSubmit);
        } else {
            form.addEventListener("submit", onSubmit);
        }
    }

    window.addEventListener("pageshow", function (e) {
        if (e.persisted) {
            guardedForms.forEach(release);
        }
    });

    return {
        guard: guard,
        release: release
    };
})(window, document);
