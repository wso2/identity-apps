---
"@wso2is/common.users.v1": patch
"@wso2is/admin.users.v1": patch
"@wso2is/console": patch
"@wso2is/myaccount": patch
---

Stop treating the string "false" in the emailVerified and phoneVerified claims as verified when preparing the user profile form. This fixes the "Unable to verify multiple email addresses simultaneously" error when verifying an email address after the primary email was changed.
