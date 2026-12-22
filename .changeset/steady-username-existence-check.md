---
"@wso2is/admin.users.v1": patch
"@wso2is/console": patch
---

Check whether a username already exists only after the user stops typing in the add user wizard, so the Next button no longer flickers into its loading state on every keystroke, and no longer stays in the loading state when the check fails with an error other than 500.
