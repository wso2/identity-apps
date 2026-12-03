# @wso2is/admin.applications.v1

## 2.46.5

### Patch Changes

- [#10994](https://github.com/wso2/identity-apps/pull/10994) [`1b89f7baa4fd1011e0ffdc9c8a1b1d91cbe65efc`](https://github.com/wso2/identity-apps/commit/1b89f7baa4fd1011e0ffdc9c8a1b1d91cbe65efc) Thanks [@AfraHussaindeen](https://github.com/AfraHussaindeen)! - Keep the `regexp=` prefix of a regex callback URL when the OIDC Protocol tab is saved. A single `regexp=(...)` callback is no longer unwrapped to a plain URL, a regex stored without parentheses is shown as one chip and saved with enclosing parentheses, and one with a numbered backreference is kept unchanged.

- Updated dependencies [[`1b89f7baa4fd1011e0ffdc9c8a1b1d91cbe65efc`](https://github.com/wso2/identity-apps/commit/1b89f7baa4fd1011e0ffdc9c8a1b1d91cbe65efc)]:
  - @wso2is/react-components@2.10.7

## 2.46.4

### Patch Changes

- [#11017](https://github.com/wso2/identity-apps/pull/11017) [`d4e8abbfcb239863bbb9d70ec2dd558f5a863130`](https://github.com/wso2/identity-apps/commit/d4e8abbfcb239863bbb9d70ec2dd558f5a863130) Thanks [@AfraHussaindeen](https://github.com/AfraHussaindeen)! - Keep the stored application access token and refresh token expiry values when their fields are hidden on the OIDC protocol tab, instead of replacing them with the server defaults on update.

## 2.46.3

### Patch Changes

- [#10782](https://github.com/wso2/identity-apps/pull/10782) [`ddafcc57a870e4c56a83b819f6dffe80f53eecd8`](https://github.com/wso2/identity-apps/commit/ddafcc57a870e4c56a83b819f6dffe80f53eecd8) Thanks [@VIHANGAGIT](https://github.com/VIHANGAGIT)! - Allow organizations to create application roles and use their organization roles for shared applications when the owner enables organization custom roles.

- Updated dependencies [[`ddafcc57a870e4c56a83b819f6dffe80f53eecd8`](https://github.com/wso2/identity-apps/commit/ddafcc57a870e4c56a83b819f6dffe80f53eecd8)]:
  - @wso2is/admin.core.v1@2.65.2
  - @wso2is/admin.extensions.v1@2.44.4
  - @wso2is/admin.roles.v2@2.27.389
  - @wso2is/i18n@2.63.7

## 2.46.2

### Patch Changes

- [#10903](https://github.com/wso2/identity-apps/pull/10903) [`29e749fba7d2b4ea7a377eee34b86cd014edab4e`](https://github.com/wso2/identity-apps/commit/29e749fba7d2b4ea7a377eee34b86cd014edab4e) Thanks [@pamodaaw](https://github.com/pamodaaw)! - Add Authsignal local authenticator tile to the connections page and its icon to the login page

- Updated dependencies [[`29e749fba7d2b4ea7a377eee34b86cd014edab4e`](https://github.com/wso2/identity-apps/commit/29e749fba7d2b4ea7a377eee34b86cd014edab4e)]:
  - @wso2is/admin.connections.v1@2.44.0
  - @wso2is/admin.identity-providers.v1@2.30.0
  - @wso2is/i18n@2.62.1

## 2.46.1

### Patch Changes

- [#10881](https://github.com/wso2/identity-apps/pull/10881) [`3cbda42484a86ce36989612ae754a4700c992062`](https://github.com/wso2/identity-apps/commit/3cbda42484a86ce36989612ae754a4700c992062) Thanks [@sadilchamishka](https://github.com/sadilchamishka)! - Fix updating an outbound provisioner of an application sending an empty connection name

## 2.46.0

### Minor Changes

- [#10864](https://github.com/wso2/identity-apps/pull/10864) [`6d181479625ddee1f44af662368a3f17e6694926`](https://github.com/wso2/identity-apps/commit/6d181479625ddee1f44af662368a3f17e6694926) Thanks [@shashimalcse](https://github.com/shashimalcse)! - Let admins enable Client ID Metadata Documents (CIMD) for the organization from the Application Settings page. The page now shows the Dynamic Client Registration and Client ID Metadata Documents settings as separate sections, saved with one Update button.

### Patch Changes

- Updated dependencies [[`6d181479625ddee1f44af662368a3f17e6694926`](https://github.com/wso2/identity-apps/commit/6d181479625ddee1f44af662368a3f17e6694926)]:
  - @wso2is/i18n@2.58.0

## 2.45.0

### Minor Changes

- [#10826](https://github.com/wso2/identity-apps/pull/10826) [`32cefa73156035e070ea46c0318578d83544f4c6`](https://github.com/wso2/identity-apps/commit/32cefa73156035e070ea46c0318578d83544f4c6) Thanks [@shashimalcse](https://github.com/shashimalcse)! - Let admins register known MCP clients, such as Claude and Visual Studio Code, from the MCP Client template in one click. IS retrieves and checks each client's Client ID Metadata Document (CIMD), and the application is created from the values in that document. The list of known clients comes from the deployment config (`extensions.mcpKnownClients`). Any other client can be added from its metadata document URL, after the admin reviews what the document declares.

### Patch Changes

- Updated dependencies [[`32cefa73156035e070ea46c0318578d83544f4c6`](https://github.com/wso2/identity-apps/commit/32cefa73156035e070ea46c0318578d83544f4c6)]:
  - @wso2is/admin.application-templates.v1@1.7.0
  - @wso2is/i18n@2.55.0

## 2.44.6

### Patch Changes

- [#10779](https://github.com/wso2/identity-apps/pull/10779) [`8c82133e03c71712d82f5bf7e30490009834f5bb`](https://github.com/wso2/identity-apps/commit/8c82133e03c71712d82f5bf7e30490009834f5bb) Thanks [@AfraHussaindeen](https://github.com/AfraHussaindeen)! - Show the ELK Analytics configuration for the Rule-Based adaptive authentication template

- Updated dependencies [[`8c82133e03c71712d82f5bf7e30490009834f5bb`](https://github.com/wso2/identity-apps/commit/8c82133e03c71712d82f5bf7e30490009834f5bb)]:
  - @wso2is/admin.login-flow-builder.v1@2.29.17
  - @wso2is/i18n@2.50.1

## 2.44.5

### Patch Changes

- [#10724](https://github.com/wso2/identity-apps/pull/10724) [`a291686630952bd31c1a6b605f31790ee99bd364`](https://github.com/wso2/identity-apps/commit/a291686630952bd31c1a6b605f31790ee99bd364) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Show each application's own default subject identifier, list every available attribute in the subject attribute dropdown, and let the subject attribute's Requested and Mandatory states follow the makeSubjectMandatory config

- Updated dependencies [[`a218d70a8b9bfe2f0ddbdab6c06ba3af393610fe`](https://github.com/wso2/identity-apps/commit/a218d70a8b9bfe2f0ddbdab6c06ba3af393610fe), [`47e361c251f999f5bae3b776368dbcfc600d4b8e`](https://github.com/wso2/identity-apps/commit/47e361c251f999f5bae3b776368dbcfc600d4b8e), [`a291686630952bd31c1a6b605f31790ee99bd364`](https://github.com/wso2/identity-apps/commit/a291686630952bd31c1a6b605f31790ee99bd364)]:
  - @wso2is/admin.claims.v1@2.31.6
  - @wso2is/admin.console-settings.v1@2.26.50
  - @wso2is/admin.users.v1@2.38.55
  - @wso2is/admin.extensions.v1@2.44.1
  - @wso2is/i18n@2.46.3

## 2.44.4

### Patch Changes

- [#10712](https://github.com/wso2/identity-apps/pull/10712) [`e39d187ca581475aa1cb7124c3c01e714a16a762`](https://github.com/wso2/identity-apps/commit/e39d187ca581475aa1cb7124c3c01e714a16a762) Thanks [@sadilchamishka](https://github.com/sadilchamishka)! - Fix the login flow editor crashing when the preferred flow builder mode is unavailable

- Updated dependencies [[`e39d187ca581475aa1cb7124c3c01e714a16a762`](https://github.com/wso2/identity-apps/commit/e39d187ca581475aa1cb7124c3c01e714a16a762)]:
  - @wso2is/admin.login-flow-builder.v1@2.29.15

## 2.44.3

### Patch Changes

- [#10689](https://github.com/wso2/identity-apps/pull/10689) [`49008ebcbbda4e23bfe94dfb7e2da4c604b1edcd`](https://github.com/wso2/identity-apps/commit/49008ebcbbda4e23bfe94dfb7e2da4c604b1edcd) Thanks [@RovinKYK](https://github.com/RovinKYK)! - Add application level token exchange scope restriction configuration to Console

* [#10705](https://github.com/wso2/identity-apps/pull/10705) [`963ac66647e4637075b9dfcafefd5e7cc8ffc5b2`](https://github.com/wso2/identity-apps/commit/963ac66647e4637075b9dfcafefd5e7cc8ffc5b2) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Refresh the inbound protocol configuration after an application version update

* Updated dependencies [[`49008ebcbbda4e23bfe94dfb7e2da4c604b1edcd`](https://github.com/wso2/identity-apps/commit/49008ebcbbda4e23bfe94dfb7e2da4c604b1edcd)]:
  - @wso2is/i18n@2.46.2

## 2.44.2

### Patch Changes

- [#10696](https://github.com/wso2/identity-apps/pull/10696) [`cda502803158435d0035b59d88d02c81bc934ad5`](https://github.com/wso2/identity-apps/commit/cda502803158435d0035b59d88d02c81bc934ad5) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Fix the application dropdown in the branding page not filtering results when a search term is typed

* [#10682](https://github.com/wso2/identity-apps/pull/10682) [`40557c5ac24c07c6c14b3e02e9041be42312f48d`](https://github.com/wso2/identity-apps/commit/40557c5ac24c07c6c14b3e02e9041be42312f48d) Thanks [@KD23243](https://github.com/KD23243)! - Accept any absolute URI as a SAML assertion audience, and stop hiding stored audiences that are not
  conventional URLs. Audience entry previously required a `<scheme>://<authority>` shape, which rejected
  URNs such as `urn:amazon:webservices`, and values failing the URL check were dropped at render, so a
  non-compliant audience already present in the assertion could be neither seen nor removed. The non-TLS
  warning on URL chips is also narrowed to plain `http`, so schemes with no transport of their own — such
  as mobile deep links — are no longer flagged as insecure.
* Updated dependencies [[`994927c01a532527e0271ffa16484f013978cd3e`](https://github.com/wso2/identity-apps/commit/994927c01a532527e0271ffa16484f013978cd3e), [`cda502803158435d0035b59d88d02c81bc934ad5`](https://github.com/wso2/identity-apps/commit/cda502803158435d0035b59d88d02c81bc934ad5), [`40557c5ac24c07c6c14b3e02e9041be42312f48d`](https://github.com/wso2/identity-apps/commit/40557c5ac24c07c6c14b3e02e9041be42312f48d)]:
  - @wso2is/admin.users.v1@2.38.54
  - @wso2is/admin.branding.v1@2.32.173
  - @wso2is/core@2.13.7
  - @wso2is/react-components@2.10.6

## 2.44.1

### Patch Changes

- [#10652](https://github.com/wso2/identity-apps/pull/10652) [`2c37f26f43c1fa345acab92115e18c82f49fa24d`](https://github.com/wso2/identity-apps/commit/2c37f26f43c1fa345acab92115e18c82f49fa24d) Thanks [@NutharaNR](https://github.com/NutharaNR)! - Enable agent management and agent sign-in configuration in sub-organizations and preserve the existing agent owner when updating agent information

* [#10683](https://github.com/wso2/identity-apps/pull/10683) [`f88857e0bce6e59be712b785e5be03d3fd2fd330`](https://github.com/wso2/identity-apps/commit/f88857e0bce6e59be712b785e5be03d3fd2fd330) Thanks [@RushanNanayakkara](https://github.com/RushanNanayakkara)! - Add an opt in option to route applications that rename attributes through a custom claim dialect to the local dialect attribute selector

* Updated dependencies [[`2c37f26f43c1fa345acab92115e18c82f49fa24d`](https://github.com/wso2/identity-apps/commit/2c37f26f43c1fa345acab92115e18c82f49fa24d), [`f88857e0bce6e59be712b785e5be03d3fd2fd330`](https://github.com/wso2/identity-apps/commit/f88857e0bce6e59be712b785e5be03d3fd2fd330), [`ade6da5f684fa674369bb0a56813a6b0d45c4111`](https://github.com/wso2/identity-apps/commit/ade6da5f684fa674369bb0a56813a6b0d45c4111)]:
  - @wso2is/admin.core.v1@2.59.6
  - @wso2is/admin.roles.v2@2.27.387
  - @wso2is/admin.identity-providers.v1@2.29.3
  - @wso2is/admin.connections.v1@2.42.1

## 2.44.0

### Minor Changes

- [#10679](https://github.com/wso2/identity-apps/pull/10679) [`8712ebbd15611b50ec27d41d0246e7f273d83df2`](https://github.com/wso2/identity-apps/commit/8712ebbd15611b50ec27d41d0246e7f273d83df2) Thanks [@Lakshan-Banneheke](https://github.com/Lakshan-Banneheke)! - Gate the enable/disable toggles of applications, enterprise connections and organizations behind the new `toggleEnable` feature gate flags, surface a plan limit exceeded alert on the respective listing pages, and refresh the feature gate after deleting one of these resources so the gate clears without a page reload

### Patch Changes

- [#10650](https://github.com/wso2/identity-apps/pull/10650) [`7c629fa28df75cb527c01f24a12b10ff165ece22`](https://github.com/wso2/identity-apps/commit/7c629fa28df75cb527c01f24a12b10ff165ece22) Thanks [@KD23243](https://github.com/KD23243)! - Keep the resolved default subject identifier when no subject claim is configured

- Updated dependencies [[`8712ebbd15611b50ec27d41d0246e7f273d83df2`](https://github.com/wso2/identity-apps/commit/8712ebbd15611b50ec27d41d0246e7f273d83df2)]:
  - @wso2is/admin.organizations.v1@2.29.0
  - @wso2is/admin.feature-gate.v1@1.10.0
  - @wso2is/admin.connections.v1@2.42.0
  - @wso2is/admin.extensions.v1@2.44.0
  - @wso2is/access-control@3.7.0
  - @wso2is/i18n@2.46.0

## 2.43.20

### Patch Changes

- [#10653](https://github.com/wso2/identity-apps/pull/10653) [`455c2bda8975febc2eb9f69bc5d50b4db9f2c724`](https://github.com/wso2/identity-apps/commit/455c2bda8975febc2eb9f69bc5d50b4db9f2c724) Thanks [@ashanthamara](https://github.com/ashanthamara)! - Add IDP sharing UI

- Updated dependencies [[`455c2bda8975febc2eb9f69bc5d50b4db9f2c724`](https://github.com/wso2/identity-apps/commit/455c2bda8975febc2eb9f69bc5d50b4db9f2c724)]:
  - @wso2is/admin.connections.v1@2.41.0
  - @wso2is/admin.identity-providers.v1@2.29.2
  - @wso2is/admin.core.v1@2.59.4
  - @wso2is/i18n@2.45.8

## 2.43.19

### Patch Changes

- [#10655](https://github.com/wso2/identity-apps/pull/10655) [`1a64c4996de3b9cb1ab42f48f074089cc725cac7`](https://github.com/wso2/identity-apps/commit/1a64c4996de3b9cb1ab42f48f074089cc725cac7) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Respect the `makeSubjectMandatory` config when persisting the subject claim's mandatory flag, instead of always forcing it to mandatory regardless of the config value

- Updated dependencies [[`1a64c4996de3b9cb1ab42f48f074089cc725cac7`](https://github.com/wso2/identity-apps/commit/1a64c4996de3b9cb1ab42f48f074089cc725cac7)]:
  - @wso2is/admin.extensions.v1@2.43.12

## 2.43.18

### Patch Changes

- [#10660](https://github.com/wso2/identity-apps/pull/10660) [`642d59bbd6f4ee2742c40f606dafd0c00614c0fb`](https://github.com/wso2/identity-apps/commit/642d59bbd6f4ee2742c40f606dafd0c00614c0fb) Thanks [@JeethJJ](https://github.com/JeethJJ)! - Fix the API Authorization tab not rendering for multi-protocol applications when the OIDC protocol is not first in the inbound protocol list.

- Updated dependencies [[`3694e431ce7255f87924ae5d6312b13415902f33`](https://github.com/wso2/identity-apps/commit/3694e431ce7255f87924ae5d6312b13415902f33)]:
  - @wso2is/admin.branding.v1@2.32.172
  - @wso2is/admin.connections.v1@2.40.1
  - @wso2is/admin.core.v1@2.59.2
  - @wso2is/admin.extensions.v1@2.43.11
  - @wso2is/admin.server-configurations.v1@2.38.59

## 2.43.17

### Patch Changes

- [#10656](https://github.com/wso2/identity-apps/pull/10656) [`021521ffd4fd9cd38872723c06826739f88ee548`](https://github.com/wso2/identity-apps/commit/021521ffd4fd9cd38872723c06826739f88ee548) Thanks [@savindi7](https://github.com/savindi7)! - Use product name config in Try it app.

- Updated dependencies [[`fd9aa87db360d2d96fdf310b97a65896324323b1`](https://github.com/wso2/identity-apps/commit/fd9aa87db360d2d96fdf310b97a65896324323b1)]:
  - @wso2is/admin.claims.v1@2.31.5

## 2.43.16

### Patch Changes

- [#10636](https://github.com/wso2/identity-apps/pull/10636) [`787918ac3a885ee9d0b49c883558bb1f1fcbc5b8`](https://github.com/wso2/identity-apps/commit/787918ac3a885ee9d0b49c883558bb1f1fcbc5b8) Thanks [@Malith-19](https://github.com/Malith-19)! - Hide app native authentication and client attestation settings for non-OIDC applications in the application advanced settings tab

- Updated dependencies [[`787918ac3a885ee9d0b49c883558bb1f1fcbc5b8`](https://github.com/wso2/identity-apps/commit/787918ac3a885ee9d0b49c883558bb1f1fcbc5b8)]:
  - @wso2is/i18n@2.45.4

## 2.43.15

### Patch Changes

- [#10587](https://github.com/wso2/identity-apps/pull/10587) [`6185b49b267390c79cc3bf7fa7d51de6ccaa813d`](https://github.com/wso2/identity-apps/commit/6185b49b267390c79cc3bf7fa7d51de6ccaa813d) Thanks [@AfraHussaindeen](https://github.com/AfraHussaindeen)! - Add multiple client secrets support for OAuth/OIDC application

- Updated dependencies [[`6185b49b267390c79cc3bf7fa7d51de6ccaa813d`](https://github.com/wso2/identity-apps/commit/6185b49b267390c79cc3bf7fa7d51de6ccaa813d)]:
  - @wso2is/i18n@2.45.2

## 2.43.14

### Patch Changes

- [#10616](https://github.com/wso2/identity-apps/pull/10616) [`053efa58e78944780d09ce984a9fd54865314af7`](https://github.com/wso2/identity-apps/commit/053efa58e78944780d09ce984a9fd54865314af7) Thanks [@RushanNanayakkara](https://github.com/RushanNanayakkara)! - Clarify the SSO-session token binding type description to state that tokens are revoked when the identity server login session is explicitly terminated, not when it expires

- Updated dependencies [[`053efa58e78944780d09ce984a9fd54865314af7`](https://github.com/wso2/identity-apps/commit/053efa58e78944780d09ce984a9fd54865314af7)]:
  - @wso2is/i18n@2.44.2

## 2.43.13

### Patch Changes

- [#10568](https://github.com/wso2/identity-apps/pull/10568) [`ffdcc597bcd321a6bdbbaa79a4ad7888317fa246`](https://github.com/wso2/identity-apps/commit/ffdcc597bcd321a6bdbbaa79a4ad7888317fa246) Thanks [@KaveeshaPiumini](https://github.com/KaveeshaPiumini)! - Preserve complex regex callback URLs in migrated applications. A single `regexp=(...)` callback whose pattern contains a literal comma (e.g. a `{0,4}` quantifier) is now kept as one atomic value across display, edit and save instead of being split as a comma-separated list. Adding across syntaxes combines all alternatives into one de-duplicated `regexp=(...)`, and an input mixing both syntaxes is rejected.

- Updated dependencies [[`ffdcc597bcd321a6bdbbaa79a4ad7888317fa246`](https://github.com/wso2/identity-apps/commit/ffdcc597bcd321a6bdbbaa79a4ad7888317fa246), [`8286096b632fda272a45d47f2a68018713925e14`](https://github.com/wso2/identity-apps/commit/8286096b632fda272a45d47f2a68018713925e14), [`39e7fb8e75d261b853007fe6527c20b8d6b16d48`](https://github.com/wso2/identity-apps/commit/39e7fb8e75d261b853007fe6527c20b8d6b16d48)]:
  - @wso2is/react-components@2.10.4
  - @wso2is/admin.users.v1@2.38.48
  - @wso2is/admin.branding.v1@2.32.171

## 2.43.12

### Patch Changes

- [#10571](https://github.com/wso2/identity-apps/pull/10571) [`933b1e5aff0b5b2b9781ae4850e8dc154c413963`](https://github.com/wso2/identity-apps/commit/933b1e5aff0b5b2b9781ae4850e8dc154c413963) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Show the subject attribute even if it is not a requested attribute

## 2.43.11

### Patch Changes

- [#10541](https://github.com/wso2/identity-apps/pull/10541) [`68f2289f4500b32f9f65e2e0988a791a5d63be79`](https://github.com/wso2/identity-apps/commit/68f2289f4500b32f9f65e2e0988a791a5d63be79) Thanks [@PasinduYeshan](https://github.com/PasinduYeshan)! - Persist the "Include organization name" and "Include user domain" options independently in the application subject identifier settings, so un-checking one no longer clears the other on save.

- Updated dependencies [[`df07d6d1045f1296f42a36963d92e4d0ec2c4d19`](https://github.com/wso2/identity-apps/commit/df07d6d1045f1296f42a36963d92e4d0ec2c4d19)]:
  - @wso2is/admin.core.v1@2.57.31
  - @wso2is/admin.users.v1@2.38.44

## 2.43.10

### Patch Changes

- [#10514](https://github.com/wso2/identity-apps/pull/10514) [`436349cca347d8b68b4fd78dca3832e93167d71b`](https://github.com/wso2/identity-apps/commit/436349cca347d8b68b4fd78dca3832e93167d71b) Thanks [@SujanSanjula96](https://github.com/SujanSanjula96)! - Support app ID as the CDS application identifier based on a config and always display application names in CDS UIs

- Updated dependencies [[`436349cca347d8b68b4fd78dca3832e93167d71b`](https://github.com/wso2/identity-apps/commit/436349cca347d8b68b4fd78dca3832e93167d71b), [`bb1c1b635fe1cb646c27b9d2c7391108ea896f12`](https://github.com/wso2/identity-apps/commit/bb1c1b635fe1cb646c27b9d2c7391108ea896f12)]:
  - @wso2is/admin.core.v1@2.57.29
  - @wso2is/i18n@2.43.12
  - @wso2is/admin.users.v1@2.38.42

## 2.43.9

### Patch Changes

- [#10515](https://github.com/wso2/identity-apps/pull/10515) [`e5375c123ed807c87bc5b606c4d7fbb904d3bb91`](https://github.com/wso2/identity-apps/commit/e5375c123ed807c87bc5b606c4d7fbb904d3bb91) Thanks [@PasinduYeshan](https://github.com/PasinduYeshan)! - Preserve the configured role claim URI during application update instead of overwriting it with an empty value.

- Updated dependencies [[`b3e74d2fba5a84a76ceed900cf6d8e05c7090779`](https://github.com/wso2/identity-apps/commit/b3e74d2fba5a84a76ceed900cf6d8e05c7090779), [`d44afc4e86b576c89b2ab59ffe2a5690f198777c`](https://github.com/wso2/identity-apps/commit/d44afc4e86b576c89b2ab59ffe2a5690f198777c)]:
  - @wso2is/admin.core.v1@2.57.28
  - @wso2is/core@2.13.5
  - @wso2is/i18n@2.43.11
  - @wso2is/admin.connections.v1@2.38.4

## 2.43.8

### Patch Changes

- [#10290](https://github.com/wso2/identity-apps/pull/10290) [`03ad6b05794a2e9a784e78818d15a99bd9e7ac9c`](https://github.com/wso2/identity-apps/commit/03ad6b05794a2e9a784e78818d15a99bd9e7ac9c) Thanks [@VimukthiRajapaksha](https://github.com/VimukthiRajapaksha)! - Add FAPI 2 Support

- Updated dependencies [[`03ad6b05794a2e9a784e78818d15a99bd9e7ac9c`](https://github.com/wso2/identity-apps/commit/03ad6b05794a2e9a784e78818d15a99bd9e7ac9c)]:
  - @wso2is/admin.fapi-security-policy.v1@1.0.0
  - @wso2is/admin.core.v1@2.57.26
  - @wso2is/admin.server-configurations.v1@2.38.57
  - @wso2is/i18n@2.43.10

## 2.43.7

### Patch Changes

- [#10481](https://github.com/wso2/identity-apps/pull/10481) [`fdb049bb1b0faac7df4021ee0737eb808c5129dc`](https://github.com/wso2/identity-apps/commit/fdb049bb1b0faac7df4021ee0737eb808c5129dc) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Remove the feature label from the Active Session Limit Handler

## 2.43.6

### Patch Changes

- [#10435](https://github.com/wso2/identity-apps/pull/10435) [`5036ddbed5a42d6bbee5880fb81c0626b510580f`](https://github.com/wso2/identity-apps/commit/5036ddbed5a42d6bbee5880fb81c0626b510580f) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Derive default token type label from issuer class

- Updated dependencies [[`5036ddbed5a42d6bbee5880fb81c0626b510580f`](https://github.com/wso2/identity-apps/commit/5036ddbed5a42d6bbee5880fb81c0626b510580f)]:
  - @wso2is/admin.core.v1@2.57.21
  - @wso2is/i18n@2.43.5

## 2.43.5

### Patch Changes

- [#10359](https://github.com/wso2/identity-apps/pull/10359) [`bc7a9e4ee1664b6eedb6434693d0dd4cdf41e006`](https://github.com/wso2/identity-apps/commit/bc7a9e4ee1664b6eedb6434693d0dd4cdf41e006) Thanks [@KD23243](https://github.com/KD23243)! - Add flow extension management support.

- Updated dependencies [[`bc7a9e4ee1664b6eedb6434693d0dd4cdf41e006`](https://github.com/wso2/identity-apps/commit/bc7a9e4ee1664b6eedb6434693d0dd4cdf41e006)]:
  - @wso2is/admin.connections.v1@2.38.1
  - @wso2is/admin.core.v1@2.57.20
  - @wso2is/i18n@2.43.4

## 2.43.4

### Patch Changes

- [#10401](https://github.com/wso2/identity-apps/pull/10401) [`96b879f8cd5e49cb393e709727274fe9840b114a`](https://github.com/wso2/identity-apps/commit/96b879f8cd5e49cb393e709727274fe9840b114a) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Increase app name length limit

- Updated dependencies [[`780ba38b0b3d5607a1119ae3f4c76445da23b37d`](https://github.com/wso2/identity-apps/commit/780ba38b0b3d5607a1119ae3f4c76445da23b37d)]:
  - @wso2is/admin.branding.v1@2.32.170

## 2.43.3

### Patch Changes

- [#10389](https://github.com/wso2/identity-apps/pull/10389) [`5681d4cb3cf3ad707fb12fa3d58184a309fd40a1`](https://github.com/wso2/identity-apps/commit/5681d4cb3cf3ad707fb12fa3d58184a309fd40a1) Thanks [@ShanChathusanda93](https://github.com/ShanChathusanda93)! - Improve API Resources loading for authrization and role permissions

- Updated dependencies [[`5681d4cb3cf3ad707fb12fa3d58184a309fd40a1`](https://github.com/wso2/identity-apps/commit/5681d4cb3cf3ad707fb12fa3d58184a309fd40a1)]:
  - @wso2is/admin.api-resources.v2@2.26.12
  - @wso2is/admin.roles.v2@2.27.385

## 2.43.2

### Patch Changes

- [#10249](https://github.com/wso2/identity-apps/pull/10249) [`58f4a671d7ea3620d2b248f0773573b4521dad60`](https://github.com/wso2/identity-apps/commit/58f4a671d7ea3620d2b248f0773573b4521dad60) Thanks [@savindi7](https://github.com/savindi7)! - Update product branding.

- Updated dependencies [[`58f4a671d7ea3620d2b248f0773573b4521dad60`](https://github.com/wso2/identity-apps/commit/58f4a671d7ea3620d2b248f0773573b4521dad60)]:
  - @wso2is/admin.core.v1@2.57.17
  - @wso2is/admin.extensions.v1@2.43.9

## 2.43.1

### Patch Changes

- [#10369](https://github.com/wso2/identity-apps/pull/10369) [`b92163d50018fee53956290dbcb1e46d80f693a9`](https://github.com/wso2/identity-apps/commit/b92163d50018fee53956290dbcb1e46d80f693a9) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Improve application v3 update message readability

- Updated dependencies [[`23f5a8fd478b609f7f0d28f67c211c12a15450a5`](https://github.com/wso2/identity-apps/commit/23f5a8fd478b609f7f0d28f67c211c12a15450a5), [`b92163d50018fee53956290dbcb1e46d80f693a9`](https://github.com/wso2/identity-apps/commit/b92163d50018fee53956290dbcb1e46d80f693a9)]:
  - @wso2is/admin.roles.v2@2.27.384
  - @wso2is/i18n@2.43.2

## 2.43.0

### Minor Changes

- [#10356](https://github.com/wso2/identity-apps/pull/10356) [`de8887b851eefa9c3e5330b6cd96c4687cb68b24`](https://github.com/wso2/identity-apps/commit/de8887b851eefa9c3e5330b6cd96c4687cb68b24) Thanks [@Thumimku](https://github.com/Thumimku)! - Add graceful refresh token rotation support.

### Patch Changes

- Updated dependencies [[`de8887b851eefa9c3e5330b6cd96c4687cb68b24`](https://github.com/wso2/identity-apps/commit/de8887b851eefa9c3e5330b6cd96c4687cb68b24)]:
  - @wso2is/access-control@3.6.0
  - @wso2is/i18n@2.43.0

## 2.42.32

### Patch Changes

- [#10348](https://github.com/wso2/identity-apps/pull/10348) [`ccb2eabe8b5dd1e8cec9f1fc73ac4f1c0d5a8fc4`](https://github.com/wso2/identity-apps/commit/ccb2eabe8b5dd1e8cec9f1fc73ac4f1c0d5a8fc4) Thanks [@SujanSanjula96](https://github.com/SujanSanjula96)! - Hide the conditional authentication when evaluate call returns error

- Updated dependencies [[`2282759fcffa31ca2d3ec513f353aaed00700185`](https://github.com/wso2/identity-apps/commit/2282759fcffa31ca2d3ec513f353aaed00700185), [`ccb2eabe8b5dd1e8cec9f1fc73ac4f1c0d5a8fc4`](https://github.com/wso2/identity-apps/commit/ccb2eabe8b5dd1e8cec9f1fc73ac4f1c0d5a8fc4)]:
  - @wso2is/i18n@2.42.4
  - @wso2is/admin.login-flow-builder.v1@2.29.14

## 2.42.31

### Patch Changes

- [#10274](https://github.com/wso2/identity-apps/pull/10274) [`256daabddebaa032dc06c3a5e7822a84eec0bbd7`](https://github.com/wso2/identity-apps/commit/256daabddebaa032dc06c3a5e7822a84eec0bbd7) Thanks [@ashanthamara](https://github.com/ashanthamara)! - Provide support to block API resources in application api authorization and role permission assignment

- Updated dependencies [[`5a79196bc94dd161fb167420d63ff9f57831cd15`](https://github.com/wso2/identity-apps/commit/5a79196bc94dd161fb167420d63ff9f57831cd15), [`256daabddebaa032dc06c3a5e7822a84eec0bbd7`](https://github.com/wso2/identity-apps/commit/256daabddebaa032dc06c3a5e7822a84eec0bbd7)]:
  - @wso2is/admin.api-resources.v2@2.26.11
  - @wso2is/admin.roles.v2@2.27.383
  - @wso2is/admin.core.v1@2.57.15

## 2.42.30

### Patch Changes

- [#10315](https://github.com/wso2/identity-apps/pull/10315) [`ac975d561432967173e01ca6242e27bf2259c455`](https://github.com/wso2/identity-apps/commit/ac975d561432967173e01ca6242e27bf2259c455) Thanks [@SujanSanjula96](https://github.com/SujanSanjula96)! - Add sub organiation adaptive auth governance support

- Updated dependencies [[`ac975d561432967173e01ca6242e27bf2259c455`](https://github.com/wso2/identity-apps/commit/ac975d561432967173e01ca6242e27bf2259c455), [`99e9a4d928211d9616b48d7a03bed71331968f6c`](https://github.com/wso2/identity-apps/commit/99e9a4d928211d9616b48d7a03bed71331968f6c)]:
  - @wso2is/admin.core.v1@2.57.11
  - @wso2is/admin.login-flow-builder.v1@2.29.13
  - @wso2is/i18n@2.41.3

## 2.42.29

### Patch Changes

- [#10300](https://github.com/wso2/identity-apps/pull/10300) [`188876f6235b1f0e81c285187feabe92309ddfbd`](https://github.com/wso2/identity-apps/commit/188876f6235b1f0e81c285187feabe92309ddfbd) Thanks [@ShanChathusanda93](https://github.com/ShanChathusanda93)! - Fix issue when not loading the authorized API resources when only view permissions are assigned to the logged in user

- Updated dependencies [[`93332f8b7d0731cbb8c435f5d991e616cade7ffb`](https://github.com/wso2/identity-apps/commit/93332f8b7d0731cbb8c435f5d991e616cade7ffb)]:
  - @wso2is/admin.users.v1@2.38.39

## 2.42.28

### Patch Changes

- [#10275](https://github.com/wso2/identity-apps/pull/10275) [`1b282113955a70809c1beb686757845a894bc512`](https://github.com/wso2/identity-apps/commit/1b282113955a70809c1beb686757845a894bc512) Thanks [@Malith-19](https://github.com/Malith-19)! - Update the refresh token extend expiry time description.

- Updated dependencies [[`1b282113955a70809c1beb686757845a894bc512`](https://github.com/wso2/identity-apps/commit/1b282113955a70809c1beb686757845a894bc512)]:
  - @wso2is/i18n@2.41.1

## 2.42.27

### Patch Changes

- [#10204](https://github.com/wso2/identity-apps/pull/10204) [`3b11c4f98352aa1584865ea84e096665a6f7d608`](https://github.com/wso2/identity-apps/commit/3b11c4f98352aa1584865ea84e096665a6f7d608) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Fix api resource search behaviour in authorize wizard in application edit view

- Updated dependencies [[`2de3739f867501a0d18a29253f5091e37432d2bd`](https://github.com/wso2/identity-apps/commit/2de3739f867501a0d18a29253f5091e37432d2bd), [`bb7f3db51dd616c0a662db3a233730bbbc0c0b15`](https://github.com/wso2/identity-apps/commit/bb7f3db51dd616c0a662db3a233730bbbc0c0b15)]:
  - @wso2is/admin.core.v1@2.57.8
  - @wso2is/admin.users.v1@2.38.37
  - @wso2is/i18n@2.41.0

## 2.42.26

### Patch Changes

- [#10254](https://github.com/wso2/identity-apps/pull/10254) [`c331b91996fa0a2b84e73a5162aa46305d72539a`](https://github.com/wso2/identity-apps/commit/c331b91996fa0a2b84e73a5162aa46305d72539a) Thanks [@Thumimku](https://github.com/Thumimku)! - Fix Client secret hash support to console

- Updated dependencies [[`2a6285ee9794b66bcd3e3257c8290883270dc13f`](https://github.com/wso2/identity-apps/commit/2a6285ee9794b66bcd3e3257c8290883270dc13f)]:
  - @wso2is/admin.core.v1@2.57.7

## 2.42.25

### Patch Changes

- [#10108](https://github.com/wso2/identity-apps/pull/10108) [`89e10f134c1fbdd4308a877bcc8ba27be975d323`](https://github.com/wso2/identity-apps/commit/89e10f134c1fbdd4308a877bcc8ba27be975d323) Thanks [@Yasasr1](https://github.com/Yasasr1)! - Add UI improvements for shared user identifier.

- Updated dependencies [[`89e10f134c1fbdd4308a877bcc8ba27be975d323`](https://github.com/wso2/identity-apps/commit/89e10f134c1fbdd4308a877bcc8ba27be975d323)]:
  - @wso2is/admin.identity-providers.v1@2.27.5
  - @wso2is/admin.login-flow-builder.v1@2.29.12
  - @wso2is/admin.connections.v1@2.37.6
  - @wso2is/i18n@2.39.4

## 2.42.24

### Patch Changes

- [#10219](https://github.com/wso2/identity-apps/pull/10219) [`783edc1aa96f58facf455b05d204b3bb066ba65c`](https://github.com/wso2/identity-apps/commit/783edc1aa96f58facf455b05d204b3bb066ba65c) Thanks [@NotoriousTechWorker](https://github.com/NotoriousTechWorker)! - Remove duplicate exports

- Updated dependencies [[`783edc1aa96f58facf455b05d204b3bb066ba65c`](https://github.com/wso2/identity-apps/commit/783edc1aa96f58facf455b05d204b3bb066ba65c)]:
  - @wso2is/admin.server-configurations.v1@2.38.51
  - @wso2is/admin.wsfed-configuration.v1@2.25.207
  - @wso2is/admin.login-flow-builder.v1@2.29.11
  - @wso2is/admin.impersonation.v1@1.6.208
  - @wso2is/admin.connections.v1@2.37.4
  - @wso2is/admin.claims.v1@2.31.2
  - @wso2is/admin.roles.v2@2.27.381
  - @wso2is/admin.users.v1@2.38.36
  - @wso2is/admin.core.v1@2.57.6
  - @wso2is/forms@2.3.27

## 2.42.23

### Patch Changes

- [#10197](https://github.com/wso2/identity-apps/pull/10197) [`efdbe1f5d9b50bb492883db7f39c8b4c858c6423`](https://github.com/wso2/identity-apps/commit/efdbe1f5d9b50bb492883db7f39c8b4c858c6423) Thanks [@NotoriousTechWorker](https://github.com/NotoriousTechWorker)! - Remove unused dependencies

- Updated dependencies [[`efdbe1f5d9b50bb492883db7f39c8b4c858c6423`](https://github.com/wso2/identity-apps/commit/efdbe1f5d9b50bb492883db7f39c8b4c858c6423)]:
  - @wso2is/admin.identity-providers.v1@2.27.4
  - @wso2is/admin.login-flow-builder.v1@2.29.10
  - @wso2is/admin.console-settings.v1@2.26.45
  - @wso2is/admin.api-resources.v2@2.26.9
  - @wso2is/admin.impersonation.v1@1.6.207
  - @wso2is/admin.login-flow.ai.v1@2.28.1
  - @wso2is/admin.organizations.v1@2.28.4
  - @wso2is/admin.feature-gate.v1@1.9.6
  - @wso2is/admin.connections.v1@2.37.2
  - @wso2is/admin.oidc-scopes.v1@2.26.3
  - @wso2is/admin.extensions.v1@2.43.3
  - @wso2is/admin.branding.v1@2.32.167
  - @wso2is/admin.claims.v1@2.31.1
  - @wso2is/admin.core.v1@2.57.3
  - @wso2is/admin.users.v1@2.38.35

## 2.42.22

### Patch Changes

- Updated dependencies [[`6d2cb20edd11ea21e78e5dda82e01471ce628624`](https://github.com/wso2/identity-apps/commit/6d2cb20edd11ea21e78e5dda82e01471ce628624)]:
  - @wso2is/admin.onboarding.v1@1.0.81
  - @wso2is/admin.branding.v1@2.32.166
  - @wso2is/admin.core.v1@2.57.1
  - @wso2is/admin.roles.v2@2.27.380
  - @wso2is/admin.users.v1@2.38.33
  - @wso2is/admin.connections.v1@2.37.1
  - @wso2is/admin.subscription.v1@1.5.225
  - @wso2is/admin.server-configurations.v1@2.38.49
  - @wso2is/admin.console-settings.v1@2.26.44

## 2.42.21

### Patch Changes

- Updated dependencies [[`13a622370c3a3aaa07dadd0bec22ceb9ff486fea`](https://github.com/wso2/identity-apps/commit/13a622370c3a3aaa07dadd0bec22ceb9ff486fea)]:
  - @wso2is/admin.login-flow.ai.v1@2.28.0
  - @wso2is/admin.connections.v1@2.37.0
  - @wso2is/admin.extensions.v1@2.43.0
  - @wso2is/react-components@2.10.0
  - @wso2is/admin.core.v1@2.57.0
  - @wso2is/core@2.13.0
  - @wso2is/admin.console-settings.v1@2.26.43
  - @wso2is/admin.onboarding.v1@1.0.80
  - @wso2is/admin.users.v1@2.38.32
  - @wso2is/admin.branding.v1@2.32.165
  - @wso2is/admin.server-configurations.v1@2.38.48
  - @wso2is/admin.subscription.v1@1.5.224
  - @wso2is/admin.roles.v2@2.27.379

## 2.42.20

### Patch Changes

- Updated dependencies [[`e12a7d52749596d3728c79b33ae7763e81b90e13`](https://github.com/wso2/identity-apps/commit/e12a7d52749596d3728c79b33ae7763e81b90e13)]:
  - @wso2is/admin.extensions.v1@2.42.1
  - @wso2is/admin.onboarding.v1@1.0.79
  - @wso2is/admin.users.v1@2.38.31
  - @wso2is/admin.subscription.v1@1.5.223
  - @wso2is/admin.branding.v1@2.32.164
  - @wso2is/admin.core.v1@2.56.1
  - @wso2is/admin.roles.v2@2.27.378
  - @wso2is/admin.console-settings.v1@2.26.42
  - @wso2is/admin.connections.v1@2.36.48
  - @wso2is/admin.server-configurations.v1@2.38.47

## 2.42.19

### Patch Changes

- Updated dependencies [[`793c5bde494bdde069a0fbc0b5311d279938ceb9`](https://github.com/wso2/identity-apps/commit/793c5bde494bdde069a0fbc0b5311d279938ceb9), [`3ab81080396569cab60e5e4b52d8715b54d9ef67`](https://github.com/wso2/identity-apps/commit/3ab81080396569cab60e5e4b52d8715b54d9ef67), [`2854c792d92d6157c3f8d32921ea410c5c451edd`](https://github.com/wso2/identity-apps/commit/2854c792d92d6157c3f8d32921ea410c5c451edd)]:
  - @wso2is/admin.extensions.v1@2.42.0
  - @wso2is/admin.core.v1@2.56.0
  - @wso2is/i18n@2.39.0
  - @wso2is/admin.organizations.v1@2.28.3
  - @wso2is/admin.users.v1@2.38.30
  - @wso2is/admin.onboarding.v1@1.0.78
  - @wso2is/admin.subscription.v1@1.5.222
  - @wso2is/admin.branding.v1@2.32.163
  - @wso2is/admin.server-configurations.v1@2.38.46
  - @wso2is/admin.roles.v2@2.27.377
  - @wso2is/admin.console-settings.v1@2.26.41
  - @wso2is/admin.connections.v1@2.36.47

## 2.42.18

### Patch Changes

- Updated dependencies [[`dd01f38682fd189b94802e06b3473a312c1bf7b1`](https://github.com/wso2/identity-apps/commit/dd01f38682fd189b94802e06b3473a312c1bf7b1)]:
  - @wso2is/admin.console-settings.v1@2.26.40
  - @wso2is/admin.template-core.v1@1.6.2
  - @wso2is/admin.feature-gate.v1@1.9.5
  - @wso2is/admin.connections.v1@2.36.46
  - @wso2is/admin.extensions.v1@2.41.4
  - @wso2is/access-control@3.5.6
  - @wso2is/admin.onboarding.v1@1.0.77
  - @wso2is/admin.login-flow-builder.v1@2.29.8
  - @wso2is/admin.login-flow.ai.v1@2.27.113
  - @wso2is/admin.subscription.v1@1.5.221
  - @wso2is/admin.branding.v1@2.32.162
  - @wso2is/admin.core.v1@2.55.29
  - @wso2is/admin.server-configurations.v1@2.38.45
  - @wso2is/admin.users.v1@2.38.29
  - @wso2is/admin.roles.v2@2.27.376

## 2.42.17

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.users.v1@2.38.28
  - @wso2is/admin.onboarding.v1@1.0.76
  - @wso2is/admin.subscription.v1@1.5.220
  - @wso2is/admin.core.v1@2.55.28
  - @wso2is/admin.roles.v2@2.27.375
  - @wso2is/admin.console-settings.v1@2.26.39
  - @wso2is/admin.connections.v1@2.36.45
  - @wso2is/admin.branding.v1@2.32.161
  - @wso2is/admin.server-configurations.v1@2.38.44

## 2.42.16

### Patch Changes

- Updated dependencies [[`56fa246c730d17f1f727d3286bc25ca34b05f3d9`](https://github.com/wso2/identity-apps/commit/56fa246c730d17f1f727d3286bc25ca34b05f3d9), [`a27ac0c8a6d65ac6995b5a70db973a14b32fdcfe`](https://github.com/wso2/identity-apps/commit/a27ac0c8a6d65ac6995b5a70db973a14b32fdcfe), [`c308be01f69c5ffd4d0b057a59a3a6e42292759e`](https://github.com/wso2/identity-apps/commit/c308be01f69c5ffd4d0b057a59a3a6e42292759e)]:
  - @wso2is/common.ui.shared-access.v1@0.1.8
  - @wso2is/admin.users.v1@2.38.27
  - @wso2is/i18n@2.38.7
  - @wso2is/admin.feature-gate.v1@1.9.4
  - @wso2is/admin.extensions.v1@2.41.3
  - @wso2is/access-control@3.5.5
  - @wso2is/admin.connections.v1@2.36.44
  - @wso2is/admin.console-settings.v1@2.26.38
  - @wso2is/admin.onboarding.v1@1.0.75
  - @wso2is/admin.subscription.v1@1.5.219
  - @wso2is/admin.login-flow-builder.v1@2.29.7
  - @wso2is/admin.login-flow.ai.v1@2.27.112
  - @wso2is/admin.branding.v1@2.32.160
  - @wso2is/admin.core.v1@2.55.27
  - @wso2is/admin.roles.v2@2.27.374
  - @wso2is/admin.server-configurations.v1@2.38.43

## 2.42.15

### Patch Changes

- Updated dependencies [[`95c89b5e1111586c0cecd491f109d8aab83ad3ee`](https://github.com/wso2/identity-apps/commit/95c89b5e1111586c0cecd491f109d8aab83ad3ee)]:
  - @wso2is/admin.feature-gate.v1@1.9.3
  - @wso2is/admin.extensions.v1@2.41.2
  - @wso2is/access-control@3.5.4
  - @wso2is/i18n@2.38.6
  - @wso2is/admin.login-flow-builder.v1@2.29.6
  - @wso2is/admin.login-flow.ai.v1@2.27.111
  - @wso2is/admin.subscription.v1@1.5.218
  - @wso2is/admin.onboarding.v1@1.0.74
  - @wso2is/admin.branding.v1@2.32.159
  - @wso2is/admin.core.v1@2.55.26
  - @wso2is/admin.server-configurations.v1@2.38.42
  - @wso2is/admin.users.v1@2.38.26
  - @wso2is/admin.console-settings.v1@2.26.37
  - @wso2is/admin.roles.v2@2.27.373
  - @wso2is/admin.connections.v1@2.36.43

## 2.42.14

### Patch Changes

- [#10068](https://github.com/wso2/identity-apps/pull/10068) [`b5b317593ddc2fd764f15a96555eb6b84d903d8e`](https://github.com/wso2/identity-apps/commit/b5b317593ddc2fd764f15a96555eb6b84d903d8e) Thanks [@AmshikaH](https://github.com/AmshikaH)! - Update well-known endpoint resolution in app info

- Updated dependencies [[`d22020e38f021e2f07c28ff141f47708ae3b37f9`](https://github.com/wso2/identity-apps/commit/d22020e38f021e2f07c28ff141f47708ae3b37f9), [`58e307a97ad591cc7c6a34e076b42fe6dea3fbae`](https://github.com/wso2/identity-apps/commit/58e307a97ad591cc7c6a34e076b42fe6dea3fbae)]:
  - @wso2is/admin.connections.v1@2.36.42
  - @wso2is/i18n@2.38.5
  - @wso2is/admin.branding.v1@2.32.158
  - @wso2is/admin.onboarding.v1@1.0.73
  - @wso2is/admin.console-settings.v1@2.26.36
  - @wso2is/admin.core.v1@2.55.25
  - @wso2is/admin.roles.v2@2.27.372
  - @wso2is/admin.users.v1@2.38.25
  - @wso2is/admin.subscription.v1@1.5.217
  - @wso2is/admin.server-configurations.v1@2.38.41

## 2.42.13

### Patch Changes

- [#10060](https://github.com/wso2/identity-apps/pull/10060) [`6329078211fe3b24fef775b888f4d54a56eca0b2`](https://github.com/wso2/identity-apps/commit/6329078211fe3b24fef775b888f4d54a56eca0b2) Thanks [@github-actions](https://github.com/apps/github-actions)! - Add unified MCP capability feature for All existing Applications except Digital Wallet Application

- Updated dependencies [[`6329078211fe3b24fef775b888f4d54a56eca0b2`](https://github.com/wso2/identity-apps/commit/6329078211fe3b24fef775b888f4d54a56eca0b2)]:
  - @wso2is/admin.extensions.v1@2.41.1
  - @wso2is/admin.branding.v1@2.32.157
  - @wso2is/admin.onboarding.v1@1.0.72
  - @wso2is/admin.core.v1@2.55.24
  - @wso2is/admin.roles.v2@2.27.371
  - @wso2is/admin.users.v1@2.38.24
  - @wso2is/admin.connections.v1@2.36.41
  - @wso2is/admin.subscription.v1@1.5.216
  - @wso2is/admin.server-configurations.v1@2.38.40
  - @wso2is/admin.console-settings.v1@2.26.35

## 2.42.12

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.users.v1@2.38.23
  - @wso2is/admin.onboarding.v1@1.0.71
  - @wso2is/admin.subscription.v1@1.5.215
  - @wso2is/admin.core.v1@2.55.23
  - @wso2is/admin.roles.v2@2.27.370
  - @wso2is/admin.console-settings.v1@2.26.34
  - @wso2is/admin.connections.v1@2.36.40
  - @wso2is/admin.branding.v1@2.32.156
  - @wso2is/admin.server-configurations.v1@2.38.39

## 2.42.11

### Patch Changes

- Updated dependencies [[`d9ae2631dc457fed3deeedebe05e866e2d3080d2`](https://github.com/wso2/identity-apps/commit/d9ae2631dc457fed3deeedebe05e866e2d3080d2), [`ed27582ef2e9568fe568eb9a0db66924bb6d8a3a`](https://github.com/wso2/identity-apps/commit/ed27582ef2e9568fe568eb9a0db66924bb6d8a3a)]:
  - @wso2is/admin.connections.v1@2.36.39
  - @wso2is/admin.users.v1@2.38.22
  - @wso2is/admin.console-settings.v1@2.26.33
  - @wso2is/admin.onboarding.v1@1.0.70
  - @wso2is/admin.subscription.v1@1.5.214
  - @wso2is/admin.core.v1@2.55.22
  - @wso2is/admin.roles.v2@2.27.369
  - @wso2is/admin.branding.v1@2.32.155
  - @wso2is/admin.server-configurations.v1@2.38.38

## 2.42.10

### Patch Changes

- Updated dependencies [[`d6bcf6191bd4a0a4af5e0c74d28c7ab80a667d11`](https://github.com/wso2/identity-apps/commit/d6bcf6191bd4a0a4af5e0c74d28c7ab80a667d11)]:
  - @wso2is/admin.users.v1@2.38.21
  - @wso2is/admin.onboarding.v1@1.0.69
  - @wso2is/admin.subscription.v1@1.5.213
  - @wso2is/admin.core.v1@2.55.21
  - @wso2is/admin.roles.v2@2.27.368
  - @wso2is/admin.console-settings.v1@2.26.32
  - @wso2is/admin.connections.v1@2.36.38
  - @wso2is/admin.branding.v1@2.32.154
  - @wso2is/admin.server-configurations.v1@2.38.37

## 2.42.9

### Patch Changes

- [#10031](https://github.com/wso2/identity-apps/pull/10031) [`1e2cff05a3ba2cfa6f661bdb4f9e3f80a190f2b5`](https://github.com/wso2/identity-apps/commit/1e2cff05a3ba2cfa6f661bdb4f9e3f80a190f2b5) Thanks [@github-actions](https://github.com/apps/github-actions)! - Add improvements to the user onboarding wizard.

- Updated dependencies [[`1e2cff05a3ba2cfa6f661bdb4f9e3f80a190f2b5`](https://github.com/wso2/identity-apps/commit/1e2cff05a3ba2cfa6f661bdb4f9e3f80a190f2b5)]:
  - @wso2is/admin.onboarding.v1@1.0.68
  - @wso2is/admin.branding.v1@2.32.153
  - @wso2is/admin.core.v1@2.55.20
  - @wso2is/admin.roles.v2@2.27.367
  - @wso2is/admin.users.v1@2.38.20
  - @wso2is/admin.connections.v1@2.36.37
  - @wso2is/admin.subscription.v1@1.5.212
  - @wso2is/admin.server-configurations.v1@2.38.36
  - @wso2is/admin.console-settings.v1@2.26.31

## 2.42.8

### Patch Changes

- Updated dependencies [[`1b5400de99e20735ac9cd71b29e8fcbce1760d99`](https://github.com/wso2/identity-apps/commit/1b5400de99e20735ac9cd71b29e8fcbce1760d99)]:
  - @wso2is/i18n@2.38.4
  - @wso2is/admin.users.v1@2.38.19
  - @wso2is/admin.onboarding.v1@1.0.67
  - @wso2is/admin.subscription.v1@1.5.211
  - @wso2is/admin.core.v1@2.55.19
  - @wso2is/admin.roles.v2@2.27.366
  - @wso2is/admin.console-settings.v1@2.26.30
  - @wso2is/admin.connections.v1@2.36.36
  - @wso2is/admin.branding.v1@2.32.152
  - @wso2is/admin.server-configurations.v1@2.38.35

## 2.42.7

### Patch Changes

- Updated dependencies [[`d2115b581f535cc9a9c85c1aa7bf5dfe90411c41`](https://github.com/wso2/identity-apps/commit/d2115b581f535cc9a9c85c1aa7bf5dfe90411c41), [`c2db54ecbafb40b4e5ebcc832daa0592d5f82a72`](https://github.com/wso2/identity-apps/commit/c2db54ecbafb40b4e5ebcc832daa0592d5f82a72), [`bcb014a1f88998b61d27632549c6e1f7a2f69811`](https://github.com/wso2/identity-apps/commit/bcb014a1f88998b61d27632549c6e1f7a2f69811)]:
  - @wso2is/admin.onboarding.v1@1.0.66
  - @wso2is/core@2.12.13
  - @wso2is/admin.branding.v1@2.32.151
  - @wso2is/admin.core.v1@2.55.18
  - @wso2is/admin.roles.v2@2.27.365
  - @wso2is/admin.users.v1@2.38.18
  - @wso2is/admin.connections.v1@2.36.35
  - @wso2is/admin.subscription.v1@1.5.210
  - @wso2is/admin.server-configurations.v1@2.38.34
  - @wso2is/admin.console-settings.v1@2.26.29

## 2.42.6

### Patch Changes

- Updated dependencies [[`701fb3065dd4cbf5c75b7e11be68cb388bc93b8a`](https://github.com/wso2/identity-apps/commit/701fb3065dd4cbf5c75b7e11be68cb388bc93b8a)]:
  - @wso2is/admin.subscription.v1@1.5.209
  - @wso2is/admin.console-settings.v1@2.26.28
  - @wso2is/admin.branding.v1@2.32.150
  - @wso2is/admin.onboarding.v1@1.0.65
  - @wso2is/admin.core.v1@2.55.17
  - @wso2is/admin.roles.v2@2.27.364
  - @wso2is/admin.users.v1@2.38.17
  - @wso2is/admin.connections.v1@2.36.34
  - @wso2is/admin.server-configurations.v1@2.38.33

## 2.42.5

### Patch Changes

- Updated dependencies [[`5066889ff2e1a7d789c05218c822d1df271148da`](https://github.com/wso2/identity-apps/commit/5066889ff2e1a7d789c05218c822d1df271148da)]:
  - @wso2is/admin.subscription.v1@1.5.208
  - @wso2is/admin.core.v1@2.55.16
  - @wso2is/admin.console-settings.v1@2.26.27
  - @wso2is/admin.branding.v1@2.32.149
  - @wso2is/admin.onboarding.v1@1.0.64
  - @wso2is/admin.server-configurations.v1@2.38.32
  - @wso2is/admin.users.v1@2.38.16
  - @wso2is/admin.roles.v2@2.27.363
  - @wso2is/admin.connections.v1@2.36.33

## 2.42.4

### Patch Changes

- Updated dependencies [[`cf565acebb466c23a316ddb892a67d9b96c20404`](https://github.com/wso2/identity-apps/commit/cf565acebb466c23a316ddb892a67d9b96c20404), [`61cd356ee61eaf81e40f4a7118c1af7a66438361`](https://github.com/wso2/identity-apps/commit/61cd356ee61eaf81e40f4a7118c1af7a66438361)]:
  - @wso2is/admin.onboarding.v1@1.0.63
  - @wso2is/admin.claims.v1@2.31.0
  - @wso2is/core@2.12.11
  - @wso2is/form@2.10.2
  - @wso2is/i18n@2.38.2
  - @wso2is/admin.users.v1@2.38.15
  - @wso2is/admin.connections.v1@2.36.32
  - @wso2is/admin.branding.v1@2.32.148
  - @wso2is/admin.subscription.v1@1.5.207
  - @wso2is/admin.console-settings.v1@2.26.26
  - @wso2is/admin.core.v1@2.55.15
  - @wso2is/admin.roles.v2@2.27.362
  - @wso2is/admin.server-configurations.v1@2.38.31

## 2.42.3

### Patch Changes

- Updated dependencies [[`f24ec92d8fe95b0fde9abdd6fda0b4fc08ebc0eb`](https://github.com/wso2/identity-apps/commit/f24ec92d8fe95b0fde9abdd6fda0b4fc08ebc0eb), [`05091041be686c64db9914e3d3287a834cd26945`](https://github.com/wso2/identity-apps/commit/05091041be686c64db9914e3d3287a834cd26945), [`5ae3036004d5881522a5a915459b9a05e013c4ac`](https://github.com/wso2/identity-apps/commit/5ae3036004d5881522a5a915459b9a05e013c4ac)]:
  - @wso2is/common.ui.shared-access.v1@0.1.7
  - @wso2is/admin.subscription.v1@1.5.206
  - @wso2is/admin.console-settings.v1@2.26.25
  - @wso2is/admin.users.v1@2.38.14
  - @wso2is/admin.onboarding.v1@1.0.62
  - @wso2is/admin.branding.v1@2.32.147
  - @wso2is/admin.core.v1@2.55.14
  - @wso2is/admin.roles.v2@2.27.361
  - @wso2is/admin.connections.v1@2.36.31
  - @wso2is/admin.server-configurations.v1@2.38.30

## 2.42.2

### Patch Changes

- [#9947](https://github.com/wso2/identity-apps/pull/9947) [`417568cf9de52b7a78d227006dd3e37d524c652f`](https://github.com/wso2/identity-apps/commit/417568cf9de52b7a78d227006dd3e37d524c652f) Thanks [@github-actions](https://github.com/apps/github-actions)! - Hide enable enhanced org authentication toggle in my account and add backend validations for system apps

- Updated dependencies [[`6137b75af107167be60698614ceacb2bed1216df`](https://github.com/wso2/identity-apps/commit/6137b75af107167be60698614ceacb2bed1216df)]:
  - @wso2is/admin.core.v1@2.55.13
  - @wso2is/admin.branding.v1@2.32.146
  - @wso2is/admin.onboarding.v1@1.0.61
  - @wso2is/admin.roles.v2@2.27.360
  - @wso2is/admin.users.v1@2.38.13
  - @wso2is/admin.server-configurations.v1@2.38.29
  - @wso2is/admin.connections.v1@2.36.30
  - @wso2is/admin.console-settings.v1@2.26.24

## 2.42.1

### Patch Changes

- Updated dependencies [[`14efd04a58cc78ac0dc57fb533bd1fc4bab4905d`](https://github.com/wso2/identity-apps/commit/14efd04a58cc78ac0dc57fb533bd1fc4bab4905d), [`7703179ea538ee15a76339afd34f19d2b7e3ee21`](https://github.com/wso2/identity-apps/commit/7703179ea538ee15a76339afd34f19d2b7e3ee21)]:
  - @wso2is/common.ui.shared-access.v1@0.1.6
  - @wso2is/admin.users.v1@2.38.12
  - @wso2is/i18n@2.38.1
  - @wso2is/admin.connections.v1@2.36.29
  - @wso2is/admin.console-settings.v1@2.26.23
  - @wso2is/admin.onboarding.v1@1.0.60
  - @wso2is/admin.branding.v1@2.32.145
  - @wso2is/admin.core.v1@2.55.12
  - @wso2is/admin.roles.v2@2.27.359
  - @wso2is/admin.server-configurations.v1@2.38.28

## 2.42.0

### Minor Changes

- [#9935](https://github.com/wso2/identity-apps/pull/9935) [`5ee1f0f630cd3d02964bc6e2bd73d4819b1888be`](https://github.com/wso2/identity-apps/commit/5ee1f0f630cd3d02964bc6e2bd73d4819b1888be) Thanks [@github-actions](https://github.com/apps/github-actions)! - Add user-serving agent support with OAuth configuration to agent creation wizard

### Patch Changes

- [#9936](https://github.com/wso2/identity-apps/pull/9936) [`25a653bf9e2ca27239a2dc652d494aecd7b9e17e`](https://github.com/wso2/identity-apps/commit/25a653bf9e2ca27239a2dc652d494aecd7b9e17e) Thanks [@github-actions](https://github.com/apps/github-actions)! - Revert well-known endpoint resolution

- Updated dependencies [[`aa063b32848f472383119a186e27477258f45706`](https://github.com/wso2/identity-apps/commit/aa063b32848f472383119a186e27477258f45706), [`5ee1f0f630cd3d02964bc6e2bd73d4819b1888be`](https://github.com/wso2/identity-apps/commit/5ee1f0f630cd3d02964bc6e2bd73d4819b1888be)]:
  - @wso2is/admin.core.v1@2.55.11
  - @wso2is/admin.extensions.v1@2.41.0
  - @wso2is/i18n@2.38.0
  - @wso2is/admin.branding.v1@2.32.144
  - @wso2is/admin.onboarding.v1@1.0.59
  - @wso2is/admin.roles.v2@2.27.358
  - @wso2is/admin.users.v1@2.38.11
  - @wso2is/admin.server-configurations.v1@2.38.27
  - @wso2is/admin.connections.v1@2.36.28
  - @wso2is/admin.console-settings.v1@2.26.22

## 2.41.35

### Patch Changes

- Updated dependencies [[`cb2c85f94d7386f073e2bec84983ce4bda891a02`](https://github.com/wso2/identity-apps/commit/cb2c85f94d7386f073e2bec84983ce4bda891a02), [`9bcec65e59f18eab653c3762ac41d4e61c45e4e9`](https://github.com/wso2/identity-apps/commit/9bcec65e59f18eab653c3762ac41d4e61c45e4e9)]:
  - @wso2is/admin.extensions.v1@2.40.31
  - @wso2is/admin.branding.v1@2.32.143
  - @wso2is/i18n@2.37.11
  - @wso2is/admin.connections.v1@2.36.27
  - @wso2is/admin.onboarding.v1@1.0.58
  - @wso2is/admin.console-settings.v1@2.26.21
  - @wso2is/admin.users.v1@2.38.10
  - @wso2is/admin.core.v1@2.55.10
  - @wso2is/admin.server-configurations.v1@2.38.26
  - @wso2is/admin.roles.v2@2.27.357
  - @wso2is/admin.connections.v1@2.36.27
  - @wso2is/admin.console-settings.v1@2.26.21

## 2.41.34

### Patch Changes

- Updated dependencies [[`cde90233b006536715b6d13fb0354e335a7caceb`](https://github.com/wso2/identity-apps/commit/cde90233b006536715b6d13fb0354e335a7caceb)]:
  - @wso2is/admin.console-settings.v1@2.26.20
  - @wso2is/admin.roles.v2@2.27.356
  - @wso2is/i18n@2.37.10
  - @wso2is/admin.connections.v1@2.36.26
  - @wso2is/admin.onboarding.v1@1.0.57
  - @wso2is/admin.core.v1@2.55.9
  - @wso2is/admin.branding.v1@2.32.142
  - @wso2is/admin.users.v1@2.38.9
  - @wso2is/admin.server-configurations.v1@2.38.25

## 2.41.33

### Patch Changes

- [#9865](https://github.com/wso2/identity-apps/pull/9865) [`4fafdda888701e42fb3bb19678a5ac5fb7711ff9`](https://github.com/wso2/identity-apps/commit/4fafdda888701e42fb3bb19678a5ac5fb7711ff9) Thanks [@sadilchamishka](https://github.com/sadilchamishka)! - Outbound provisioning UI improvement

- Updated dependencies [[`9b7895431efc0eeae3a2edfb57f19211b35f0871`](https://github.com/wso2/identity-apps/commit/9b7895431efc0eeae3a2edfb57f19211b35f0871), [`4fafdda888701e42fb3bb19678a5ac5fb7711ff9`](https://github.com/wso2/identity-apps/commit/4fafdda888701e42fb3bb19678a5ac5fb7711ff9), [`51d4c127b2aae10e8dbf5d16800fbd20f562458b`](https://github.com/wso2/identity-apps/commit/51d4c127b2aae10e8dbf5d16800fbd20f562458b)]:
  - @wso2is/admin.onboarding.v1@1.0.56
  - @wso2is/admin.connections.v1@2.36.25
  - @wso2is/i18n@2.37.9
  - @wso2is/admin.users.v1@2.38.8
  - @wso2is/admin.branding.v1@2.32.141
  - @wso2is/admin.console-settings.v1@2.26.19
  - @wso2is/admin.core.v1@2.55.8
  - @wso2is/admin.roles.v2@2.27.355
  - @wso2is/admin.server-configurations.v1@2.38.24

## 2.41.32

### Patch Changes

- Updated dependencies [[`11695e46c544d533dab235c2c8badb4fb60a8d4a`](https://github.com/wso2/identity-apps/commit/11695e46c544d533dab235c2c8badb4fb60a8d4a)]:
  - @wso2is/admin.console-settings.v1@2.26.18
  - @wso2is/admin.users.v1@2.38.7
  - @wso2is/admin.onboarding.v1@1.0.55
  - @wso2is/admin.core.v1@2.55.7
  - @wso2is/admin.roles.v2@2.27.354
  - @wso2is/admin.connections.v1@2.36.24
  - @wso2is/admin.branding.v1@2.32.140
  - @wso2is/admin.server-configurations.v1@2.38.23

## 2.41.31

### Patch Changes

- [#9740](https://github.com/wso2/identity-apps/pull/9740) [`257cf61947a8f99767e092a75a976fcf3925d923`](https://github.com/wso2/identity-apps/commit/257cf61947a8f99767e092a75a976fcf3925d923) Thanks [@HasiniSama](https://github.com/HasiniSama)! - Sets the script to the default script instead of an empty string when reseting adaptive script

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.55.6
  - @wso2is/admin.branding.v1@2.32.139
  - @wso2is/admin.onboarding.v1@1.0.54
  - @wso2is/admin.roles.v2@2.27.353
  - @wso2is/admin.users.v1@2.38.6
  - @wso2is/admin.server-configurations.v1@2.38.22
  - @wso2is/admin.connections.v1@2.36.23
  - @wso2is/admin.console-settings.v1@2.26.17

## 2.41.30

### Patch Changes

- Updated dependencies [[`41126304808de0c2e09081771c18c77e2b3236a1`](https://github.com/wso2/identity-apps/commit/41126304808de0c2e09081771c18c77e2b3236a1)]:
  - @wso2is/i18n@2.37.7
  - @wso2is/admin.users.v1@2.38.5
  - @wso2is/admin.onboarding.v1@1.0.53
  - @wso2is/admin.core.v1@2.55.5
  - @wso2is/admin.roles.v2@2.27.352
  - @wso2is/admin.connections.v1@2.36.22
  - @wso2is/admin.branding.v1@2.32.138
  - @wso2is/admin.server-configurations.v1@2.38.21
  - @wso2is/admin.console-settings.v1@2.26.16

## 2.41.29

### Patch Changes

- Updated dependencies [[`4d2eb0510ada818bfad2603875a3cd5f5a60d70b`](https://github.com/wso2/identity-apps/commit/4d2eb0510ada818bfad2603875a3cd5f5a60d70b)]:
  - @wso2is/admin.console-settings.v1@2.26.15
  - @wso2is/i18n@2.37.6
  - @wso2is/admin.users.v1@2.38.4
  - @wso2is/admin.onboarding.v1@1.0.52
  - @wso2is/admin.core.v1@2.55.4
  - @wso2is/admin.roles.v2@2.27.351
  - @wso2is/admin.connections.v1@2.36.21
  - @wso2is/admin.branding.v1@2.32.137
  - @wso2is/admin.server-configurations.v1@2.38.20

## 2.41.28

### Patch Changes

- [#9830](https://github.com/wso2/identity-apps/pull/9830) [`c834b18928cdfc09710c5e7067668206d006e68a`](https://github.com/wso2/identity-apps/commit/c834b18928cdfc09710c5e7067668206d006e68a) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - UI bug fixes related to B2B user sharing

* [#9863](https://github.com/wso2/identity-apps/pull/9863) [`877d726905edf898c33c615cd887f8ed0a071a0e`](https://github.com/wso2/identity-apps/commit/877d726905edf898c33c615cd887f8ed0a071a0e) Thanks [@sahandilshan](https://github.com/sahandilshan)! - Add ciba endpoint to the Info tab

- [#9875](https://github.com/wso2/identity-apps/pull/9875) [`75dc24fe314a0c3e90fba9b52eb2974801bd464d`](https://github.com/wso2/identity-apps/commit/75dc24fe314a0c3e90fba9b52eb2974801bd464d) Thanks [@RavindiFernando](https://github.com/RavindiFernando)! - Revert Axios and SDK version bumps

* [#9864](https://github.com/wso2/identity-apps/pull/9864) [`b75bb804c799c0e795e8580d35eedb8993d0ecc4`](https://github.com/wso2/identity-apps/commit/b75bb804c799c0e795e8580d35eedb8993d0ecc4) Thanks [@ShanChathusanda93](https://github.com/ShanChathusanda93)! - Enable Info tab for sub organization applications

* Updated dependencies [[`cb14c93c0b4e51aeb7e94e349c2d39e8a703c9de`](https://github.com/wso2/identity-apps/commit/cb14c93c0b4e51aeb7e94e349c2d39e8a703c9de), [`c834b18928cdfc09710c5e7067668206d006e68a`](https://github.com/wso2/identity-apps/commit/c834b18928cdfc09710c5e7067668206d006e68a), [`877d726905edf898c33c615cd887f8ed0a071a0e`](https://github.com/wso2/identity-apps/commit/877d726905edf898c33c615cd887f8ed0a071a0e), [`75dc24fe314a0c3e90fba9b52eb2974801bd464d`](https://github.com/wso2/identity-apps/commit/75dc24fe314a0c3e90fba9b52eb2974801bd464d)]:
  - @wso2is/admin.console-settings.v1@2.26.14
  - @wso2is/common.ui.shared-access.v1@0.1.5
  - @wso2is/admin.users.v1@2.38.3
  - @wso2is/i18n@2.37.5
  - @wso2is/admin.application-templates.v1@1.6.1
  - @wso2is/admin.server-configurations.v1@2.38.19
  - @wso2is/admin.identity-providers.v1@2.27.3
  - @wso2is/admin.login-flow-builder.v1@2.29.5
  - @wso2is/admin.api-resources.v2@2.26.8
  - @wso2is/admin.login-flow.ai.v1@2.27.110
  - @wso2is/admin.organizations.v1@2.28.2
  - @wso2is/admin.template-core.v1@1.6.1
  - @wso2is/admin.feature-gate.v1@1.9.2
  - @wso2is/admin.connections.v1@2.36.20
  - @wso2is/admin.extensions.v1@2.40.30
  - @wso2is/admin.onboarding.v1@1.0.51
  - @wso2is/admin.userstores.v1@2.27.42
  - @wso2is/admin.branding.v1@2.32.136
  - @wso2is/admin.claims.v1@2.30.6
  - @wso2is/admin.roles.v2@2.27.350
  - @wso2is/admin.core.v1@2.55.3
  - @wso2is/access-control@3.5.3
  - @wso2is/core@2.12.10
  - @wso2is/form@2.10.1

## 2.41.27

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.users.v1@2.38.2
  - @wso2is/admin.onboarding.v1@1.0.50
  - @wso2is/admin.core.v1@2.55.2
  - @wso2is/admin.roles.v2@2.27.349
  - @wso2is/admin.connections.v1@2.36.19
  - @wso2is/admin.branding.v1@2.32.135
  - @wso2is/admin.server-configurations.v1@2.38.18
  - @wso2is/admin.console-settings.v1@2.26.13

## 2.41.26

### Patch Changes

- [#9833](https://github.com/wso2/identity-apps/pull/9833) [`410f5901427656fae17dd31db77efe138f111b9f`](https://github.com/wso2/identity-apps/commit/410f5901427656fae17dd31db77efe138f111b9f) Thanks [@AmshikaH](https://github.com/AmshikaH)! - Display correct application info URLs when tenant-qualified URLs are disabled

- Updated dependencies [[`410f5901427656fae17dd31db77efe138f111b9f`](https://github.com/wso2/identity-apps/commit/410f5901427656fae17dd31db77efe138f111b9f), [`8a1e91278bc6b376e8e82bddbf94f98ceb76f6fc`](https://github.com/wso2/identity-apps/commit/8a1e91278bc6b376e8e82bddbf94f98ceb76f6fc)]:
  - @wso2is/admin.core.v1@2.55.1
  - @wso2is/admin.console-settings.v1@2.26.12
  - @wso2is/i18n@2.37.3
  - @wso2is/admin.users.v1@2.38.1
  - @wso2is/admin.branding.v1@2.32.134
  - @wso2is/admin.onboarding.v1@1.0.49
  - @wso2is/admin.roles.v2@2.27.348
  - @wso2is/admin.server-configurations.v1@2.38.17
  - @wso2is/admin.connections.v1@2.36.18

## 2.41.25

### Patch Changes

- [#9669](https://github.com/wso2/identity-apps/pull/9669) [`06f2828341ff02da1d328e9cb9c03a2c0038c324`](https://github.com/wso2/identity-apps/commit/06f2828341ff02da1d328e9cb9c03a2c0038c324) Thanks [@savindi7](https://github.com/savindi7)! - Show user onboarding wizard based on claim, and give option to re-access it.

- Updated dependencies [[`06f2828341ff02da1d328e9cb9c03a2c0038c324`](https://github.com/wso2/identity-apps/commit/06f2828341ff02da1d328e9cb9c03a2c0038c324), [`889ba146a770d03968eed6bd8ecdf9b2f41df5e4`](https://github.com/wso2/identity-apps/commit/889ba146a770d03968eed6bd8ecdf9b2f41df5e4)]:
  - @wso2is/admin.onboarding.v1@1.0.48
  - @wso2is/admin.users.v1@2.38.0
  - @wso2is/admin.core.v1@2.55.0
  - @wso2is/admin.branding.v1@2.32.133
  - @wso2is/admin.roles.v2@2.27.347
  - @wso2is/admin.server-configurations.v1@2.38.16
  - @wso2is/admin.connections.v1@2.36.17

## 2.41.24

### Patch Changes

- [#9834](https://github.com/wso2/identity-apps/pull/9834) [`b808ec34dc0dbd9bc74a256d10be6bc24c80e1e6`](https://github.com/wso2/identity-apps/commit/b808ec34dc0dbd9bc74a256d10be6bc24c80e1e6) Thanks [@sahandilshan](https://github.com/sahandilshan)! - Remove CIBA selection when public client is enabled

- Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.130
  - @wso2is/admin.core.v1@2.54.30
  - @wso2is/admin.roles.v2@2.27.344
  - @wso2is/admin.connections.v1@2.36.14
  - @wso2is/admin.server-configurations.v1@2.38.13
  - @wso2is/admin.users.v1@2.37.21

## 2.41.23

### Patch Changes

- [#9814](https://github.com/wso2/identity-apps/pull/9814) [`193f2c8597147db88fdb7ff21bf39bcadcbdab89`](https://github.com/wso2/identity-apps/commit/193f2c8597147db88fdb7ff21bf39bcadcbdab89) Thanks [@sahandilshan](https://github.com/sahandilshan)! - Hide CIBA grant from public clients

- Updated dependencies [[`193f2c8597147db88fdb7ff21bf39bcadcbdab89`](https://github.com/wso2/identity-apps/commit/193f2c8597147db88fdb7ff21bf39bcadcbdab89)]:
  - @wso2is/admin.extensions.v1@2.40.29
  - @wso2is/admin.branding.v1@2.32.128
  - @wso2is/admin.core.v1@2.54.28
  - @wso2is/admin.roles.v2@2.27.342
  - @wso2is/admin.connections.v1@2.36.12
  - @wso2is/admin.server-configurations.v1@2.38.11
  - @wso2is/admin.users.v1@2.37.19

## 2.41.22

### Patch Changes

- [#9797](https://github.com/wso2/identity-apps/pull/9797) [`25ca6cf9e8fc5f1219728aa73e1abe61c1044aca`](https://github.com/wso2/identity-apps/commit/25ca6cf9e8fc5f1219728aa73e1abe61c1044aca) Thanks [@sahandilshan](https://github.com/sahandilshan)! - Add additional ciba configs

* [#9778](https://github.com/wso2/identity-apps/pull/9778) [`63a9edbc6e879fc4a76b7f2a6b330a58ef37611c`](https://github.com/wso2/identity-apps/commit/63a9edbc6e879fc4a76b7f2a6b330a58ef37611c) Thanks [@PasinduYeshan](https://github.com/PasinduYeshan)! - Improve outbound provisioning wizard

* Updated dependencies [[`25ca6cf9e8fc5f1219728aa73e1abe61c1044aca`](https://github.com/wso2/identity-apps/commit/25ca6cf9e8fc5f1219728aa73e1abe61c1044aca), [`63a9edbc6e879fc4a76b7f2a6b330a58ef37611c`](https://github.com/wso2/identity-apps/commit/63a9edbc6e879fc4a76b7f2a6b330a58ef37611c), [`c1fabf4ef861da56adba0ed0fc10aa65638471fc`](https://github.com/wso2/identity-apps/commit/c1fabf4ef861da56adba0ed0fc10aa65638471fc)]:
  - @wso2is/i18n@2.37.1
  - @wso2is/admin.connections.v1@2.36.10
  - @wso2is/admin.claims.v1@2.30.4
  - @wso2is/admin.branding.v1@2.32.126
  - @wso2is/admin.core.v1@2.54.26
  - @wso2is/admin.roles.v2@2.27.340
  - @wso2is/admin.server-configurations.v1@2.38.9
  - @wso2is/admin.users.v1@2.37.17

## 2.41.21

### Patch Changes

- [#9761](https://github.com/wso2/identity-apps/pull/9761) [`0b1fc6523f43b7151132cd96036bbd4b3f8ba1a0`](https://github.com/wso2/identity-apps/commit/0b1fc6523f43b7151132cd96036bbd4b3f8ba1a0) Thanks [@PasinduYeshan](https://github.com/PasinduYeshan)! - Improve outbound provisioning wizard

- Updated dependencies [[`0b1fc6523f43b7151132cd96036bbd4b3f8ba1a0`](https://github.com/wso2/identity-apps/commit/0b1fc6523f43b7151132cd96036bbd4b3f8ba1a0)]:
  - @wso2is/admin.connections.v1@2.36.7
  - @wso2is/admin.branding.v1@2.32.123
  - @wso2is/admin.core.v1@2.54.23
  - @wso2is/admin.roles.v2@2.27.337
  - @wso2is/admin.server-configurations.v1@2.38.6
  - @wso2is/admin.users.v1@2.37.14

## 2.41.20

### Patch Changes

- [#9766](https://github.com/wso2/identity-apps/pull/9766) [`209d099801560b7a9a72d11e6864b9dc5e463f76`](https://github.com/wso2/identity-apps/commit/209d099801560b7a9a72d11e6864b9dc5e463f76) Thanks [@VivekVinushanth](https://github.com/VivekVinushanth)! - dynamic discovery

- Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.122
  - @wso2is/admin.core.v1@2.54.22
  - @wso2is/admin.roles.v2@2.27.336
  - @wso2is/admin.connections.v1@2.36.6
  - @wso2is/admin.server-configurations.v1@2.38.5
  - @wso2is/admin.users.v1@2.37.13

## 2.41.19

### Patch Changes

- [#9742](https://github.com/wso2/identity-apps/pull/9742) [`041d7e4c3b1ae6a82839ea7d698bd12c25056123`](https://github.com/wso2/identity-apps/commit/041d7e4c3b1ae6a82839ea7d698bd12c25056123) Thanks [@Malith-19](https://github.com/Malith-19)! - Improve the UI to hide the refresh token extend configuration while refresh renew token is disabled.

- Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.119
  - @wso2is/admin.core.v1@2.54.19
  - @wso2is/admin.roles.v2@2.27.333
  - @wso2is/admin.connections.v1@2.36.2
  - @wso2is/admin.server-configurations.v1@2.38.2
  - @wso2is/admin.users.v1@2.37.10

## 2.41.18

### Patch Changes

- [#9736](https://github.com/wso2/identity-apps/pull/9736) [`37f1eae32f0b30c5a060432e41fe5e13285aef01`](https://github.com/wso2/identity-apps/commit/37f1eae32f0b30c5a060432e41fe5e13285aef01) Thanks [@SujanSanjula96](https://github.com/SujanSanjula96)! - Add enable enhanced organization login toggle

- Updated dependencies [[`37f1eae32f0b30c5a060432e41fe5e13285aef01`](https://github.com/wso2/identity-apps/commit/37f1eae32f0b30c5a060432e41fe5e13285aef01)]:
  - @wso2is/admin.core.v1@2.54.16
  - @wso2is/i18n@2.34.10
  - @wso2is/admin.branding.v1@2.32.116
  - @wso2is/admin.roles.v2@2.27.330
  - @wso2is/admin.server-configurations.v1@2.37.27
  - @wso2is/admin.users.v1@2.37.7
  - @wso2is/admin.connections.v1@2.35.20

## 2.41.17

### Patch Changes

- [#9699](https://github.com/wso2/identity-apps/pull/9699) [`413d08d82b88fb248b45e6a6e6e668a84d7f6a19`](https://github.com/wso2/identity-apps/commit/413d08d82b88fb248b45e6a6e6e668a84d7f6a19) Thanks [@piraveena](https://github.com/piraveena)! - Add feature gate logic for OIDC front-channel logout

- Updated dependencies [[`413d08d82b88fb248b45e6a6e6e668a84d7f6a19`](https://github.com/wso2/identity-apps/commit/413d08d82b88fb248b45e6a6e6e668a84d7f6a19)]:
  - @wso2is/admin.extensions.v1@2.40.27
  - @wso2is/admin.feature-gate.v1@1.9.1
  - @wso2is/access-control@3.5.2
  - @wso2is/admin.branding.v1@2.32.114
  - @wso2is/admin.login-flow-builder.v1@2.29.4
  - @wso2is/admin.login-flow.ai.v1@2.27.109
  - @wso2is/admin.core.v1@2.54.14
  - @wso2is/admin.roles.v2@2.27.328
  - @wso2is/admin.server-configurations.v1@2.37.24
  - @wso2is/admin.users.v1@2.37.5
  - @wso2is/admin.connections.v1@2.35.18

## 2.41.16

### Patch Changes

- [#9706](https://github.com/wso2/identity-apps/pull/9706) [`d1e3d8f53406ef45be4483a3eb5a7663dfbdad68`](https://github.com/wso2/identity-apps/commit/d1e3d8f53406ef45be4483a3eb5a7663dfbdad68) Thanks [@sahandilshan](https://github.com/sahandilshan)! - Improvements to the ciba protocol configuration

* [#9709](https://github.com/wso2/identity-apps/pull/9709) [`b256fb1cf7c979c91f7bf9cb70932cd514d8434c`](https://github.com/wso2/identity-apps/commit/b256fb1cf7c979c91f7bf9cb70932cd514d8434c) Thanks [@sahandilshan](https://github.com/sahandilshan)! - Improvements to the ciba protocol configuration

* Updated dependencies [[`d1e3d8f53406ef45be4483a3eb5a7663dfbdad68`](https://github.com/wso2/identity-apps/commit/d1e3d8f53406ef45be4483a3eb5a7663dfbdad68), [`b256fb1cf7c979c91f7bf9cb70932cd514d8434c`](https://github.com/wso2/identity-apps/commit/b256fb1cf7c979c91f7bf9cb70932cd514d8434c)]:
  - @wso2is/admin.extensions.v1@2.40.24
  - @wso2is/i18n@2.34.8
  - @wso2is/admin.branding.v1@2.32.111
  - @wso2is/admin.core.v1@2.54.11
  - @wso2is/admin.roles.v2@2.27.325
  - @wso2is/admin.connections.v1@2.35.13
  - @wso2is/admin.server-configurations.v1@2.37.21
  - @wso2is/admin.users.v1@2.37.2

## 2.41.15

### Patch Changes

- [#9701](https://github.com/wso2/identity-apps/pull/9701) [`7da789c6ba254f3e6e66c63ebceb7e7108b151a8`](https://github.com/wso2/identity-apps/commit/7da789c6ba254f3e6e66c63ebceb7e7108b151a8) Thanks [@PasinduYeshan](https://github.com/PasinduYeshan)! - Address outbound provisioning blocking mode issue.

- Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.110
  - @wso2is/admin.core.v1@2.54.10
  - @wso2is/admin.roles.v2@2.27.324
  - @wso2is/admin.connections.v1@2.35.12
  - @wso2is/admin.server-configurations.v1@2.37.20
  - @wso2is/admin.users.v1@2.37.1

## 2.41.14

### Patch Changes

- [#9568](https://github.com/wso2/identity-apps/pull/9568) [`6f37a9068f902c2020fdcd22d06caa0f76eecf90`](https://github.com/wso2/identity-apps/commit/6f37a9068f902c2020fdcd22d06caa0f76eecf90) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Introduce UI support for B2B User Sharing

- Updated dependencies [[`6f37a9068f902c2020fdcd22d06caa0f76eecf90`](https://github.com/wso2/identity-apps/commit/6f37a9068f902c2020fdcd22d06caa0f76eecf90)]:
  - @wso2is/admin.users.v1@2.37.0
  - @wso2is/common.ui.shared-access.v1@0.1.4
  - @wso2is/admin.console-settings.v1@2.26.9
  - @wso2is/admin.core.v1@2.54.9
  - @wso2is/i18n@2.34.7
  - @wso2is/admin.branding.v1@2.32.109
  - @wso2is/admin.roles.v2@2.27.323
  - @wso2is/admin.server-configurations.v1@2.37.19
  - @wso2is/admin.connections.v1@2.35.11

## 2.41.13

### Patch Changes

- [#9693](https://github.com/wso2/identity-apps/pull/9693) [`7875b8053d9af4ca38138818bf15596946c83ebe`](https://github.com/wso2/identity-apps/commit/7875b8053d9af4ca38138818bf15596946c83ebe) Thanks [@shashimalcse](https://github.com/shashimalcse)! - Fix Digital Wallet Application Authorization resource name

- Updated dependencies [[`89273a887431c2e7e2bf346bc166dea0667cfc45`](https://github.com/wso2/identity-apps/commit/89273a887431c2e7e2bf346bc166dea0667cfc45)]:
  - @wso2is/admin.core.v1@2.54.7
  - @wso2is/admin.branding.v1@2.32.107
  - @wso2is/admin.roles.v2@2.27.321
  - @wso2is/admin.server-configurations.v1@2.37.17
  - @wso2is/admin.users.v1@2.36.126
  - @wso2is/admin.connections.v1@2.35.9

## 2.41.12

### Patch Changes

- [#9675](https://github.com/wso2/identity-apps/pull/9675) [`e775d9c4454e20e29a506327c99aba687957f3ce`](https://github.com/wso2/identity-apps/commit/e775d9c4454e20e29a506327c99aba687957f3ce) Thanks [@ShanChathusanda93](https://github.com/ShanChathusanda93)! - Improve default token issuer selection based on the current organization id

- Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.105
  - @wso2is/admin.core.v1@2.54.5
  - @wso2is/admin.roles.v2@2.27.319
  - @wso2is/admin.connections.v1@2.35.7
  - @wso2is/admin.server-configurations.v1@2.37.15
  - @wso2is/admin.users.v1@2.36.124

## 2.41.11

### Patch Changes

- [#9677](https://github.com/wso2/identity-apps/pull/9677) [`c3b6f90a9fab3ca270c0ae7b9b09798558fa0869`](https://github.com/wso2/identity-apps/commit/c3b6f90a9fab3ca270c0ae7b9b09798558fa0869) Thanks [@sahandilshan](https://github.com/sahandilshan)! - Remove hardcoded ciba grant name

- Updated dependencies [[`c3b6f90a9fab3ca270c0ae7b9b09798558fa0869`](https://github.com/wso2/identity-apps/commit/c3b6f90a9fab3ca270c0ae7b9b09798558fa0869)]:
  - @wso2is/i18n@2.34.4
  - @wso2is/admin.branding.v1@2.32.103
  - @wso2is/admin.core.v1@2.54.3
  - @wso2is/admin.roles.v2@2.27.317
  - @wso2is/admin.connections.v1@2.35.5
  - @wso2is/admin.server-configurations.v1@2.37.13
  - @wso2is/admin.users.v1@2.36.122

## 2.41.10

### Patch Changes

- [#9674](https://github.com/wso2/identity-apps/pull/9674) [`8bf98aba6e17b25d20231894e6f21e285a00c648`](https://github.com/wso2/identity-apps/commit/8bf98aba6e17b25d20231894e6f21e285a00c648) Thanks [@shashimalcse](https://github.com/shashimalcse)! - Rename VC Client Application to Digital Wallet

- Updated dependencies [[`8bf98aba6e17b25d20231894e6f21e285a00c648`](https://github.com/wso2/identity-apps/commit/8bf98aba6e17b25d20231894e6f21e285a00c648)]:
  - @wso2is/admin.application-templates.v1@1.5.11
  - @wso2is/admin.extensions.v1@2.40.23
  - @wso2is/admin.branding.v1@2.32.102
  - @wso2is/admin.core.v1@2.54.2
  - @wso2is/admin.roles.v2@2.27.316
  - @wso2is/admin.connections.v1@2.35.4
  - @wso2is/admin.server-configurations.v1@2.37.12
  - @wso2is/admin.users.v1@2.36.121

## 2.41.9

### Patch Changes

- [#9609](https://github.com/wso2/identity-apps/pull/9609) [`462c16471302dd0b197ef8cad758146e10af2ab0`](https://github.com/wso2/identity-apps/commit/462c16471302dd0b197ef8cad758146e10af2ab0) Thanks [@sahandilshan](https://github.com/sahandilshan)! - Add CIBA support for protocol configuration

- Updated dependencies [[`a4db7d691345f8849a92e26e9fb904dfc7d7bcef`](https://github.com/wso2/identity-apps/commit/a4db7d691345f8849a92e26e9fb904dfc7d7bcef), [`462c16471302dd0b197ef8cad758146e10af2ab0`](https://github.com/wso2/identity-apps/commit/462c16471302dd0b197ef8cad758146e10af2ab0)]:
  - @wso2is/admin.console-settings.v1@2.26.8
  - @wso2is/admin.core.v1@2.54.1
  - @wso2is/admin.extensions.v1@2.40.22
  - @wso2is/i18n@2.34.3
  - @wso2is/admin.branding.v1@2.32.101
  - @wso2is/admin.server-configurations.v1@2.37.11
  - @wso2is/admin.users.v1@2.36.120
  - @wso2is/admin.roles.v2@2.27.315
  - @wso2is/admin.connections.v1@2.35.3

## 2.41.8

### Patch Changes

- [#9589](https://github.com/wso2/identity-apps/pull/9589) [`9c98499dd77a7ac7d4f30be22710342f4e000257`](https://github.com/wso2/identity-apps/commit/9c98499dd77a7ac7d4f30be22710342f4e000257) Thanks [@PasinduYeshan](https://github.com/PasinduYeshan)! - Revamp outbound provisioning.

- Updated dependencies [[`d034eb37fd3d1e9c16570d89bd01381303570be7`](https://github.com/wso2/identity-apps/commit/d034eb37fd3d1e9c16570d89bd01381303570be7), [`9c98499dd77a7ac7d4f30be22710342f4e000257`](https://github.com/wso2/identity-apps/commit/9c98499dd77a7ac7d4f30be22710342f4e000257)]:
  - @wso2is/admin.core.v1@2.54.0
  - @wso2is/admin.server-configurations.v1@2.37.10
  - @wso2is/admin.connections.v1@2.35.2
  - @wso2is/admin.extensions.v1@2.40.21
  - @wso2is/i18n@2.34.2
  - @wso2is/admin.branding.v1@2.32.100
  - @wso2is/admin.users.v1@2.36.119
  - @wso2is/admin.roles.v2@2.27.314

## 2.41.7

### Patch Changes

- [#9645](https://github.com/wso2/identity-apps/pull/9645) [`d0761e466c899df3701b2f918c955e89f1dce1e3`](https://github.com/wso2/identity-apps/commit/d0761e466c899df3701b2f918c955e89f1dce1e3) Thanks [@ShanChathusanda93](https://github.com/ShanChathusanda93)! - Enable issuer selection for sub organization applications

- Updated dependencies [[`d0761e466c899df3701b2f918c955e89f1dce1e3`](https://github.com/wso2/identity-apps/commit/d0761e466c899df3701b2f918c955e89f1dce1e3)]:
  - @wso2is/admin.organizations.v1@2.28.1
  - @wso2is/i18n@2.34.1
  - @wso2is/admin.branding.v1@2.32.99
  - @wso2is/admin.core.v1@2.53.8
  - @wso2is/admin.server-configurations.v1@2.37.9
  - @wso2is/admin.users.v1@2.36.118
  - @wso2is/admin.roles.v2@2.27.313

## 2.41.6

### Patch Changes

- [#9649](https://github.com/wso2/identity-apps/pull/9649) [`dc6b3662200e53d4fc4cfedf8f79922ebe4ac70f`](https://github.com/wso2/identity-apps/commit/dc6b3662200e53d4fc4cfedf8f79922ebe4ac70f) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Bring support to configure custom first-factor and second-factor authenticator names for application login flow UI

- Updated dependencies [[`dc6b3662200e53d4fc4cfedf8f79922ebe4ac70f`](https://github.com/wso2/identity-apps/commit/dc6b3662200e53d4fc4cfedf8f79922ebe4ac70f)]:
  - @wso2is/admin.core.v1@2.53.5
  - @wso2is/admin.branding.v1@2.32.96
  - @wso2is/admin.roles.v2@2.27.310
  - @wso2is/admin.server-configurations.v1@2.37.6
  - @wso2is/admin.users.v1@2.36.115

## 2.41.5

### Patch Changes

- [#9640](https://github.com/wso2/identity-apps/pull/9640) [`d4bb11671903ab9df341e9685203065b764fec5c`](https://github.com/wso2/identity-apps/commit/d4bb11671903ab9df341e9685203065b764fec5c) Thanks [@savindi7](https://github.com/savindi7)! - Improvements to content and styling.

- Updated dependencies [[`d4bb11671903ab9df341e9685203065b764fec5c`](https://github.com/wso2/identity-apps/commit/d4bb11671903ab9df341e9685203065b764fec5c)]:
  - @wso2is/admin.identity-providers.v1@2.27.1
  - @wso2is/admin.connections.v1@2.35.1
  - @wso2is/admin.branding.v1@2.32.95
  - @wso2is/admin.core.v1@2.53.4
  - @wso2is/admin.roles.v2@2.27.309
  - @wso2is/admin.server-configurations.v1@2.37.5
  - @wso2is/admin.users.v1@2.36.114

## 2.41.4

### Patch Changes

- [#9598](https://github.com/wso2/identity-apps/pull/9598) [`50c910e6d0c098c2a5a125eb7abd1a255d66e759`](https://github.com/wso2/identity-apps/commit/50c910e6d0c098c2a5a125eb7abd1a255d66e759) Thanks [@BimsaraBodaragama](https://github.com/BimsaraBodaragama)! - Remove duplication of scope names for reused scopes under system APIs

- Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.94
  - @wso2is/admin.core.v1@2.53.3
  - @wso2is/admin.roles.v2@2.27.308
  - @wso2is/admin.server-configurations.v1@2.37.4
  - @wso2is/admin.users.v1@2.36.113

## 2.41.3

### Patch Changes

- [#9619](https://github.com/wso2/identity-apps/pull/9619) [`03a5f7c376174bfd6d6743606f4b7e70bbe6ad8e`](https://github.com/wso2/identity-apps/commit/03a5f7c376174bfd6d6743606f4b7e70bbe6ad8e) Thanks [@ShanChathusanda93](https://github.com/ShanChathusanda93)! - Introduce the Issuer Usage Scope component for Login and Registration

- Updated dependencies [[`3a5cb2ab691cedf73b372881d18b3c8cda92418f`](https://github.com/wso2/identity-apps/commit/3a5cb2ab691cedf73b372881d18b3c8cda92418f), [`03a5f7c376174bfd6d6743606f4b7e70bbe6ad8e`](https://github.com/wso2/identity-apps/commit/03a5f7c376174bfd6d6743606f4b7e70bbe6ad8e)]:
  - @wso2is/admin.userstores.v1@2.27.41
  - @wso2is/admin.roles.v2@2.27.306
  - @wso2is/admin.server-configurations.v1@2.37.2
  - @wso2is/admin.core.v1@2.53.1
  - @wso2is/i18n@2.33.3
  - @wso2is/admin.branding.v1@2.32.92
  - @wso2is/admin.users.v1@2.36.111

## 2.41.2

### Patch Changes

- [#9594](https://github.com/wso2/identity-apps/pull/9594) [`4ccde0b53f0d28c2645429562989d20f7958de55`](https://github.com/wso2/identity-apps/commit/4ccde0b53f0d28c2645429562989d20f7958de55) Thanks [@savindi7](https://github.com/savindi7)! - Add the user onboarding console feature and related improvements.

- Updated dependencies [[`d375e3117837c9109d51fc85950df4d7cd40b4e1`](https://github.com/wso2/identity-apps/commit/d375e3117837c9109d51fc85950df4d7cd40b4e1), [`4ccde0b53f0d28c2645429562989d20f7958de55`](https://github.com/wso2/identity-apps/commit/4ccde0b53f0d28c2645429562989d20f7958de55)]:
  - @wso2is/admin.server-configurations.v1@2.37.0
  - @wso2is/admin.extensions.v1@2.40.20
  - @wso2is/admin.feature-gate.v1@1.8.1
  - @wso2is/i18n@2.33.2
  - @wso2is/access-control@3.5.1
  - @wso2is/admin.template-core.v1@1.5.161
  - @wso2is/admin.branding.v1@2.32.90
  - @wso2is/admin.core.v1@2.52.1
  - @wso2is/admin.login-flow-builder.v1@2.29.2
  - @wso2is/admin.login-flow.ai.v1@2.27.107
  - @wso2is/admin.users.v1@2.36.109
  - @wso2is/admin.roles.v2@2.27.304

## 2.41.1

### Patch Changes

- [#9606](https://github.com/wso2/identity-apps/pull/9606) [`f9f713c5de2cb3e68c25ae09f7d09c7829a2df08`](https://github.com/wso2/identity-apps/commit/f9f713c5de2cb3e68c25ae09f7d09c7829a2df08) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Add support for configurable first factor & second factor authenticators in login flow

- Updated dependencies [[`f9f713c5de2cb3e68c25ae09f7d09c7829a2df08`](https://github.com/wso2/identity-apps/commit/f9f713c5de2cb3e68c25ae09f7d09c7829a2df08)]:
  - @wso2is/admin.core.v1@2.51.1
  - @wso2is/admin.branding.v1@2.32.88
  - @wso2is/admin.roles.v2@2.27.302
  - @wso2is/admin.server-configurations.v1@2.36.7
  - @wso2is/admin.users.v1@2.36.107

## 2.41.0

### Minor Changes

- [#9577](https://github.com/wso2/identity-apps/pull/9577) [`5e96563efa7eb0807db57487b417a2f820474e36`](https://github.com/wso2/identity-apps/commit/5e96563efa7eb0807db57487b417a2f820474e36) Thanks [@NipuniBhagya](https://github.com/NipuniBhagya)! - Add visual editor notification system and improve api based login flow configuration

### Patch Changes

- Updated dependencies [[`5e96563efa7eb0807db57487b417a2f820474e36`](https://github.com/wso2/identity-apps/commit/5e96563efa7eb0807db57487b417a2f820474e36)]:
  - @wso2is/admin.login-flow-builder.v1@2.29.0
  - @wso2is/i18n@2.32.3
  - @wso2is/admin.branding.v1@2.32.86
  - @wso2is/admin.core.v1@2.50.5
  - @wso2is/admin.roles.v2@2.27.300
  - @wso2is/admin.server-configurations.v1@2.36.5
  - @wso2is/admin.users.v1@2.36.105

## 2.40.14

### Patch Changes

- [#9590](https://github.com/wso2/identity-apps/pull/9590) [`604f1afdbf310cd4b059c00cd770cf99a29721c7`](https://github.com/wso2/identity-apps/commit/604f1afdbf310cd4b059c00cd770cf99a29721c7) Thanks [@piraveena](https://github.com/piraveena)! - Fix OIDC Frontchannel logout update bug in SPA template

- Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.85
  - @wso2is/admin.core.v1@2.50.4
  - @wso2is/admin.roles.v2@2.27.299
  - @wso2is/admin.server-configurations.v1@2.36.4
  - @wso2is/admin.users.v1@2.36.104

## 2.40.13

### Patch Changes

- [#9578](https://github.com/wso2/identity-apps/pull/9578) [`c67bea3eb2709848056bd9e32801605649783ae1`](https://github.com/wso2/identity-apps/commit/c67bea3eb2709848056bd9e32801605649783ae1) Thanks [@AfraHussaindeen](https://github.com/AfraHussaindeen)! - Add support for enableJwtScopeAsArray in access token configuration in application API

- Updated dependencies [[`ae891252fdf29b6b33770daf657032eb9ff5cc8e`](https://github.com/wso2/identity-apps/commit/ae891252fdf29b6b33770daf657032eb9ff5cc8e)]:
  - @wso2is/admin.core.v1@2.50.3
  - @wso2is/i18n@2.32.2
  - @wso2is/admin.branding.v1@2.32.84
  - @wso2is/admin.roles.v2@2.27.298
  - @wso2is/admin.server-configurations.v1@2.36.3
  - @wso2is/admin.users.v1@2.36.103

## 2.40.12

### Patch Changes

- [#9581](https://github.com/wso2/identity-apps/pull/9581) [`b12c67f61552efde75264e64ee3aaad2df845ef2`](https://github.com/wso2/identity-apps/commit/b12c67f61552efde75264e64ee3aaad2df845ef2) Thanks [@shashimalcse](https://github.com/shashimalcse)! - Change digital wallet application template name to vc client application

* [#9556](https://github.com/wso2/identity-apps/pull/9556) [`c7571540bdbbb68fd650e9c356823ad3d7f9dade`](https://github.com/wso2/identity-apps/commit/c7571540bdbbb68fd650e9c356823ad3d7f9dade) Thanks [@shashimalcse](https://github.com/shashimalcse)! - Add digital wallet application template

* Updated dependencies [[`b12c67f61552efde75264e64ee3aaad2df845ef2`](https://github.com/wso2/identity-apps/commit/b12c67f61552efde75264e64ee3aaad2df845ef2), [`b463a2e8339a6c237911e164d6faf174a5501d83`](https://github.com/wso2/identity-apps/commit/b463a2e8339a6c237911e164d6faf174a5501d83), [`c7571540bdbbb68fd650e9c356823ad3d7f9dade`](https://github.com/wso2/identity-apps/commit/c7571540bdbbb68fd650e9c356823ad3d7f9dade)]:
  - @wso2is/admin.application-templates.v1@1.5.10
  - @wso2is/admin.extensions.v1@2.40.19
  - @wso2is/i18n@2.32.1
  - @wso2is/admin.api-resources.v2@2.26.6
  - @wso2is/admin.branding.v1@2.32.83
  - @wso2is/admin.core.v1@2.50.2
  - @wso2is/admin.roles.v2@2.27.297
  - @wso2is/admin.server-configurations.v1@2.36.2
  - @wso2is/admin.users.v1@2.36.102

## 2.40.11

### Patch Changes

- [#9570](https://github.com/wso2/identity-apps/pull/9570) [`6a610a51801cefbc7be622af214e6867d07f8fb1`](https://github.com/wso2/identity-apps/commit/6a610a51801cefbc7be622af214e6867d07f8fb1) Thanks [@hwupathum](https://github.com/hwupathum)! - Enable request object signature validation config by default

- Updated dependencies [[`6a610a51801cefbc7be622af214e6867d07f8fb1`](https://github.com/wso2/identity-apps/commit/6a610a51801cefbc7be622af214e6867d07f8fb1)]:
  - @wso2is/admin.extensions.v1@2.40.18
  - @wso2is/i18n@2.31.8
  - @wso2is/admin.branding.v1@2.32.80
  - @wso2is/admin.core.v1@2.49.132
  - @wso2is/admin.roles.v2@2.27.294
  - @wso2is/admin.server-configurations.v1@2.35.146
  - @wso2is/admin.users.v1@2.36.99

## 2.40.10

### Patch Changes

- [#9513](https://github.com/wso2/identity-apps/pull/9513) [`4a96e3cc3b1938aba79e3499293175e98e36e397`](https://github.com/wso2/identity-apps/commit/4a96e3cc3b1938aba79e3499293175e98e36e397) Thanks [@ShanChathusanda93](https://github.com/ShanChathusanda93)! - Enable selected token bindings for sub org applications

- Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.78
  - @wso2is/admin.core.v1@2.49.130
  - @wso2is/admin.roles.v2@2.27.292
  - @wso2is/admin.server-configurations.v1@2.35.144
  - @wso2is/admin.users.v1@2.36.97

## 2.40.9

### Patch Changes

- [#9561](https://github.com/wso2/identity-apps/pull/9561) [`990145c9e05c34eaea4f2ae774f8a91cd0246f8c`](https://github.com/wso2/identity-apps/commit/990145c9e05c34eaea4f2ae774f8a91cd0246f8c) Thanks [@ShanChathusanda93](https://github.com/ShanChathusanda93)! - Construct well-known endpoint to execute in tenant perspective path

- Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.77
  - @wso2is/admin.core.v1@2.49.129
  - @wso2is/admin.roles.v2@2.27.291
  - @wso2is/admin.server-configurations.v1@2.35.143
  - @wso2is/admin.users.v1@2.36.96

## 2.40.8

### Patch Changes

- [#9552](https://github.com/wso2/identity-apps/pull/9552) [`17bada0aa5d243ee9a97c9c99922cec079246fb5`](https://github.com/wso2/identity-apps/commit/17bada0aa5d243ee9a97c9c99922cec079246fb5) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Implement lazy loading for API resource authorization modal

- Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.74
  - @wso2is/admin.core.v1@2.49.126
  - @wso2is/admin.roles.v2@2.27.288
  - @wso2is/admin.server-configurations.v1@2.35.140
  - @wso2is/admin.users.v1@2.36.93

## 2.40.7

### Patch Changes

- [#9546](https://github.com/wso2/identity-apps/pull/9546) [`7c61029c15fa4aea3b0d37beff93271e8d942b17`](https://github.com/wso2/identity-apps/commit/7c61029c15fa4aea3b0d37beff93271e8d942b17) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Hide "Logout URL" heading when no logout fields are rendered

- Updated dependencies [[`b41960bcdbf7454020a3466d745d80bcc0e4cc05`](https://github.com/wso2/identity-apps/commit/b41960bcdbf7454020a3466d745d80bcc0e4cc05)]:
  - @wso2is/admin.feature-gate.v1@1.7.10
  - @wso2is/admin.core.v1@2.49.125
  - @wso2is/i18n@2.31.4
  - @wso2is/admin.branding.v1@2.32.73
  - @wso2is/admin.login-flow-builder.v1@2.28.2
  - @wso2is/admin.login-flow.ai.v1@2.27.105
  - @wso2is/admin.roles.v2@2.27.287
  - @wso2is/admin.server-configurations.v1@2.35.139
  - @wso2is/admin.users.v1@2.36.92

## 2.40.6

### Patch Changes

- [#9541](https://github.com/wso2/identity-apps/pull/9541) [`cf69e93cb486fafbd069dfe8f9de280e4a6106c0`](https://github.com/wso2/identity-apps/commit/cf69e93cb486fafbd069dfe8f9de280e4a6106c0) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Fix duplicate user attributes being shown in attribute selection wizard in saml applications

- Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.72
  - @wso2is/admin.core.v1@2.49.124
  - @wso2is/admin.roles.v2@2.27.286
  - @wso2is/admin.server-configurations.v1@2.35.138
  - @wso2is/admin.users.v1@2.36.91

## 2.40.5

### Patch Changes

- [#9526](https://github.com/wso2/identity-apps/pull/9526) [`e6a47d39182d59cc184545565e44b5614ee8bbed`](https://github.com/wso2/identity-apps/commit/e6a47d39182d59cc184545565e44b5614ee8bbed) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Fix secondary user stores not appearing in application inbound provisioning for tenant organizations by removing the isSuperOrganization check

- Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.71
  - @wso2is/admin.core.v1@2.49.123
  - @wso2is/admin.roles.v2@2.27.285
  - @wso2is/admin.server-configurations.v1@2.35.137
  - @wso2is/admin.users.v1@2.36.90

## 2.40.4

### Patch Changes

- [#9538](https://github.com/wso2/identity-apps/pull/9538) [`2156200ab4df846653f0eb3b74d0ba9fd6f66858`](https://github.com/wso2/identity-apps/commit/2156200ab4df846653f0eb3b74d0ba9fd6f66858) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Improve app branding UX by loading all available applications in the application dropdown through infinite scrolling

- Updated dependencies [[`2156200ab4df846653f0eb3b74d0ba9fd6f66858`](https://github.com/wso2/identity-apps/commit/2156200ab4df846653f0eb3b74d0ba9fd6f66858), [`9828efe39a89615b2e0840867b30e15009fd9c40`](https://github.com/wso2/identity-apps/commit/9828efe39a89615b2e0840867b30e15009fd9c40)]:
  - @wso2is/admin.branding.v1@2.32.70
  - @wso2is/i18n@2.31.3
  - @wso2is/admin.core.v1@2.49.122
  - @wso2is/admin.roles.v2@2.27.284
  - @wso2is/admin.server-configurations.v1@2.35.136
  - @wso2is/admin.users.v1@2.36.89

## 2.40.3

### Patch Changes

- [#9534](https://github.com/wso2/identity-apps/pull/9534) [`deb32665d46730819819b89dd2f62b9f875a57ce`](https://github.com/wso2/identity-apps/commit/deb32665d46730819819b89dd2f62b9f875a57ce) Thanks [@Malith-19](https://github.com/Malith-19)! - Fix the extendRenewedRefreshTokenExpiryTime property not updated in SPA.

- Updated dependencies [[`4d89bb8bc532a5da5a3f216ba0ca586c2d317e28`](https://github.com/wso2/identity-apps/commit/4d89bb8bc532a5da5a3f216ba0ca586c2d317e28)]:
  - @wso2is/admin.roles.v2@2.27.283
  - @wso2is/admin.core.v1@2.49.121
  - @wso2is/admin.branding.v1@2.32.69
  - @wso2is/admin.server-configurations.v1@2.35.135
  - @wso2is/admin.users.v1@2.36.88

## 2.40.2

### Patch Changes

- [#9530](https://github.com/wso2/identity-apps/pull/9530) [`92250311d25574063f8a28c39d0927d0a33a2407`](https://github.com/wso2/identity-apps/commit/92250311d25574063f8a28c39d0927d0a33a2407) Thanks [@piraveena](https://github.com/piraveena)! - Add OIDC Frontchannel logout UI

- Updated dependencies [[`92250311d25574063f8a28c39d0927d0a33a2407`](https://github.com/wso2/identity-apps/commit/92250311d25574063f8a28c39d0927d0a33a2407)]:
  - @wso2is/admin.extensions.v1@2.40.17
  - @wso2is/i18n@2.31.2
  - @wso2is/admin.core.v1@2.49.120
  - @wso2is/admin.roles.v2@2.27.282
  - @wso2is/admin.branding.v1@2.32.68
  - @wso2is/admin.server-configurations.v1@2.35.134
  - @wso2is/admin.users.v1@2.36.87

## 2.40.1

### Patch Changes

- [#9499](https://github.com/wso2/identity-apps/pull/9499) [`635763853fbf901546fd6833097159f96a21bd6f`](https://github.com/wso2/identity-apps/commit/635763853fbf901546fd6833097159f96a21bd6f) Thanks [@piraveena](https://github.com/piraveena)! - Add OIDC Frontchannel logout UI

- Updated dependencies [[`635763853fbf901546fd6833097159f96a21bd6f`](https://github.com/wso2/identity-apps/commit/635763853fbf901546fd6833097159f96a21bd6f)]:
  - @wso2is/admin.extensions.v1@2.40.16
  - @wso2is/i18n@2.31.1
  - @wso2is/admin.core.v1@2.49.119
  - @wso2is/admin.roles.v2@2.27.281
  - @wso2is/admin.branding.v1@2.32.67
  - @wso2is/admin.server-configurations.v1@2.35.133
  - @wso2is/admin.users.v1@2.36.86

## 2.40.0

### Minor Changes

- [#9470](https://github.com/wso2/identity-apps/pull/9470) [`e7718a8ac92149d0a3ea0901ed9e5678b1377487`](https://github.com/wso2/identity-apps/commit/e7718a8ac92149d0a3ea0901ed9e5678b1377487) Thanks [@Malith-19](https://github.com/Malith-19)! - Add refresh token extend expiry time application config support.

### Patch Changes

- Updated dependencies [[`e7718a8ac92149d0a3ea0901ed9e5678b1377487`](https://github.com/wso2/identity-apps/commit/e7718a8ac92149d0a3ea0901ed9e5678b1377487)]:
  - @wso2is/i18n@2.31.0
  - @wso2is/admin.core.v1@2.49.116
  - @wso2is/admin.roles.v2@2.27.278
  - @wso2is/admin.branding.v1@2.32.64
  - @wso2is/admin.server-configurations.v1@2.35.130
  - @wso2is/admin.users.v1@2.36.83

## 2.39.2

### Patch Changes

- [#9477](https://github.com/wso2/identity-apps/pull/9477) [`aa98380a904e0b336261bc929334387595e5f79d`](https://github.com/wso2/identity-apps/commit/aa98380a904e0b336261bc929334387595e5f79d) Thanks [@AfraHussaindeen](https://github.com/AfraHussaindeen)! - Fix typo in application backchannel logout url section

- Updated dependencies [[`6150a320b2be8fceccb98d13b65b2ae6368c2f55`](https://github.com/wso2/identity-apps/commit/6150a320b2be8fceccb98d13b65b2ae6368c2f55), [`aa98380a904e0b336261bc929334387595e5f79d`](https://github.com/wso2/identity-apps/commit/aa98380a904e0b336261bc929334387595e5f79d), [`872561c19d12e4fbbd034fbc6105bd1c008c36e8`](https://github.com/wso2/identity-apps/commit/872561c19d12e4fbbd034fbc6105bd1c008c36e8), [`ae21137b08c1f8bcfb378afe6c995ec750207f25`](https://github.com/wso2/identity-apps/commit/ae21137b08c1f8bcfb378afe6c995ec750207f25)]:
  - @wso2is/admin.users.v1@2.36.78
  - @wso2is/i18n@2.30.60
  - @wso2is/admin.identity-providers.v1@2.26.211
  - @wso2is/admin.connections.v1@2.34.12
  - @wso2is/admin.core.v1@2.49.111
  - @wso2is/admin.roles.v2@2.27.273
  - @wso2is/admin.branding.v1@2.32.59
  - @wso2is/admin.server-configurations.v1@2.35.125

## 2.39.1

### Patch Changes

- [#9471](https://github.com/wso2/identity-apps/pull/9471) [`b946e9aa72169d6ff007ad3262ed2f9ce76c2496`](https://github.com/wso2/identity-apps/commit/b946e9aa72169d6ff007ad3262ed2f9ce76c2496) Thanks [@ThaminduR](https://github.com/ThaminduR)! - Remove tier dependency

- Updated dependencies [[`b3b3b61d8dd51d4fd0f081bc757de186c63c34df`](https://github.com/wso2/identity-apps/commit/b3b3b61d8dd51d4fd0f081bc757de186c63c34df)]:
  - @wso2is/admin.extensions.v1@2.40.13
  - @wso2is/admin.core.v1@2.49.109
  - @wso2is/i18n@2.30.58
  - @wso2is/admin.branding.v1@2.32.57
  - @wso2is/admin.server-configurations.v1@2.35.123
  - @wso2is/admin.users.v1@2.36.76
  - @wso2is/admin.roles.v2@2.27.271

## 2.39.0

### Minor Changes

- [#9461](https://github.com/wso2/identity-apps/pull/9461) [`6b4e8896dee1319f2abfbf6ea618f3bb48073a17`](https://github.com/wso2/identity-apps/commit/6b4e8896dee1319f2abfbf6ea618f3bb48073a17) Thanks [@ThaminduR](https://github.com/ThaminduR)! - Add feature gate integration for conditional auth scripts

### Patch Changes

- Updated dependencies [[`6b4e8896dee1319f2abfbf6ea618f3bb48073a17`](https://github.com/wso2/identity-apps/commit/6b4e8896dee1319f2abfbf6ea618f3bb48073a17)]:
  - @wso2is/admin.login-flow-builder.v1@2.28.0
  - @wso2is/admin.login-flow.ai.v1@2.27.103
  - @wso2is/admin.feature-gate.v1@1.7.8
  - @wso2is/admin.core.v1@2.49.108
  - @wso2is/admin.roles.v2@2.27.270
  - @wso2is/admin.branding.v1@2.32.56
  - @wso2is/admin.server-configurations.v1@2.35.122
  - @wso2is/admin.users.v1@2.36.75

## 2.38.11

### Patch Changes

- [#9460](https://github.com/wso2/identity-apps/pull/9460) [`13becbc4d972e96e59ffffec7bf444811507c3db`](https://github.com/wso2/identity-apps/commit/13becbc4d972e96e59ffffec7bf444811507c3db) Thanks [@ShanChathusanda93](https://github.com/ShanChathusanda93)! - Introduce configs to enable/disable the auth code related UI components

- Updated dependencies [[`471a2ae0e7e95d2376af1e0b325b12efa4e5ced6`](https://github.com/wso2/identity-apps/commit/471a2ae0e7e95d2376af1e0b325b12efa4e5ced6), [`13becbc4d972e96e59ffffec7bf444811507c3db`](https://github.com/wso2/identity-apps/commit/13becbc4d972e96e59ffffec7bf444811507c3db)]:
  - @wso2is/form@2.9.3
  - @wso2is/admin.organizations.v1@2.27.14
  - @wso2is/admin.extensions.v1@2.40.12
  - @wso2is/admin.branding.v1@2.32.54
  - @wso2is/admin.core.v1@2.49.106
  - @wso2is/admin.server-configurations.v1@2.35.120
  - @wso2is/admin.users.v1@2.36.73
  - @wso2is/admin.roles.v2@2.27.268

## 2.38.10

### Patch Changes

- [#9455](https://github.com/wso2/identity-apps/pull/9455) [`6dadf0f543699b1b6b841610cccdbb0a6c2dbcce`](https://github.com/wso2/identity-apps/commit/6dadf0f543699b1b6b841610cccdbb0a6c2dbcce) Thanks [@ShanChathusanda93](https://github.com/ShanChathusanda93)! - enable-app-creation-ui-in-sub-orgs

- Updated dependencies [[`6dadf0f543699b1b6b841610cccdbb0a6c2dbcce`](https://github.com/wso2/identity-apps/commit/6dadf0f543699b1b6b841610cccdbb0a6c2dbcce)]:
  - @wso2is/admin.application-templates.v1@1.5.8
  - @wso2is/admin.extensions.v1@2.40.11
  - @wso2is/admin.core.v1@2.49.105
  - @wso2is/admin.roles.v2@2.27.267
  - @wso2is/admin.branding.v1@2.32.53
  - @wso2is/admin.server-configurations.v1@2.35.119
  - @wso2is/admin.users.v1@2.36.72

## 2.38.9

### Patch Changes

- [#9427](https://github.com/wso2/identity-apps/pull/9427) [`b6be0d6eb32c04e1048aca9c0ca2f199f6df8f0c`](https://github.com/wso2/identity-apps/commit/b6be0d6eb32c04e1048aca9c0ca2f199f6df8f0c) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Implement capability to hide Local Email/SMS OTP authenticators based on deployment config

- Updated dependencies [[`70b912197809cd7dd4b1f72cb0bfa60d71fb5309`](https://github.com/wso2/identity-apps/commit/70b912197809cd7dd4b1f72cb0bfa60d71fb5309), [`b6be0d6eb32c04e1048aca9c0ca2f199f6df8f0c`](https://github.com/wso2/identity-apps/commit/b6be0d6eb32c04e1048aca9c0ca2f199f6df8f0c)]:
  - @wso2is/react-components@2.9.25
  - @wso2is/admin.users.v1@2.36.67
  - @wso2is/admin.login-flow-builder.v1@2.27.4
  - @wso2is/admin.connections.v1@2.34.10
  - @wso2is/core@2.12.5
  - @wso2is/admin.core.v1@2.49.100
  - @wso2is/admin.roles.v2@2.27.262
  - @wso2is/admin.branding.v1@2.32.48
  - @wso2is/admin.server-configurations.v1@2.35.114

## 2.38.8

### Patch Changes

- [#9407](https://github.com/wso2/identity-apps/pull/9407) [`61db6da35f741250319f38544ab73bad64d58cac`](https://github.com/wso2/identity-apps/commit/61db6da35f741250319f38544ab73bad64d58cac) Thanks [@ImalshaD](https://github.com/ImalshaD)! - Hide revokeTokensUponSessionTermination allowing legacy behaviour by configs.

- Updated dependencies [[`3b46527220a12d6d0789965a5747b2c318aa9685`](https://github.com/wso2/identity-apps/commit/3b46527220a12d6d0789965a5747b2c318aa9685), [`61db6da35f741250319f38544ab73bad64d58cac`](https://github.com/wso2/identity-apps/commit/61db6da35f741250319f38544ab73bad64d58cac)]:
  - @wso2is/admin.connections.v1@2.34.9
  - @wso2is/i18n@2.30.55
  - @wso2is/admin.core.v1@2.49.98
  - @wso2is/admin.roles.v2@2.27.260
  - @wso2is/admin.branding.v1@2.32.46
  - @wso2is/admin.server-configurations.v1@2.35.112
  - @wso2is/admin.users.v1@2.36.65

## 2.38.7

### Patch Changes

- [#9366](https://github.com/wso2/identity-apps/pull/9366) [`d87ae1a2408120ed149b22f69851c3a79a579e29`](https://github.com/wso2/identity-apps/commit/d87ae1a2408120ed149b22f69851c3a79a579e29) Thanks [@s-vamshi](https://github.com/s-vamshi)! - Replaced **Moment.js** with **day.js** in `console` and `myaccount` apps to reduce bundle size and improve performance

- Updated dependencies [[`d87ae1a2408120ed149b22f69851c3a79a579e29`](https://github.com/wso2/identity-apps/commit/d87ae1a2408120ed149b22f69851c3a79a579e29)]:
  - @wso2is/admin.server-configurations.v1@2.35.109
  - @wso2is/admin.wsfed-configuration.v1@2.25.206
  - @wso2is/admin.identity-providers.v1@2.26.209
  - @wso2is/admin.console-settings.v1@2.26.4
  - @wso2is/admin.authorization.v1@2.25.90
  - @wso2is/admin.impersonation.v1@1.6.206
  - @wso2is/admin.login-flow.ai.v1@2.27.102
  - @wso2is/admin.organizations.v1@2.27.11
  - @wso2is/admin.subscription.v1@1.5.205
  - @wso2is/admin.connections.v1@2.34.8
  - @wso2is/admin.oidc-scopes.v1@2.26.2
  - @wso2is/admin.extensions.v1@2.40.10
  - @wso2is/admin.userstores.v1@2.27.40
  - @wso2is/admin.branding.v1@2.32.43
  - @wso2is/admin.secrets.v1@2.25.205
  - @wso2is/admin.claims.v1@2.29.14
  - @wso2is/admin.roles.v2@2.27.257
  - @wso2is/admin.users.v1@2.36.62
  - @wso2is/admin.core.v1@2.49.95

## 2.38.6

### Patch Changes

- [#9383](https://github.com/wso2/identity-apps/pull/9383) [`712a5ac2992e5660e5f3ac4bfaa2a88b720aa2bf`](https://github.com/wso2/identity-apps/commit/712a5ac2992e5660e5f3ac4bfaa2a88b720aa2bf) Thanks [@HasiniSama](https://github.com/HasiniSama)! - Improve callback URL input normalization by handling optional parentheses

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.93
  - @wso2is/admin.roles.v2@2.27.255
  - @wso2is/admin.branding.v1@2.32.41
  - @wso2is/admin.server-configurations.v1@2.35.107
  - @wso2is/admin.users.v1@2.36.60

## 2.38.5

### Patch Changes

- [#9356](https://github.com/wso2/identity-apps/pull/9356) [`b8313765f91801be5caeaf8e94b8f88e4d7fe27b`](https://github.com/wso2/identity-apps/commit/b8313765f91801be5caeaf8e94b8f88e4d7fe27b) Thanks [@sheronjay](https://github.com/sheronjay)! - fix the incorrect toast message to show an error message when trying to share the application while no organizations are selected

- Updated dependencies [[`840275cc3311ec4dd4aadc7bc1eb3d4e6cc6ca7b`](https://github.com/wso2/identity-apps/commit/840275cc3311ec4dd4aadc7bc1eb3d4e6cc6ca7b), [`929dd9adb8139a6199ff54ec7c6aea87fbc4e63f`](https://github.com/wso2/identity-apps/commit/929dd9adb8139a6199ff54ec7c6aea87fbc4e63f), [`b8313765f91801be5caeaf8e94b8f88e4d7fe27b`](https://github.com/wso2/identity-apps/commit/b8313765f91801be5caeaf8e94b8f88e4d7fe27b)]:
  - @wso2is/admin.server-configurations.v1@2.35.104
  - @wso2is/admin.identity-providers.v1@2.26.208
  - @wso2is/admin.login-flow-builder.v1@2.27.3
  - @wso2is/admin.console-settings.v1@2.26.3
  - @wso2is/admin.extensions.v1@2.40.9
  - @wso2is/admin.claims.v1@2.29.13
  - @wso2is/admin.roles.v2@2.27.252
  - @wso2is/admin.users.v1@2.36.57
  - @wso2is/admin.core.v1@2.49.90
  - @wso2is/admin.api-resources.v2@2.26.5
  - @wso2is/i18n@2.30.53
  - @wso2is/admin.branding.v1@2.32.38

## 2.38.4

### Patch Changes

- [#9330](https://github.com/wso2/identity-apps/pull/9330) [`c06595150af8b9756f5d165c0b534dbef4341ce5`](https://github.com/wso2/identity-apps/commit/c06595150af8b9756f5d165c0b534dbef4341ce5) Thanks [@mmafrar](https://github.com/mmafrar)! - fix: Remove index files in `@wso2is/common.userstores.v1` package

- Updated dependencies [[`83c0f480bd104adb25b519b6137c49d6642f6723`](https://github.com/wso2/identity-apps/commit/83c0f480bd104adb25b519b6137c49d6642f6723), [`c06595150af8b9756f5d165c0b534dbef4341ce5`](https://github.com/wso2/identity-apps/commit/c06595150af8b9756f5d165c0b534dbef4341ce5)]:
  - @wso2is/admin.oidc-scopes.v1@2.26.1
  - @wso2is/i18n@2.30.52
  - @wso2is/admin.console-settings.v1@2.26.2
  - @wso2is/admin.connections.v1@2.34.7
  - @wso2is/admin.extensions.v1@2.40.8
  - @wso2is/admin.userstores.v1@2.27.39
  - @wso2is/admin.claims.v1@2.29.12
  - @wso2is/admin.roles.v2@2.27.251
  - @wso2is/admin.users.v1@2.36.56
  - @wso2is/admin.core.v1@2.49.89
  - @wso2is/admin.branding.v1@2.32.37
  - @wso2is/admin.server-configurations.v1@2.35.103

## 2.38.3

### Patch Changes

- [#9354](https://github.com/wso2/identity-apps/pull/9354) [`f36dd385de821cea707ad417ea9f3a97e3c5cd15`](https://github.com/wso2/identity-apps/commit/f36dd385de821cea707ad417ea9f3a97e3c5cd15) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Fix application protocol section update issue

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.88
  - @wso2is/admin.roles.v2@2.27.250
  - @wso2is/admin.branding.v1@2.32.36
  - @wso2is/admin.server-configurations.v1@2.35.102
  - @wso2is/admin.users.v1@2.36.55

## 2.38.2

### Patch Changes

- [#9349](https://github.com/wso2/identity-apps/pull/9349) [`8f213eae3ccb1eb49e9fffe8bd9a2950cd07bbe2`](https://github.com/wso2/identity-apps/commit/8f213eae3ccb1eb49e9fffe8bd9a2950cd07bbe2) Thanks [@ashanthamara](https://github.com/ashanthamara)! - Minor improvements to application script editor in read only mode

- Updated dependencies [[`8f213eae3ccb1eb49e9fffe8bd9a2950cd07bbe2`](https://github.com/wso2/identity-apps/commit/8f213eae3ccb1eb49e9fffe8bd9a2950cd07bbe2)]:
  - @wso2is/admin.login-flow-builder.v1@2.27.2
  - @wso2is/i18n@2.30.50
  - @wso2is/admin.core.v1@2.49.85
  - @wso2is/admin.roles.v2@2.27.247
  - @wso2is/admin.branding.v1@2.32.33
  - @wso2is/admin.server-configurations.v1@2.35.99
  - @wso2is/admin.users.v1@2.36.52

## 2.38.1

### Patch Changes

- [#9344](https://github.com/wso2/identity-apps/pull/9344) [`5fa6d5ec7e48599bdd32d06d1b03be600d242b2d`](https://github.com/wso2/identity-apps/commit/5fa6d5ec7e48599bdd32d06d1b03be600d242b2d) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Fix issue in SPA updating when client secret is not available

* [#9345](https://github.com/wso2/identity-apps/pull/9345) [`52e6c4704314d7b168f91d559966356a1f159459`](https://github.com/wso2/identity-apps/commit/52e6c4704314d7b168f91d559966356a1f159459) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Fix API authorization RBAC logic

* Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.84
  - @wso2is/admin.roles.v2@2.27.246
  - @wso2is/admin.branding.v1@2.32.32
  - @wso2is/admin.server-configurations.v1@2.35.98
  - @wso2is/admin.users.v1@2.36.51

## 2.38.0

### Minor Changes

- [#9325](https://github.com/wso2/identity-apps/pull/9325) [`31559adf396bfc4482cf24542ba746e2995ab82b`](https://github.com/wso2/identity-apps/commit/31559adf396bfc4482cf24542ba746e2995ab82b) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Rename authenticationScript sub feature to applicationAuthenticationScript

### Patch Changes

- [#9325](https://github.com/wso2/identity-apps/pull/9325) [`dae5e73820feef56c679bd4981d8eda876416970`](https://github.com/wso2/identity-apps/commit/dae5e73820feef56c679bd4981d8eda876416970) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Update sub feature names to match API resource collections

- Updated dependencies [[`428be49ea1d8f245ca9217c126b4152e5caf1a9e`](https://github.com/wso2/identity-apps/commit/428be49ea1d8f245ca9217c126b4152e5caf1a9e), [`31559adf396bfc4482cf24542ba746e2995ab82b`](https://github.com/wso2/identity-apps/commit/31559adf396bfc4482cf24542ba746e2995ab82b), [`82e74eaa2f352274cf36b083bc0eafb26ff6bad7`](https://github.com/wso2/identity-apps/commit/82e74eaa2f352274cf36b083bc0eafb26ff6bad7)]:
  - @wso2is/admin.users.v1@2.36.50
  - @wso2is/i18n@2.30.49
  - @wso2is/admin.login-flow-builder.v1@2.27.0
  - @wso2is/admin.console-settings.v1@2.26.0
  - @wso2is/admin.core.v1@2.49.83
  - @wso2is/admin.roles.v2@2.27.245
  - @wso2is/admin.branding.v1@2.32.31
  - @wso2is/admin.server-configurations.v1@2.35.97

## 2.37.18

### Patch Changes

- [#9298](https://github.com/wso2/identity-apps/pull/9298) [`b84d5d4cab5f0b2201cda15d30196df29af50c36`](https://github.com/wso2/identity-apps/commit/b84d5d4cab5f0b2201cda15d30196df29af50c36) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Improve RBAC in applications' client secret field

- Updated dependencies [[`433d2a34ea4e7b69eaf45f96866f5acc2a70b1e9`](https://github.com/wso2/identity-apps/commit/433d2a34ea4e7b69eaf45f96866f5acc2a70b1e9), [`eb9eea6dacb6bc1fab9a305387d75714e18e3309`](https://github.com/wso2/identity-apps/commit/eb9eea6dacb6bc1fab9a305387d75714e18e3309), [`939bb25524a0a248cc482bd1022942583547ebc0`](https://github.com/wso2/identity-apps/commit/939bb25524a0a248cc482bd1022942583547ebc0), [`b0de4e126b5c4f49ce6793be66f8b5ec22102396`](https://github.com/wso2/identity-apps/commit/b0de4e126b5c4f49ce6793be66f8b5ec22102396), [`b84d5d4cab5f0b2201cda15d30196df29af50c36`](https://github.com/wso2/identity-apps/commit/b84d5d4cab5f0b2201cda15d30196df29af50c36)]:
  - @wso2is/admin.server-configurations.v1@2.35.96
  - @wso2is/admin.organizations.v1@2.27.8
  - @wso2is/i18n@2.30.48
  - @wso2is/admin.roles.v2@2.27.244
  - @wso2is/core@2.12.3
  - @wso2is/admin.branding.v1@2.32.30
  - @wso2is/admin.core.v1@2.49.82
  - @wso2is/admin.users.v1@2.36.49

## 2.37.17

### Patch Changes

- [#9303](https://github.com/wso2/identity-apps/pull/9303) [`a9c5cf7f548bfc65b62b6c524d91f81cbf0f9857`](https://github.com/wso2/identity-apps/commit/a9c5cf7f548bfc65b62b6c524d91f81cbf0f9857) Thanks [@ashanthamara](https://github.com/ashanthamara)! - Integrate Script update REST API to login flow section

- Updated dependencies [[`e88528f09538a6eddcb630e34595becd5c4b546e`](https://github.com/wso2/identity-apps/commit/e88528f09538a6eddcb630e34595becd5c4b546e), [`a9c5cf7f548bfc65b62b6c524d91f81cbf0f9857`](https://github.com/wso2/identity-apps/commit/a9c5cf7f548bfc65b62b6c524d91f81cbf0f9857), [`a80c98397d5ad8dccce306eba62f7f91ccbf0aa9`](https://github.com/wso2/identity-apps/commit/a80c98397d5ad8dccce306eba62f7f91ccbf0aa9)]:
  - @wso2is/admin.core.v1@2.49.78
  - @wso2is/i18n@2.30.47
  - @wso2is/admin.login-flow-builder.v1@2.26.7
  - @wso2is/admin.users.v1@2.36.45
  - @wso2is/admin.branding.v1@2.32.26
  - @wso2is/admin.server-configurations.v1@2.35.92
  - @wso2is/admin.roles.v2@2.27.240

## 2.37.16

### Patch Changes

- [#9296](https://github.com/wso2/identity-apps/pull/9296) [`a9aefac582adc58d2b49d19989ef74bb25275330`](https://github.com/wso2/identity-apps/commit/a9aefac582adc58d2b49d19989ef74bb25275330) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Improve RBAC in applications' API authorize UI

- Updated dependencies [[`a9aefac582adc58d2b49d19989ef74bb25275330`](https://github.com/wso2/identity-apps/commit/a9aefac582adc58d2b49d19989ef74bb25275330)]:
  - @wso2is/i18n@2.30.46
  - @wso2is/admin.core.v1@2.49.77
  - @wso2is/admin.branding.v1@2.32.25
  - @wso2is/admin.server-configurations.v1@2.35.91
  - @wso2is/admin.users.v1@2.36.44
  - @wso2is/admin.roles.v2@2.27.239

## 2.37.15

### Patch Changes

- [#9279](https://github.com/wso2/identity-apps/pull/9279) [`4c0e8530931a622f1ba0650d1b8728d63b0fba13`](https://github.com/wso2/identity-apps/commit/4c0e8530931a622f1ba0650d1b8728d63b0fba13) Thanks [@mmafrar](https://github.com/mmafrar)! - fix: Remove index files in `@wso2is/admin.roles.v2` package

- Updated dependencies [[`4c0e8530931a622f1ba0650d1b8728d63b0fba13`](https://github.com/wso2/identity-apps/commit/4c0e8530931a622f1ba0650d1b8728d63b0fba13)]:
  - @wso2is/admin.console-settings.v1@2.25.228
  - @wso2is/admin.connections.v1@2.34.5
  - @wso2is/admin.roles.v2@2.27.237
  - @wso2is/admin.users.v1@2.36.42
  - @wso2is/admin.core.v1@2.49.75
  - @wso2is/admin.branding.v1@2.32.23
  - @wso2is/admin.server-configurations.v1@2.35.89

## 2.37.14

### Patch Changes

- [#9276](https://github.com/wso2/identity-apps/pull/9276) [`ecdc2fbe1fa42000e48a20de01ce91010aa332e8`](https://github.com/wso2/identity-apps/commit/ecdc2fbe1fa42000e48a20de01ce91010aa332e8) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Fix scope issue in DCR feature

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.74
  - @wso2is/admin.roles.v2@2.27.236
  - @wso2is/admin.branding.v1@2.32.22
  - @wso2is/admin.server-configurations.v1@2.35.88
  - @wso2is/admin.users.v1@2.36.41

## 2.37.13

### Patch Changes

- [#9257](https://github.com/wso2/identity-apps/pull/9257) [`4f5029fcbe593a34a3af5f5bc29320b458156c2e`](https://github.com/wso2/identity-apps/commit/4f5029fcbe593a34a3af5f5bc29320b458156c2e) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Update wording in application role sharing UI

- Updated dependencies [[`4f5029fcbe593a34a3af5f5bc29320b458156c2e`](https://github.com/wso2/identity-apps/commit/4f5029fcbe593a34a3af5f5bc29320b458156c2e)]:
  - @wso2is/i18n@2.30.42
  - @wso2is/admin.core.v1@2.49.72
  - @wso2is/admin.roles.v2@2.27.234
  - @wso2is/admin.branding.v1@2.32.20
  - @wso2is/admin.server-configurations.v1@2.35.86
  - @wso2is/admin.users.v1@2.36.39

## 2.37.12

### Patch Changes

- [#9231](https://github.com/wso2/identity-apps/pull/9231) [`f110cc79c9d9c558c165d2e81ded9b5eba33f8e8`](https://github.com/wso2/identity-apps/commit/f110cc79c9d9c558c165d2e81ded9b5eba33f8e8) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Fix authorized redirect URL display issue for mobile deep links

- Updated dependencies [[`228c95fc49c0af6c336fac509a7e061a14a92145`](https://github.com/wso2/identity-apps/commit/228c95fc49c0af6c336fac509a7e061a14a92145), [`c7ecb39111237521f9fff348cc23d84abb386ccc`](https://github.com/wso2/identity-apps/commit/c7ecb39111237521f9fff348cc23d84abb386ccc)]:
  - @wso2is/admin.claims.v1@2.29.11
  - @wso2is/i18n@2.30.36
  - @wso2is/admin.core.v1@2.49.66
  - @wso2is/admin.roles.v2@2.27.228
  - @wso2is/admin.branding.v1@2.32.14
  - @wso2is/admin.server-configurations.v1@2.35.80
  - @wso2is/admin.users.v1@2.36.33

## 2.37.11

### Patch Changes

- [#9190](https://github.com/wso2/identity-apps/pull/9190) [`a463f4fd520121c6478f02165b934136814f8a81`](https://github.com/wso2/identity-apps/commit/a463f4fd520121c6478f02165b934136814f8a81) Thanks [@ShanChathusanda93](https://github.com/ShanChathusanda93)! - update app settings title label

- Updated dependencies [[`85fc5f12641df71616272bb65c9a016cca82158b`](https://github.com/wso2/identity-apps/commit/85fc5f12641df71616272bb65c9a016cca82158b)]:
  - @wso2is/admin.server-configurations.v1@2.35.72
  - @wso2is/admin.core.v1@2.49.58
  - @wso2is/admin.roles.v2@2.27.220

## 2.37.10

### Patch Changes

- [#9137](https://github.com/wso2/identity-apps/pull/9137) [`61c7476562235ee90afe7308821330d472dbd817`](https://github.com/wso2/identity-apps/commit/61c7476562235ee90afe7308821330d472dbd817) Thanks [@SujanSanjula96](https://github.com/SujanSanjula96)! - Add support for shared app adaptive authentication based on a config

- Updated dependencies [[`61c7476562235ee90afe7308821330d472dbd817`](https://github.com/wso2/identity-apps/commit/61c7476562235ee90afe7308821330d472dbd817)]:
  - @wso2is/admin.login-flow-builder.v1@2.26.5
  - @wso2is/admin.core.v1@2.49.54
  - @wso2is/admin.roles.v2@2.27.217
  - @wso2is/admin.server-configurations.v1@2.35.68

## 2.37.9

### Patch Changes

- [#9143](https://github.com/wso2/identity-apps/pull/9143) [`bf0c30427b553fe92322dceece85df02f01cb520`](https://github.com/wso2/identity-apps/commit/bf0c30427b553fe92322dceece85df02f01cb520) Thanks [@shashimalcse](https://github.com/shashimalcse)! - Add preview label ws-fed protocol template

- Updated dependencies [[`bf0c30427b553fe92322dceece85df02f01cb520`](https://github.com/wso2/identity-apps/commit/bf0c30427b553fe92322dceece85df02f01cb520)]:
  - @wso2is/react-components@2.9.23
  - @wso2is/admin.core.v1@2.49.51
  - @wso2is/admin.roles.v2@2.27.214
  - @wso2is/admin.server-configurations.v1@2.35.65

## 2.37.8

### Patch Changes

- [#9129](https://github.com/wso2/identity-apps/pull/9129) [`5b22807599c1f6876d41e9f2e985d52993911f90`](https://github.com/wso2/identity-apps/commit/5b22807599c1f6876d41e9f2e985d52993911f90) Thanks [@shashimalcse](https://github.com/shashimalcse)! - Add isWSFedProtocolTemplateEnabled config and change allowedProtocolType to getAllowedProtocolType

- Updated dependencies [[`5b22807599c1f6876d41e9f2e985d52993911f90`](https://github.com/wso2/identity-apps/commit/5b22807599c1f6876d41e9f2e985d52993911f90)]:
  - @wso2is/admin.core.v1@2.49.48
  - @wso2is/admin.extensions.v1@2.40.5
  - @wso2is/admin.roles.v2@2.27.211
  - @wso2is/admin.server-configurations.v1@2.35.62

## 2.37.7

### Patch Changes

- [#9058](https://github.com/wso2/identity-apps/pull/9058) [`f44b9a13a8d53b9dfeb01046b320e9e327ab2b51`](https://github.com/wso2/identity-apps/commit/f44b9a13a8d53b9dfeb01046b320e9e327ab2b51) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Remove special character validation from application description

- Updated dependencies [[`518532e0263494dda9ca5c7bc76876e459e5d9d0`](https://github.com/wso2/identity-apps/commit/518532e0263494dda9ca5c7bc76876e459e5d9d0), [`f44b9a13a8d53b9dfeb01046b320e9e327ab2b51`](https://github.com/wso2/identity-apps/commit/f44b9a13a8d53b9dfeb01046b320e9e327ab2b51)]:
  - @wso2is/admin.claims.v1@2.29.6
  - @wso2is/admin.users.v1@2.36.17
  - @wso2is/admin.core.v1@2.49.42
  - @wso2is/admin.roles.v2@2.27.208
  - @wso2is/admin.server-configurations.v1@2.35.55

## 2.37.6

### Patch Changes

- [#9041](https://github.com/wso2/identity-apps/pull/9041) [`b39c23eb0446afefdbea872ee3b0cf6d5370671f`](https://github.com/wso2/identity-apps/commit/b39c23eb0446afefdbea872ee3b0cf6d5370671f) Thanks [@savindi7](https://github.com/savindi7)! - Display regex values added via API in app and profile fixes.

- Updated dependencies [[`5beb8d0682573cdd09dd83a16b213a34b47831f1`](https://github.com/wso2/identity-apps/commit/5beb8d0682573cdd09dd83a16b213a34b47831f1), [`b39c23eb0446afefdbea872ee3b0cf6d5370671f`](https://github.com/wso2/identity-apps/commit/b39c23eb0446afefdbea872ee3b0cf6d5370671f)]:
  - @wso2is/admin.claims.v1@2.29.4
  - @wso2is/i18n@2.30.21
  - @wso2is/admin.extensions.v1@2.40.3
  - @wso2is/react-components@2.9.22
  - @wso2is/admin.users.v1@2.36.14
  - @wso2is/admin.core.v1@2.49.39
  - @wso2is/admin.roles.v2@2.27.205
  - @wso2is/admin.server-configurations.v1@2.35.52

## 2.37.5

### Patch Changes

- [#9020](https://github.com/wso2/identity-apps/pull/9020) [`022fc3d4dcfa52537df082053bf3cbb2e8751214`](https://github.com/wso2/identity-apps/commit/022fc3d4dcfa52537df082053bf3cbb2e8751214) Thanks [@NipuniBhagya](https://github.com/NipuniBhagya)! - Fix premium label issue in conditional auth panel

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.37
  - @wso2is/admin.roles.v2@2.27.203
  - @wso2is/admin.server-configurations.v1@2.35.50

## 2.37.4

### Patch Changes

- [#8939](https://github.com/wso2/identity-apps/pull/8939) [`366768aee864e870ecc5ffd2d2b44e9e49f5fbbd`](https://github.com/wso2/identity-apps/commit/366768aee864e870ecc5ffd2d2b44e9e49f5fbbd) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Update role sharing UI in the application creation wizard

* [#8933](https://github.com/wso2/identity-apps/pull/8933) [`7d939e310257bad84dcb25bdb1b1f8605981ac25`](https://github.com/wso2/identity-apps/commit/7d939e310257bad84dcb25bdb1b1f8605981ac25) Thanks [@JeethJJ](https://github.com/JeethJJ)! - Hide outdated applications banner for shared apps.

* Updated dependencies [[`366768aee864e870ecc5ffd2d2b44e9e49f5fbbd`](https://github.com/wso2/identity-apps/commit/366768aee864e870ecc5ffd2d2b44e9e49f5fbbd), [`c9d4cf136ad0b0e1ec7e8ecf9519a5deb9216d55`](https://github.com/wso2/identity-apps/commit/c9d4cf136ad0b0e1ec7e8ecf9519a5deb9216d55), [`2b5ed1cf2b4d4eaccb08bb082d4408a30233b642`](https://github.com/wso2/identity-apps/commit/2b5ed1cf2b4d4eaccb08bb082d4408a30233b642)]:
  - @wso2is/common.ui.shared-access.v1@0.1.3
  - @wso2is/admin.server-configurations.v1@2.35.45
  - @wso2is/i18n@2.30.16
  - @wso2is/admin.roles.v2@2.27.199
  - @wso2is/admin.console-settings.v1@2.25.223
  - @wso2is/admin.core.v1@2.49.32

## 2.37.3

### Patch Changes

- [#8863](https://github.com/wso2/identity-apps/pull/8863) [`13a47749f0f9eb970803c9e8ac40870a8fe1415a`](https://github.com/wso2/identity-apps/commit/13a47749f0f9eb970803c9e8ac40870a8fe1415a) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Fix UX issues in the role sharing UI

- Updated dependencies [[`13a47749f0f9eb970803c9e8ac40870a8fe1415a`](https://github.com/wso2/identity-apps/commit/13a47749f0f9eb970803c9e8ac40870a8fe1415a), [`5d3b1a8fcebb3c61a4050be5ed55b8975e11d902`](https://github.com/wso2/identity-apps/commit/5d3b1a8fcebb3c61a4050be5ed55b8975e11d902)]:
  - @wso2is/common.ui.shared-access.v1@0.1.2
  - @wso2is/i18n@2.30.8
  - @wso2is/admin.console-settings.v1@2.25.222
  - @wso2is/admin.core.v1@2.49.24
  - @wso2is/admin.roles.v2@2.27.195
  - @wso2is/admin.server-configurations.v1@2.35.37

## 2.37.2

### Patch Changes

- [#8790](https://github.com/wso2/identity-apps/pull/8790) [`8e1533f3f3256f7c2f6a357f81a234bd822d9cc5`](https://github.com/wso2/identity-apps/commit/8e1533f3f3256f7c2f6a357f81a234bd822d9cc5) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Change share all operation from checkbox to button

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.18
  - @wso2is/admin.roles.v2@2.27.191
  - @wso2is/admin.server-configurations.v1@2.35.31

## 2.37.1

### Patch Changes

- [#8753](https://github.com/wso2/identity-apps/pull/8753) [`205047328ca8cd5191f32229f8744fd34f9cc105`](https://github.com/wso2/identity-apps/commit/205047328ca8cd5191f32229f8744fd34f9cc105) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Refactor role sharing component use a common component

- Updated dependencies [[`205047328ca8cd5191f32229f8744fd34f9cc105`](https://github.com/wso2/identity-apps/commit/205047328ca8cd5191f32229f8744fd34f9cc105)]:
  - @wso2is/common.ui.shared-access.v1@0.1.1
  - @wso2is/admin.console-settings.v1@2.25.220
  - @wso2is/i18n@2.30.2
  - @wso2is/admin.core.v1@2.49.13
  - @wso2is/admin.roles.v2@2.27.188
  - @wso2is/admin.server-configurations.v1@2.35.26

## 2.37.0

### Minor Changes

- [#8696](https://github.com/wso2/identity-apps/pull/8696) [`ab46bb12e16988d1910e0659a4d22cb4337f6a5b`](https://github.com/wso2/identity-apps/commit/ab46bb12e16988d1910e0659a4d22cb4337f6a5b) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Support for account linking based on a matching a user attribute

### Patch Changes

- Updated dependencies [[`ab46bb12e16988d1910e0659a4d22cb4337f6a5b`](https://github.com/wso2/identity-apps/commit/ab46bb12e16988d1910e0659a4d22cb4337f6a5b)]:
  - @wso2is/admin.connections.v1@2.34.0
  - @wso2is/admin.extensions.v1@2.40.2
  - @wso2is/forms@2.3.24
  - @wso2is/i18n@2.28.5
  - @wso2is/admin.core.v1@2.49.6
  - @wso2is/admin.roles.v2@2.27.183

## 2.36.15

### Patch Changes

- [#8711](https://github.com/wso2/identity-apps/pull/8711) [`0becd0f454afeb3c62af477d1083a1934b217d04`](https://github.com/wso2/identity-apps/commit/0becd0f454afeb3c62af477d1083a1934b217d04) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Improve UX in application role sharing feature

- Updated dependencies [[`0becd0f454afeb3c62af477d1083a1934b217d04`](https://github.com/wso2/identity-apps/commit/0becd0f454afeb3c62af477d1083a1934b217d04), [`d158ca25eca58255f7c834191ddddd9051fb509a`](https://github.com/wso2/identity-apps/commit/d158ca25eca58255f7c834191ddddd9051fb509a)]:
  - @wso2is/admin.console-settings.v1@2.25.219
  - @wso2is/admin.organizations.v1@2.27.2
  - @wso2is/i18n@2.28.4
  - @wso2is/admin.users.v1@2.34.8
  - @wso2is/admin.core.v1@2.49.5
  - @wso2is/admin.roles.v2@2.27.182

## 2.36.14

### Patch Changes

- [#8666](https://github.com/wso2/identity-apps/pull/8666) [`77d11a6c896349c744d48a0ec354c8009fe91264`](https://github.com/wso2/identity-apps/commit/77d11a6c896349c744d48a0ec354c8009fe91264) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Add null check in application role sharing UI

- Updated dependencies [[`77d11a6c896349c744d48a0ec354c8009fe91264`](https://github.com/wso2/identity-apps/commit/77d11a6c896349c744d48a0ec354c8009fe91264), [`f53aa7eec0893f28795ccb6afb92082be934a44c`](https://github.com/wso2/identity-apps/commit/f53aa7eec0893f28795ccb6afb92082be934a44c)]:
  - @wso2is/admin.console-settings.v1@2.25.218
  - @wso2is/admin.core.v1@2.46.42
  - @wso2is/core@2.10.2
  - @wso2is/admin.server-configurations.v1@2.35.16
  - @wso2is/admin.roles.v2@2.27.176

## 2.36.13

### Patch Changes

- [#8655](https://github.com/wso2/identity-apps/pull/8655) [`5a06f4b77163bb4abcbeeb86a5ac1b1279d1acbb`](https://github.com/wso2/identity-apps/commit/5a06f4b77163bb4abcbeeb86a5ac1b1279d1acbb) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - [Temp] Comment out unscoped selective role sharing styles

- Updated dependencies [[`5a06f4b77163bb4abcbeeb86a5ac1b1279d1acbb`](https://github.com/wso2/identity-apps/commit/5a06f4b77163bb4abcbeeb86a5ac1b1279d1acbb)]:
  - @wso2is/admin.console-settings.v1@2.25.216
  - @wso2is/admin.core.v1@2.46.39
  - @wso2is/admin.roles.v2@2.27.174

## 2.36.12

### Patch Changes

- [#8642](https://github.com/wso2/identity-apps/pull/8642) [`347cdeeb523ee6112d66328c87416b5db7a09d37`](https://github.com/wso2/identity-apps/commit/347cdeeb523ee6112d66328c87416b5db7a09d37) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Minor agent ux fixes

- Updated dependencies [[`8e6d88e654e91569695162a888adfac2d12ef576`](https://github.com/wso2/identity-apps/commit/8e6d88e654e91569695162a888adfac2d12ef576), [`347cdeeb523ee6112d66328c87416b5db7a09d37`](https://github.com/wso2/identity-apps/commit/347cdeeb523ee6112d66328c87416b5db7a09d37)]:
  - @wso2is/admin.core.v1@2.46.36
  - @wso2is/admin.claims.v1@2.28.10
  - @wso2is/admin.roles.v2@2.27.173

## 2.36.11

### Patch Changes

- [#8613](https://github.com/wso2/identity-apps/pull/8613) [`7939c7ae0f8f16e52b8088739f8b5d60d22f6214`](https://github.com/wso2/identity-apps/commit/7939c7ae0f8f16e52b8088739f8b5d60d22f6214) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - UX improvements for role sharing feature

- Updated dependencies [[`2e0c31a4c3f39f409ed3aa4b630007b81dea5bea`](https://github.com/wso2/identity-apps/commit/2e0c31a4c3f39f409ed3aa4b630007b81dea5bea), [`7939c7ae0f8f16e52b8088739f8b5d60d22f6214`](https://github.com/wso2/identity-apps/commit/7939c7ae0f8f16e52b8088739f8b5d60d22f6214)]:
  - @wso2is/i18n@2.25.4
  - @wso2is/admin.console-settings.v1@2.25.215
  - @wso2is/admin.core.v1@2.46.33
  - @wso2is/admin.server-configurations.v1@2.35.11
  - @wso2is/admin.roles.v2@2.27.172

## 2.36.10

### Patch Changes

- [#8363](https://github.com/wso2/identity-apps/pull/8363) [`9d8a7df0c0602b2a58f37522a73d8428f35fdd17`](https://github.com/wso2/identity-apps/commit/9d8a7df0c0602b2a58f37522a73d8428f35fdd17) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Implement role sharing feature for console application

- Updated dependencies [[`80a30c172e3931592b7fc6f4ac4900b25d754816`](https://github.com/wso2/identity-apps/commit/80a30c172e3931592b7fc6f4ac4900b25d754816), [`9d8a7df0c0602b2a58f37522a73d8428f35fdd17`](https://github.com/wso2/identity-apps/commit/9d8a7df0c0602b2a58f37522a73d8428f35fdd17)]:
  - @wso2is/admin.server-configurations.v1@2.35.10
  - @wso2is/admin.wsfed-configuration.v1@2.25.205
  - @wso2is/admin.identity-providers.v1@2.26.207
  - @wso2is/admin.connections.v1@2.33.99
  - @wso2is/i18n@2.25.3
  - @wso2is/admin.console-settings.v1@2.25.214
  - @wso2is/admin.organizations.v1@2.26.211
  - @wso2is/admin.roles.v2@2.27.169
  - @wso2is/core@2.10.1
  - @wso2is/admin.core.v1@2.46.30

## 2.36.9

### Patch Changes

- [#8602](https://github.com/wso2/identity-apps/pull/8602) [`b5be771da2053ee824732c3a3ee3340f15ac09f9`](https://github.com/wso2/identity-apps/commit/b5be771da2053ee824732c3a3ee3340f15ac09f9) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Update agent compliant app text

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.46.29
  - @wso2is/admin.roles.v2@2.27.168

## 2.36.8

### Patch Changes

- [#8597](https://github.com/wso2/identity-apps/pull/8597) [`a858a85e2fcd93f70936ffd1da005d3d06c5f0b1`](https://github.com/wso2/identity-apps/commit/a858a85e2fcd93f70936ffd1da005d3d06c5f0b1) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - UI fixes and improvements to address agent feature demo suggestions

- Updated dependencies [[`a858a85e2fcd93f70936ffd1da005d3d06c5f0b1`](https://github.com/wso2/identity-apps/commit/a858a85e2fcd93f70936ffd1da005d3d06c5f0b1)]:
  - @wso2is/admin.console-settings.v1@2.25.213
  - @wso2is/admin.claims.v1@2.28.9
  - @wso2is/i18n@2.25.2
  - @wso2is/admin.core.v1@2.46.28
  - @wso2is/admin.roles.v2@2.27.167

## 2.36.7

### Patch Changes

- [#8511](https://github.com/wso2/identity-apps/pull/8511) [`90acfab75f677280eb39db0fc26d4e8e63024985`](https://github.com/wso2/identity-apps/commit/90acfab75f677280eb39db0fc26d4e8e63024985) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - UI improvements to the agents feature

- Updated dependencies [[`90acfab75f677280eb39db0fc26d4e8e63024985`](https://github.com/wso2/identity-apps/commit/90acfab75f677280eb39db0fc26d4e8e63024985)]:
  - @wso2is/admin.api-resources.v2@2.26.2
  - @wso2is/admin.extensions.v1@2.39.7
  - @wso2is/admin.userstores.v1@2.27.36
  - @wso2is/admin.claims.v1@2.28.6
  - @wso2is/admin.roles.v2@2.27.160
  - @wso2is/admin.core.v1@2.46.7
  - @wso2is/i18n@2.24.14
  - @wso2is/admin.feature-gate.v1@1.7.6

## 2.36.6

### Patch Changes

- [#8466](https://github.com/wso2/identity-apps/pull/8466) [`31252dcffe38616bb43dd605174e200f130242e0`](https://github.com/wso2/identity-apps/commit/31252dcffe38616bb43dd605174e200f130242e0) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Fix broken i18n in api authorization section in application edit view

- Updated dependencies [[`8813a54e1329989eec28a10b21678bfdb0e6d11d`](https://github.com/wso2/identity-apps/commit/8813a54e1329989eec28a10b21678bfdb0e6d11d)]:
  - @wso2is/admin.organizations.v1@2.26.207

## 2.36.5

### Patch Changes

- [#8434](https://github.com/wso2/identity-apps/pull/8434) [`2a00fc63bb8c5df7a52877b4d5f532d54cbae659`](https://github.com/wso2/identity-apps/commit/2a00fc63bb8c5df7a52877b4d5f532d54cbae659) Thanks [@AfraHussaindeen](https://github.com/AfraHussaindeen)! - Remove info in protocol tab for react and nextjst templates

## 2.36.4

### Patch Changes

- [#8412](https://github.com/wso2/identity-apps/pull/8412) [`5c238289ef5f6734d2f88efe9f7a6b88357b6a6b`](https://github.com/wso2/identity-apps/commit/5c238289ef5f6734d2f88efe9f7a6b88357b6a6b) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Improvements for the flows feature

## 2.36.3

### Patch Changes

- [#8391](https://github.com/wso2/identity-apps/pull/8391) [`95a551badcc4414cea3f42eb8fd2de9fdb29dc26`](https://github.com/wso2/identity-apps/commit/95a551badcc4414cea3f42eb8fd2de9fdb29dc26) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - add self registration info banner for application login flow tab

- Updated dependencies [[`b15fb736d9f98de2f79ff10907da3f17e077b1c9`](https://github.com/wso2/identity-apps/commit/b15fb736d9f98de2f79ff10907da3f17e077b1c9), [`95a551badcc4414cea3f42eb8fd2de9fdb29dc26`](https://github.com/wso2/identity-apps/commit/95a551badcc4414cea3f42eb8fd2de9fdb29dc26)]:
  - @wso2is/admin.connections.v1@2.33.98
  - @wso2is/admin.server-configurations.v1@2.35.3
  - @wso2is/i18n@2.24.4

## 2.36.2

### Patch Changes

- [#8383](https://github.com/wso2/identity-apps/pull/8383) [`d324ef56d7f9db7fff78ed46d23d7bcaae69e216`](https://github.com/wso2/identity-apps/commit/d324ef56d7f9db7fff78ed46d23d7bcaae69e216) Thanks [@AfraHussaindeen](https://github.com/AfraHussaindeen)! - Add first-class template support for both React and Next.js

- Updated dependencies [[`d324ef56d7f9db7fff78ed46d23d7bcaae69e216`](https://github.com/wso2/identity-apps/commit/d324ef56d7f9db7fff78ed46d23d7bcaae69e216), [`90d6c0be05e8b957cc1fa0c239ec3fb9b5a3fa72`](https://github.com/wso2/identity-apps/commit/90d6c0be05e8b957cc1fa0c239ec3fb9b5a3fa72), [`2981081634e150d84bb16833410fd99001f35162`](https://github.com/wso2/identity-apps/commit/2981081634e150d84bb16833410fd99001f35162)]:
  - @wso2is/admin.application-templates.v1@1.5.4
  - @wso2is/admin.template-core.v1@1.5.158
  - @wso2is/admin.extensions.v1@2.39.4
  - @wso2is/i18n@2.24.3
  - @wso2is/admin.feature-gate.v1@1.7.2
  - @wso2is/admin.core.v1@2.46.3

## 2.36.1

### Patch Changes

- [#8361](https://github.com/wso2/identity-apps/pull/8361) [`a9880345857174580b19327b59ad2a194c0b59e2`](https://github.com/wso2/identity-apps/commit/a9880345857174580b19327b59ad2a194c0b59e2) Thanks [@ashanthamara](https://github.com/ashanthamara)! - Support infinite scrolling in organization list in application share

- Updated dependencies [[`a9880345857174580b19327b59ad2a194c0b59e2`](https://github.com/wso2/identity-apps/commit/a9880345857174580b19327b59ad2a194c0b59e2)]:
  - @wso2is/admin.organizations.v1@2.26.206
  - @wso2is/react-components@2.9.18

## 2.36.0

### Minor Changes

- [#8146](https://github.com/wso2/identity-apps/pull/8146) [`1f6bfbf48ade538c207b704f037f6273259215f4`](https://github.com/wso2/identity-apps/commit/1f6bfbf48ade538c207b704f037f6273259215f4) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Add new UI to configure MCP servers

### Patch Changes

- Updated dependencies [[`1f6bfbf48ade538c207b704f037f6273259215f4`](https://github.com/wso2/identity-apps/commit/1f6bfbf48ade538c207b704f037f6273259215f4)]:
  - @wso2is/admin.api-resources.v2@2.26.0
  - @wso2is/admin.feature-gate.v1@1.7.0
  - @wso2is/admin.extensions.v1@2.39.0
  - @wso2is/admin.core.v1@2.46.0
  - @wso2is/i18n@2.24.0

## 2.35.7

### Patch Changes

- [#8302](https://github.com/wso2/identity-apps/pull/8302) [`1ec791a7e3b40addf37631d6f4a58d7aded62569`](https://github.com/wso2/identity-apps/commit/1ec791a7e3b40addf37631d6f4a58d7aded62569) Thanks [@Yasasr1](https://github.com/Yasasr1)! - Add support for showing public client checkbox based on the publicClientAllowed configuration on selected grant types.

- Updated dependencies [[`5f2b24b179f498fd0a6f1845d9a0a7a78da911c6`](https://github.com/wso2/identity-apps/commit/5f2b24b179f498fd0a6f1845d9a0a7a78da911c6)]:
  - @wso2is/admin.users.v1@2.32.9

## 2.35.6

### Patch Changes

- [#8248](https://github.com/wso2/identity-apps/pull/8248) [`1be0e54700689e7bbc7d6c023cb7399a98f397e7`](https://github.com/wso2/identity-apps/commit/1be0e54700689e7bbc7d6c023cb7399a98f397e7) Thanks [@adibmbrk](https://github.com/adibmbrk)! - Enable validate token bindings when DPoP is selected

## 2.35.5

### Patch Changes

- [#8242](https://github.com/wso2/identity-apps/pull/8242) [`33ef4cb990d5df8d35fec85b33f43333118f5c6c`](https://github.com/wso2/identity-apps/commit/33ef4cb990d5df8d35fec85b33f43333118f5c6c) Thanks [@roshanemoraes](https://github.com/roshanemoraes)! - Fix error alert when navigating to the Shared Access tab in Application Share

- Updated dependencies [[`33ef4cb990d5df8d35fec85b33f43333118f5c6c`](https://github.com/wso2/identity-apps/commit/33ef4cb990d5df8d35fec85b33f43333118f5c6c)]:
  - @wso2is/admin.core.v1@2.45.3
  - @wso2is/i18n@2.23.4

## 2.35.4

### Patch Changes

- [#8238](https://github.com/wso2/identity-apps/pull/8238) [`c051cd60349a962f1d9a4e988611a5b9cc63872f`](https://github.com/wso2/identity-apps/commit/c051cd60349a962f1d9a4e988611a5b9cc63872f) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Bump oxygen-ui version to 2.4.2

- Updated dependencies [[`89e33fb2f5ebc6ae39c965d616aa7d7841a6ad1f`](https://github.com/wso2/identity-apps/commit/89e33fb2f5ebc6ae39c965d616aa7d7841a6ad1f), [`c051cd60349a962f1d9a4e988611a5b9cc63872f`](https://github.com/wso2/identity-apps/commit/c051cd60349a962f1d9a4e988611a5b9cc63872f)]:
  - @wso2is/admin.core.v1@2.45.2
  - @wso2is/admin.server-configurations.v1@2.35.1
  - @wso2is/admin.wsfed-configuration.v1@2.25.204
  - @wso2is/admin.identity-providers.v1@2.26.206
  - @wso2is/admin.login-flow-builder.v1@2.26.2
  - @wso2is/admin.console-settings.v1@2.25.210
  - @wso2is/admin.api-resources.v2@2.25.204
  - @wso2is/admin.authorization.v1@2.25.89
  - @wso2is/admin.impersonation.v1@1.6.204
  - @wso2is/admin.login-flow.ai.v1@2.27.101
  - @wso2is/admin.organizations.v1@2.26.205
  - @wso2is/admin.feature-gate.v1@1.6.2
  - @wso2is/admin.connections.v1@2.33.96
  - @wso2is/admin.oidc-scopes.v1@2.25.204
  - @wso2is/admin.extensions.v1@2.38.2
  - @wso2is/admin.userstores.v1@2.27.33
  - @wso2is/admin.branding.v1@2.30.1
  - @wso2is/admin.secrets.v1@2.25.204
  - @wso2is/admin.claims.v1@2.27.123
  - @wso2is/react-components@2.9.16
  - @wso2is/admin.roles.v2@2.27.154
  - @wso2is/admin.users.v1@2.32.5
  - @wso2is/form@2.7.1

## 2.35.3

### Patch Changes

- [#8219](https://github.com/wso2/identity-apps/pull/8219) [`5005769b794079ce114c016955d63a807f85d165`](https://github.com/wso2/identity-apps/commit/5005769b794079ce114c016955d63a807f85d165) Thanks [@roshanemoraes](https://github.com/roshanemoraes)! - Update missing display of success alert.

## 2.35.2

### Patch Changes

- [#8217](https://github.com/wso2/identity-apps/pull/8217) [`c25227533412e019643c4bdd27f8abe3ab9c0ea4`](https://github.com/wso2/identity-apps/commit/c25227533412e019643c4bdd27f8abe3ab9c0ea4) Thanks [@roshanemoraes](https://github.com/roshanemoraes)! - Disabling Async operation status feature banner

- Updated dependencies [[`a4d837f3c5f9eab3e85d6b8d9c665285dad7a0ac`](https://github.com/wso2/identity-apps/commit/a4d837f3c5f9eab3e85d6b8d9c665285dad7a0ac)]:
  - @wso2is/react-components@2.9.15
  - @wso2is/admin.users.v1@2.32.4

## 2.35.1

### Patch Changes

- [#8212](https://github.com/wso2/identity-apps/pull/8212) [`faf9fbe02e3ddd242685e1e9c600277baebd9be7`](https://github.com/wso2/identity-apps/commit/faf9fbe02e3ddd242685e1e9c600277baebd9be7) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Fix JWT access token type being not applied for mcp client apps

## 2.35.0

### Minor Changes

- [#8138](https://github.com/wso2/identity-apps/pull/8138) [`2a689708a425b21ca765f319f8a86c6c5b38e727`](https://github.com/wso2/identity-apps/commit/2a689708a425b21ca765f319f8a86c6c5b38e727) Thanks [@roshanemoraes](https://github.com/roshanemoraes)! - Detailed Status Tracking for Application Sharing

### Patch Changes

- Updated dependencies [[`2a689708a425b21ca765f319f8a86c6c5b38e727`](https://github.com/wso2/identity-apps/commit/2a689708a425b21ca765f319f8a86c6c5b38e727)]:
  - @wso2is/admin.core.v1@2.45.0
  - @wso2is/core@2.8.1
  - @wso2is/i18n@2.23.3

## 2.34.11

### Patch Changes

- [#8182](https://github.com/wso2/identity-apps/pull/8182) [`e9855f0cb78df5d2609ed21bcc20aee8f535104e`](https://github.com/wso2/identity-apps/commit/e9855f0cb78df5d2609ed21bcc20aee8f535104e) Thanks [@adibmbrk](https://github.com/adibmbrk)! - Remove validate token bindings when DPoP enabled and fix minor inconsistencies in the ui

- Updated dependencies [[`e9855f0cb78df5d2609ed21bcc20aee8f535104e`](https://github.com/wso2/identity-apps/commit/e9855f0cb78df5d2609ed21bcc20aee8f535104e)]:
  - @wso2is/i18n@2.23.1

## 2.34.10

### Patch Changes

- [#8194](https://github.com/wso2/identity-apps/pull/8194) [`3f3dd0769950b6a3f41df0817b3f17a4342a9e74`](https://github.com/wso2/identity-apps/commit/3f3dd0769950b6a3f41df0817b3f17a4342a9e74) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Clone application template object before assigning custom properties

## 2.34.9

### Patch Changes

- [#8157](https://github.com/wso2/identity-apps/pull/8157) [`6dfa562fcaa06bdd446d4d62f5089e6dc07019a9`](https://github.com/wso2/identity-apps/commit/6dfa562fcaa06bdd446d4d62f5089e6dc07019a9) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Hide client credentials grant type in MCP client app template if the client is not marked as a public client

- Updated dependencies [[`6dfa562fcaa06bdd446d4d62f5089e6dc07019a9`](https://github.com/wso2/identity-apps/commit/6dfa562fcaa06bdd446d4d62f5089e6dc07019a9)]:
  - @wso2is/admin.extensions.v1@2.37.11

## 2.34.8

### Patch Changes

- [#8116](https://github.com/wso2/identity-apps/pull/8116) [`09d8b338d4b54547c052364326779f2575ac365f`](https://github.com/wso2/identity-apps/commit/09d8b338d4b54547c052364326779f2575ac365f) Thanks [@mpmadhavig](https://github.com/mpmadhavig)! - Onboard impersonation feature.

- Updated dependencies [[`09d8b338d4b54547c052364326779f2575ac365f`](https://github.com/wso2/identity-apps/commit/09d8b338d4b54547c052364326779f2575ac365f), [`c2c860870f95ebb57e71f0cbe2383df5102345c1`](https://github.com/wso2/identity-apps/commit/c2c860870f95ebb57e71f0cbe2383df5102345c1)]:
  - @wso2is/react-components@2.9.14
  - @wso2is/admin.roles.v2@2.27.152
  - @wso2is/admin.users.v1@2.31.5
  - @wso2is/core@2.7.8
  - @wso2is/i18n@2.22.19
  - @wso2is/admin.claims.v1@2.27.122

## 2.34.7

### Patch Changes

- [#8142](https://github.com/wso2/identity-apps/pull/8142) [`3e3aefe0906bb9d221e608f716a80aba403120e8`](https://github.com/wso2/identity-apps/commit/3e3aefe0906bb9d221e608f716a80aba403120e8) Thanks [@amanda-ariyaratne](https://github.com/amanda-ariyaratne)! - Fix hidden claims filtering in applications

## 2.34.6

### Patch Changes

- [#8118](https://github.com/wso2/identity-apps/pull/8118) [`c4aee527f3dad357cd7a62293d67ef6e884d927a`](https://github.com/wso2/identity-apps/commit/c4aee527f3dad357cd7a62293d67ef6e884d927a) Thanks [@amanda-ariyaratne](https://github.com/amanda-ariyaratne)! - Fix identity claims display based on config

- Updated dependencies [[`b279be403444037048c9bff8cfdfe881ee97ec15`](https://github.com/wso2/identity-apps/commit/b279be403444037048c9bff8cfdfe881ee97ec15), [`c4aee527f3dad357cd7a62293d67ef6e884d927a`](https://github.com/wso2/identity-apps/commit/c4aee527f3dad357cd7a62293d67ef6e884d927a)]:
  - @wso2is/admin.users.v1@2.31.2
  - @wso2is/admin.claims.v1@2.27.121
  - @wso2is/admin.login-flow.ai.v1@2.27.100
  - @wso2is/core@2.7.6

## 2.34.5

### Patch Changes

- [#8125](https://github.com/wso2/identity-apps/pull/8125) [`992ab1300824c7a009577ba87344248c12406745`](https://github.com/wso2/identity-apps/commit/992ab1300824c7a009577ba87344248c12406745) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Improvements to MCP client application template

- Updated dependencies [[`992ab1300824c7a009577ba87344248c12406745`](https://github.com/wso2/identity-apps/commit/992ab1300824c7a009577ba87344248c12406745)]:
  - @wso2is/admin.application-templates.v1@1.5.3

## 2.34.4

### Patch Changes

- [#7993](https://github.com/wso2/identity-apps/pull/7993) [`2aca657fd60a32bf39a7d608f4d65eace3a99b95`](https://github.com/wso2/identity-apps/commit/2aca657fd60a32bf39a7d608f4d65eace3a99b95) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Improve user assignment UI in roles edit page and improvements to transfer components

- Updated dependencies [[`2aca657fd60a32bf39a7d608f4d65eace3a99b95`](https://github.com/wso2/identity-apps/commit/2aca657fd60a32bf39a7d608f4d65eace3a99b95)]:
  - @wso2is/admin.console-settings.v1@2.25.207
  - @wso2is/react-components@2.9.13
  - @wso2is/admin.roles.v2@2.27.150
  - @wso2is/admin.users.v1@2.30.125
  - @wso2is/i18n@2.22.12

## 2.34.3

### Patch Changes

- [#8028](https://github.com/wso2/identity-apps/pull/8028) [`8769b37130d71944d4de16de08e4057c185ce90e`](https://github.com/wso2/identity-apps/commit/8769b37130d71944d4de16de08e4057c185ce90e) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Fix application edit view breaking in sub organizations

## 2.34.2

### Patch Changes

- [#7997](https://github.com/wso2/identity-apps/pull/7997) [`84e52eb60374cdbe0a7f76adf760e676148db380`](https://github.com/wso2/identity-apps/commit/84e52eb60374cdbe0a7f76adf760e676148db380) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Improvements to MCP client application template

- Updated dependencies [[`84e52eb60374cdbe0a7f76adf760e676148db380`](https://github.com/wso2/identity-apps/commit/84e52eb60374cdbe0a7f76adf760e676148db380)]:
  - @wso2is/admin.application-templates.v1@1.5.1
  - @wso2is/admin.extensions.v1@2.37.4

## 2.34.1

### Patch Changes

- [#8005](https://github.com/wso2/identity-apps/pull/8005) [`43088ae8e3ef6aee49e7ed6f60ee3bd520a11e25`](https://github.com/wso2/identity-apps/commit/43088ae8e3ef6aee49e7ed6f60ee3bd520a11e25) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Add support to show back channel logout URL based on feature config

- Updated dependencies [[`43088ae8e3ef6aee49e7ed6f60ee3bd520a11e25`](https://github.com/wso2/identity-apps/commit/43088ae8e3ef6aee49e7ed6f60ee3bd520a11e25)]:
  - @wso2is/admin.extensions.v1@2.37.3

## 2.34.0

### Minor Changes

- [#7990](https://github.com/wso2/identity-apps/pull/7990) [`5161765cb3777121c140698e69908a25196fbb62`](https://github.com/wso2/identity-apps/commit/5161765cb3777121c140698e69908a25196fbb62) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Introduce MCP client application template

### Patch Changes

- Updated dependencies [[`5161765cb3777121c140698e69908a25196fbb62`](https://github.com/wso2/identity-apps/commit/5161765cb3777121c140698e69908a25196fbb62), [`22c135c791784fc9a235aa21c5593e90aa4ddf29`](https://github.com/wso2/identity-apps/commit/22c135c791784fc9a235aa21c5593e90aa4ddf29)]:
  - @wso2is/admin.application-templates.v1@1.5.0
  - @wso2is/admin.extensions.v1@2.37.2
  - @wso2is/admin.users.v1@2.30.120

## 2.33.0

### Minor Changes

- [#7974](https://github.com/wso2/identity-apps/pull/7974) [`ebffbaea1bc2d199cdf037c0f9208c2d8402debb`](https://github.com/wso2/identity-apps/commit/ebffbaea1bc2d199cdf037c0f9208c2d8402debb) Thanks [@brionmario](https://github.com/brionmario)! - Rename @wso2is/admin.authentication-flow-builder.v1 -> `@wso2is/admin.login-flow-builder.v1`

### Patch Changes

- Updated dependencies [[`ebffbaea1bc2d199cdf037c0f9208c2d8402debb`](https://github.com/wso2/identity-apps/commit/ebffbaea1bc2d199cdf037c0f9208c2d8402debb)]:
  - @wso2is/admin.login-flow-builder.v1@2.26.0

## 2.32.7

### Patch Changes

- [#7820](https://github.com/wso2/identity-apps/pull/7820) [`7f4e4e1315b87cdaefba76b0d345d52b8bd27138`](https://github.com/wso2/identity-apps/commit/7f4e4e1315b87cdaefba76b0d345d52b8bd27138) Thanks [@ShanChathusanda93](https://github.com/ShanChathusanda93)! - enable general details for sub org owned apps

## 2.32.6

### Patch Changes

- [#7792](https://github.com/wso2/identity-apps/pull/7792) [`c78a6b3b4b54342fed9f06fceaef9aab27c53803`](https://github.com/wso2/identity-apps/commit/c78a6b3b4b54342fed9f06fceaef9aab27c53803) Thanks [@savindi7](https://github.com/savindi7)! - Improve "MandateLinkedLocalAccount" config.

- Updated dependencies [[`286b68fae8630f7e4649e6f7a8884585bfb6c2cf`](https://github.com/wso2/identity-apps/commit/286b68fae8630f7e4649e6f7a8884585bfb6c2cf), [`c78a6b3b4b54342fed9f06fceaef9aab27c53803`](https://github.com/wso2/identity-apps/commit/c78a6b3b4b54342fed9f06fceaef9aab27c53803)]:
  - @wso2is/admin.connections.v1@2.33.86
  - @wso2is/admin.extensions.v1@2.36.128
  - @wso2is/admin.authentication-flow-builder.v1@2.24.203
  - @wso2is/admin.core.v1@2.40.6
  - @wso2is/admin.identity-providers.v1@2.26.203
  - @wso2is/admin.organizations.v1@2.26.203
  - @wso2is/admin.roles.v2@2.27.147
  - @wso2is/admin.application-templates.v1@1.4.203
  - @wso2is/admin.console-settings.v1@2.25.203
  - @wso2is/admin.login-flow.ai.v1@2.27.98
  - @wso2is/admin.oidc-scopes.v1@2.25.203
  - @wso2is/admin.branding.v1@2.28.60
  - @wso2is/admin.claims.v1@2.27.113
  - @wso2is/admin.server-configurations.v1@2.32.128
  - @wso2is/admin.users.v1@2.30.113
  - @wso2is/admin.userstores.v1@2.27.29
  - @wso2is/admin.api-resources.v2@2.25.203
  - @wso2is/admin.feature-gate.v1@1.4.203
  - @wso2is/admin.impersonation.v1@1.6.203
  - @wso2is/admin.secrets.v1@2.25.203
  - @wso2is/admin.template-core.v1@1.5.157
  - @wso2is/admin.wsfed-configuration.v1@2.25.203

## 2.32.5

### Patch Changes

- [#7759](https://github.com/wso2/identity-apps/pull/7759) [`281011fd2fd4b725d41dfc37e1747f3688d6b0f1`](https://github.com/wso2/identity-apps/commit/281011fd2fd4b725d41dfc37e1747f3688d6b0f1) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Replace userstore fetch API with UserStoreProvider in the console

- Updated dependencies [[`281011fd2fd4b725d41dfc37e1747f3688d6b0f1`](https://github.com/wso2/identity-apps/commit/281011fd2fd4b725d41dfc37e1747f3688d6b0f1), [`725295582b41eab8705a4e821d169499ced1c647`](https://github.com/wso2/identity-apps/commit/725295582b41eab8705a4e821d169499ced1c647)]:
  - @wso2is/admin.console-settings.v1@2.25.202
  - @wso2is/admin.connections.v1@2.33.85
  - @wso2is/admin.userstores.v1@2.27.28
  - @wso2is/admin.claims.v1@2.27.112
  - @wso2is/admin.roles.v2@2.27.146
  - @wso2is/admin.users.v1@2.30.112
  - @wso2is/i18n@2.21.2
  - @wso2is/admin.extensions.v1@2.36.127
  - @wso2is/admin.core.v1@2.40.5
  - @wso2is/admin.application-templates.v1@1.4.202
  - @wso2is/admin.authentication-flow-builder.v1@2.24.202
  - @wso2is/admin.identity-providers.v1@2.26.202
  - @wso2is/admin.login-flow.ai.v1@2.27.97
  - @wso2is/admin.oidc-scopes.v1@2.25.202
  - @wso2is/admin.organizations.v1@2.26.202
  - @wso2is/admin.server-configurations.v1@2.32.127
  - @wso2is/admin.authorization.v1@2.25.88
  - @wso2is/admin.branding.v1@2.28.59
  - @wso2is/admin.impersonation.v1@1.6.202
  - @wso2is/admin.secrets.v1@2.25.202
  - @wso2is/admin.wsfed-configuration.v1@2.25.202
  - @wso2is/admin.api-resources.v2@2.25.202
  - @wso2is/admin.feature-gate.v1@1.4.202
  - @wso2is/admin.template-core.v1@1.5.156

## 2.32.4

### Patch Changes

- Updated dependencies [[`ed9bf0a5a399bc0dd95a3219bf20eb81399ebcd3`](https://github.com/wso2/identity-apps/commit/ed9bf0a5a399bc0dd95a3219bf20eb81399ebcd3), [`152e91a6dd4848fe0fb0a0728a1e78fa97a88e12`](https://github.com/wso2/identity-apps/commit/152e91a6dd4848fe0fb0a0728a1e78fa97a88e12), [`b9163e60298aecf2d38e64752a00990387d3e512`](https://github.com/wso2/identity-apps/commit/b9163e60298aecf2d38e64752a00990387d3e512)]:
  - @wso2is/admin.claims.v1@2.27.111
  - @wso2is/i18n@2.21.1
  - @wso2is/admin.users.v1@2.30.111
  - @wso2is/admin.connections.v1@2.33.84
  - @wso2is/admin.core.v1@2.40.4
  - @wso2is/admin.extensions.v1@2.36.126
  - @wso2is/admin.identity-providers.v1@2.26.201
  - @wso2is/admin.login-flow.ai.v1@2.27.96
  - @wso2is/admin.oidc-scopes.v1@2.25.201
  - @wso2is/admin.authorization.v1@2.25.87
  - @wso2is/admin.branding.v1@2.28.58
  - @wso2is/admin.console-settings.v1@2.25.201
  - @wso2is/admin.impersonation.v1@1.6.201
  - @wso2is/admin.organizations.v1@2.26.201
  - @wso2is/admin.roles.v2@2.27.145
  - @wso2is/admin.secrets.v1@2.25.201
  - @wso2is/admin.server-configurations.v1@2.32.126
  - @wso2is/admin.userstores.v1@2.27.27
  - @wso2is/admin.wsfed-configuration.v1@2.25.201
  - @wso2is/admin.application-templates.v1@1.4.201
  - @wso2is/admin.authentication-flow-builder.v1@2.24.201
  - @wso2is/admin.api-resources.v2@2.25.201
  - @wso2is/admin.feature-gate.v1@1.4.201
  - @wso2is/admin.template-core.v1@1.5.155

## 2.32.3

### Patch Changes

- Updated dependencies [[`782800184a6f99a2c0f4d0bc2c6bcc857d063c5c`](https://github.com/wso2/identity-apps/commit/782800184a6f99a2c0f4d0bc2c6bcc857d063c5c)]:
  - @wso2is/admin.console-settings.v1@2.25.200
  - @wso2is/admin.users.v1@2.30.110
  - @wso2is/admin.connections.v1@2.33.83
  - @wso2is/admin.core.v1@2.40.3
  - @wso2is/admin.claims.v1@2.27.110
  - @wso2is/admin.extensions.v1@2.36.125
  - @wso2is/admin.organizations.v1@2.26.200
  - @wso2is/admin.roles.v2@2.27.144
  - @wso2is/admin.server-configurations.v1@2.32.125
  - @wso2is/admin.application-templates.v1@1.4.200
  - @wso2is/admin.authentication-flow-builder.v1@2.24.200
  - @wso2is/admin.identity-providers.v1@2.26.200
  - @wso2is/admin.login-flow.ai.v1@2.27.95
  - @wso2is/admin.oidc-scopes.v1@2.25.200
  - @wso2is/admin.api-resources.v2@2.25.200
  - @wso2is/admin.branding.v1@2.28.57
  - @wso2is/admin.feature-gate.v1@1.4.200
  - @wso2is/admin.impersonation.v1@1.6.200
  - @wso2is/admin.secrets.v1@2.25.200
  - @wso2is/admin.template-core.v1@1.5.154
  - @wso2is/admin.userstores.v1@2.27.26
  - @wso2is/admin.wsfed-configuration.v1@2.25.200

## 2.32.2

### Patch Changes

- Updated dependencies [[`8f5a1aff4e9e2f833fbdfd26c267149980ab713c`](https://github.com/wso2/identity-apps/commit/8f5a1aff4e9e2f833fbdfd26c267149980ab713c)]:
  - @wso2is/admin.core.v1@2.40.2
  - @wso2is/admin.connections.v1@2.33.82
  - @wso2is/admin.api-resources.v2@2.25.199
  - @wso2is/admin.application-templates.v1@1.4.199
  - @wso2is/admin.authentication-flow-builder.v1@2.24.199
  - @wso2is/admin.branding.v1@2.28.56
  - @wso2is/admin.claims.v1@2.27.109
  - @wso2is/admin.console-settings.v1@2.25.199
  - @wso2is/admin.extensions.v1@2.36.124
  - @wso2is/admin.feature-gate.v1@1.4.199
  - @wso2is/admin.identity-providers.v1@2.26.199
  - @wso2is/admin.impersonation.v1@1.6.199
  - @wso2is/admin.login-flow.ai.v1@2.27.94
  - @wso2is/admin.oidc-scopes.v1@2.25.199
  - @wso2is/admin.organizations.v1@2.26.199
  - @wso2is/admin.roles.v2@2.27.143
  - @wso2is/admin.secrets.v1@2.25.199
  - @wso2is/admin.server-configurations.v1@2.32.124
  - @wso2is/admin.template-core.v1@1.5.153
  - @wso2is/admin.users.v1@2.30.109
  - @wso2is/admin.userstores.v1@2.27.25
  - @wso2is/admin.wsfed-configuration.v1@2.25.199

## 2.32.1

### Patch Changes

- [#7767](https://github.com/wso2/identity-apps/pull/7767) [`68f6209af0ea06ce901cfd76d23b06cb2b7bf1b7`](https://github.com/wso2/identity-apps/commit/68f6209af0ea06ce901cfd76d23b06cb2b7bf1b7) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Add minor fixes to the application discoverability components.

- Updated dependencies []:
  - @wso2is/admin.application-templates.v1@1.4.198
  - @wso2is/admin.authentication-flow-builder.v1@2.24.198
  - @wso2is/admin.connections.v1@2.33.81
  - @wso2is/admin.console-settings.v1@2.25.198
  - @wso2is/admin.core.v1@2.40.1
  - @wso2is/admin.extensions.v1@2.36.123
  - @wso2is/admin.identity-providers.v1@2.26.198
  - @wso2is/admin.login-flow.ai.v1@2.27.93
  - @wso2is/admin.oidc-scopes.v1@2.25.198
  - @wso2is/admin.organizations.v1@2.26.198
  - @wso2is/admin.roles.v2@2.27.142
  - @wso2is/admin.api-resources.v2@2.25.198
  - @wso2is/admin.branding.v1@2.28.55
  - @wso2is/admin.claims.v1@2.27.108
  - @wso2is/admin.feature-gate.v1@1.4.198
  - @wso2is/admin.impersonation.v1@1.6.198
  - @wso2is/admin.secrets.v1@2.25.198
  - @wso2is/admin.server-configurations.v1@2.32.123
  - @wso2is/admin.template-core.v1@1.5.152
  - @wso2is/admin.users.v1@2.30.108
  - @wso2is/admin.userstores.v1@2.27.24
  - @wso2is/admin.wsfed-configuration.v1@2.25.198

## 2.32.0

### Minor Changes

- [#7399](https://github.com/wso2/identity-apps/pull/7399) [`6af3d7e6d134a33af3d3c78db354ad582b4e042b`](https://github.com/wso2/identity-apps/commit/6af3d7e6d134a33af3d3c78db354ad582b4e042b) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Conditional View Access For Discoverable Applications in MyAccount.

### Patch Changes

- Updated dependencies [[`04fdeac1d019db974616a0845dfda84aa353d582`](https://github.com/wso2/identity-apps/commit/04fdeac1d019db974616a0845dfda84aa353d582), [`38613183948d20e9c77dfb157c6e8670cec9115a`](https://github.com/wso2/identity-apps/commit/38613183948d20e9c77dfb157c6e8670cec9115a), [`6af3d7e6d134a33af3d3c78db354ad582b4e042b`](https://github.com/wso2/identity-apps/commit/6af3d7e6d134a33af3d3c78db354ad582b4e042b), [`197e2f76c9ec89c5080c1e52f74aa34a93931125`](https://github.com/wso2/identity-apps/commit/197e2f76c9ec89c5080c1e52f74aa34a93931125)]:
  - @wso2is/admin.core.v1@2.40.0
  - @wso2is/core@2.7.0
  - @wso2is/i18n@2.21.0
  - @wso2is/admin.claims.v1@2.27.107
  - @wso2is/admin.extensions.v1@2.36.122
  - @wso2is/admin.organizations.v1@2.26.197
  - @wso2is/admin.users.v1@2.30.107
  - @wso2is/admin.api-resources.v2@2.25.197
  - @wso2is/admin.application-templates.v1@1.4.197
  - @wso2is/admin.authentication-flow-builder.v1@2.24.197
  - @wso2is/admin.branding.v1@2.28.54
  - @wso2is/admin.connections.v1@2.33.80
  - @wso2is/admin.console-settings.v1@2.25.197
  - @wso2is/admin.feature-gate.v1@1.4.197
  - @wso2is/admin.identity-providers.v1@2.26.197
  - @wso2is/admin.impersonation.v1@1.6.197
  - @wso2is/admin.login-flow.ai.v1@2.27.92
  - @wso2is/admin.oidc-scopes.v1@2.25.197
  - @wso2is/admin.roles.v2@2.27.141
  - @wso2is/admin.secrets.v1@2.25.197
  - @wso2is/admin.server-configurations.v1@2.32.122
  - @wso2is/admin.template-core.v1@1.5.151
  - @wso2is/admin.userstores.v1@2.27.23
  - @wso2is/admin.wsfed-configuration.v1@2.25.197
  - @wso2is/admin.authorization.v1@2.25.86
  - @wso2is/access-control@3.3.20
  - @wso2is/form@2.6.35
  - @wso2is/forms@2.3.22
  - @wso2is/react-components@2.9.12

## 2.31.44

### Patch Changes

- Updated dependencies [[`7e3fe5ae0d4985f1e72d02cb32cd76664d6bb2c6`](https://github.com/wso2/identity-apps/commit/7e3fe5ae0d4985f1e72d02cb32cd76664d6bb2c6)]:
  - @wso2is/admin.server-configurations.v1@2.32.121
  - @wso2is/admin.extensions.v1@2.36.121
  - @wso2is/admin.authentication-flow-builder.v1@2.24.196
  - @wso2is/admin.branding.v1@2.28.53
  - @wso2is/admin.claims.v1@2.27.106
  - @wso2is/admin.console-settings.v1@2.25.196
  - @wso2is/admin.core.v1@2.39.22
  - @wso2is/admin.identity-providers.v1@2.26.196
  - @wso2is/admin.impersonation.v1@1.6.196
  - @wso2is/admin.roles.v2@2.27.140
  - @wso2is/admin.users.v1@2.30.106
  - @wso2is/admin.connections.v1@2.33.79
  - @wso2is/admin.organizations.v1@2.26.196
  - @wso2is/admin.userstores.v1@2.27.22
  - @wso2is/admin.application-templates.v1@1.4.196
  - @wso2is/admin.login-flow.ai.v1@2.27.91
  - @wso2is/admin.oidc-scopes.v1@2.25.196
  - @wso2is/admin.api-resources.v2@2.25.196
  - @wso2is/admin.feature-gate.v1@1.4.196
  - @wso2is/admin.secrets.v1@2.25.196
  - @wso2is/admin.template-core.v1@1.5.150
  - @wso2is/admin.wsfed-configuration.v1@2.25.196

## 2.31.43

### Patch Changes

- Updated dependencies [[`0d61257ef6c3cae8be7b9bd7be7cc6b54654b243`](https://github.com/wso2/identity-apps/commit/0d61257ef6c3cae8be7b9bd7be7cc6b54654b243), [`3d2355ed161bed5a218f456c5ee85406b0d9bd58`](https://github.com/wso2/identity-apps/commit/3d2355ed161bed5a218f456c5ee85406b0d9bd58)]:
  - @wso2is/i18n@2.20.4
  - @wso2is/admin.claims.v1@2.27.105
  - @wso2is/admin.authorization.v1@2.25.85
  - @wso2is/admin.branding.v1@2.28.52
  - @wso2is/admin.connections.v1@2.33.78
  - @wso2is/admin.console-settings.v1@2.25.195
  - @wso2is/admin.core.v1@2.39.21
  - @wso2is/admin.extensions.v1@2.36.120
  - @wso2is/admin.identity-providers.v1@2.26.195
  - @wso2is/admin.impersonation.v1@1.6.195
  - @wso2is/admin.login-flow.ai.v1@2.27.90
  - @wso2is/admin.oidc-scopes.v1@2.25.195
  - @wso2is/admin.organizations.v1@2.26.195
  - @wso2is/admin.roles.v2@2.27.139
  - @wso2is/admin.secrets.v1@2.25.195
  - @wso2is/admin.server-configurations.v1@2.32.120
  - @wso2is/admin.users.v1@2.30.105
  - @wso2is/admin.userstores.v1@2.27.21
  - @wso2is/admin.wsfed-configuration.v1@2.25.195
  - @wso2is/admin.application-templates.v1@1.4.195
  - @wso2is/admin.authentication-flow-builder.v1@2.24.195
  - @wso2is/admin.api-resources.v2@2.25.195
  - @wso2is/admin.feature-gate.v1@1.4.195
  - @wso2is/admin.template-core.v1@1.5.149

## 2.31.42

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.claims.v1@2.27.104
  - @wso2is/admin.core.v1@2.39.20
  - @wso2is/admin.extensions.v1@2.36.119
  - @wso2is/admin.server-configurations.v1@2.32.119
  - @wso2is/admin.users.v1@2.30.104
  - @wso2is/admin.organizations.v1@2.26.194
  - @wso2is/admin.roles.v2@2.27.138
  - @wso2is/admin.connections.v1@2.33.77
  - @wso2is/admin.identity-providers.v1@2.26.194
  - @wso2is/admin.login-flow.ai.v1@2.27.89
  - @wso2is/admin.oidc-scopes.v1@2.25.194
  - @wso2is/admin.api-resources.v2@2.25.194
  - @wso2is/admin.application-templates.v1@1.4.194
  - @wso2is/admin.authentication-flow-builder.v1@2.24.194
  - @wso2is/admin.branding.v1@2.28.51
  - @wso2is/admin.console-settings.v1@2.25.194
  - @wso2is/admin.feature-gate.v1@1.4.194
  - @wso2is/admin.impersonation.v1@1.6.194
  - @wso2is/admin.secrets.v1@2.25.194
  - @wso2is/admin.template-core.v1@1.5.148
  - @wso2is/admin.userstores.v1@2.27.20
  - @wso2is/admin.wsfed-configuration.v1@2.25.194

## 2.31.41

### Patch Changes

- [#7740](https://github.com/wso2/identity-apps/pull/7740) [`4fd0755db97128db12685edef1eb9e299b6c9c82`](https://github.com/wso2/identity-apps/commit/4fd0755db97128db12685edef1eb9e299b6c9c82) Thanks [@Thumimku](https://github.com/Thumimku)! - remove AT attributes from M2m

- Updated dependencies [[`1bb85bae9a71a678d1a955d4ae4ab9ff4b9375bc`](https://github.com/wso2/identity-apps/commit/1bb85bae9a71a678d1a955d4ae4ab9ff4b9375bc)]:
  - @wso2is/admin.users.v1@2.30.103
  - @wso2is/admin.claims.v1@2.27.103
  - @wso2is/admin.console-settings.v1@2.25.193
  - @wso2is/admin.core.v1@2.39.19
  - @wso2is/admin.extensions.v1@2.36.118
  - @wso2is/admin.organizations.v1@2.26.193
  - @wso2is/admin.roles.v2@2.27.137
  - @wso2is/admin.server-configurations.v1@2.32.118
  - @wso2is/admin.application-templates.v1@1.4.193
  - @wso2is/admin.authentication-flow-builder.v1@2.24.193
  - @wso2is/admin.connections.v1@2.33.76
  - @wso2is/admin.identity-providers.v1@2.26.193
  - @wso2is/admin.login-flow.ai.v1@2.27.88
  - @wso2is/admin.oidc-scopes.v1@2.25.193
  - @wso2is/admin.api-resources.v2@2.25.193
  - @wso2is/admin.branding.v1@2.28.50
  - @wso2is/admin.feature-gate.v1@1.4.193
  - @wso2is/admin.impersonation.v1@1.6.193
  - @wso2is/admin.secrets.v1@2.25.193
  - @wso2is/admin.template-core.v1@1.5.147
  - @wso2is/admin.userstores.v1@2.27.19
  - @wso2is/admin.wsfed-configuration.v1@2.25.193

## 2.31.40

### Patch Changes

- Updated dependencies [[`b9724d43eb1b3ca457161f35d92944df1ba7649a`](https://github.com/wso2/identity-apps/commit/b9724d43eb1b3ca457161f35d92944df1ba7649a), [`6f2881510fbf5f6cf66e8cdbda001a8b3daa7887`](https://github.com/wso2/identity-apps/commit/6f2881510fbf5f6cf66e8cdbda001a8b3daa7887), [`698a0f90286bd0621ee7cdbd8209c68e7fcc5120`](https://github.com/wso2/identity-apps/commit/698a0f90286bd0621ee7cdbd8209c68e7fcc5120), [`1724eb611da9ff3d985ea8edd68047c97d75941b`](https://github.com/wso2/identity-apps/commit/1724eb611da9ff3d985ea8edd68047c97d75941b)]:
  - @wso2is/i18n@2.20.3
  - @wso2is/admin.connections.v1@2.33.75
  - @wso2is/admin.core.v1@2.39.18
  - @wso2is/admin.authorization.v1@2.25.84
  - @wso2is/admin.branding.v1@2.28.49
  - @wso2is/admin.claims.v1@2.27.102
  - @wso2is/admin.console-settings.v1@2.25.192
  - @wso2is/admin.extensions.v1@2.36.117
  - @wso2is/admin.identity-providers.v1@2.26.192
  - @wso2is/admin.impersonation.v1@1.6.192
  - @wso2is/admin.login-flow.ai.v1@2.27.87
  - @wso2is/admin.oidc-scopes.v1@2.25.192
  - @wso2is/admin.organizations.v1@2.26.192
  - @wso2is/admin.roles.v2@2.27.136
  - @wso2is/admin.secrets.v1@2.25.192
  - @wso2is/admin.server-configurations.v1@2.32.117
  - @wso2is/admin.users.v1@2.30.102
  - @wso2is/admin.userstores.v1@2.27.18
  - @wso2is/admin.wsfed-configuration.v1@2.25.192
  - @wso2is/admin.authentication-flow-builder.v1@2.24.192
  - @wso2is/admin.api-resources.v2@2.25.192
  - @wso2is/admin.application-templates.v1@1.4.192
  - @wso2is/admin.feature-gate.v1@1.4.192
  - @wso2is/admin.template-core.v1@1.5.146

## 2.31.39

### Patch Changes

- Updated dependencies [[`eada128a19c5a8095c001d3cc5d8cc639d64083d`](https://github.com/wso2/identity-apps/commit/eada128a19c5a8095c001d3cc5d8cc639d64083d)]:
  - @wso2is/admin.connections.v1@2.33.74
  - @wso2is/admin.authentication-flow-builder.v1@2.24.191
  - @wso2is/admin.core.v1@2.39.17
  - @wso2is/admin.extensions.v1@2.36.116
  - @wso2is/admin.identity-providers.v1@2.26.191
  - @wso2is/admin.organizations.v1@2.26.191
  - @wso2is/admin.roles.v2@2.27.135
  - @wso2is/admin.application-templates.v1@1.4.191
  - @wso2is/admin.console-settings.v1@2.25.191
  - @wso2is/admin.login-flow.ai.v1@2.27.86
  - @wso2is/admin.oidc-scopes.v1@2.25.191
  - @wso2is/admin.api-resources.v2@2.25.191
  - @wso2is/admin.branding.v1@2.28.48
  - @wso2is/admin.claims.v1@2.27.101
  - @wso2is/admin.feature-gate.v1@1.4.191
  - @wso2is/admin.impersonation.v1@1.6.191
  - @wso2is/admin.secrets.v1@2.25.191
  - @wso2is/admin.server-configurations.v1@2.32.116
  - @wso2is/admin.template-core.v1@1.5.145
  - @wso2is/admin.users.v1@2.30.101
  - @wso2is/admin.userstores.v1@2.27.17
  - @wso2is/admin.wsfed-configuration.v1@2.25.191

## 2.31.38

### Patch Changes

- Updated dependencies [[`6c571c3244bd863c9bd6d02bd7e6383ebf98b5fc`](https://github.com/wso2/identity-apps/commit/6c571c3244bd863c9bd6d02bd7e6383ebf98b5fc), [`0e488f4fe3a8e1c080e19b097deed1c0cdc5bc90`](https://github.com/wso2/identity-apps/commit/0e488f4fe3a8e1c080e19b097deed1c0cdc5bc90)]:
  - @wso2is/admin.claims.v1@2.27.100
  - @wso2is/admin.extensions.v1@2.36.115
  - @wso2is/admin.users.v1@2.30.100
  - @wso2is/i18n@2.20.2
  - @wso2is/admin.connections.v1@2.33.73
  - @wso2is/admin.core.v1@2.39.16
  - @wso2is/admin.identity-providers.v1@2.26.190
  - @wso2is/admin.login-flow.ai.v1@2.27.85
  - @wso2is/admin.oidc-scopes.v1@2.25.190
  - @wso2is/admin.authentication-flow-builder.v1@2.24.190
  - @wso2is/admin.branding.v1@2.28.47
  - @wso2is/admin.console-settings.v1@2.25.190
  - @wso2is/admin.organizations.v1@2.26.190
  - @wso2is/admin.roles.v2@2.27.134
  - @wso2is/admin.server-configurations.v1@2.32.115
  - @wso2is/admin.userstores.v1@2.27.16
  - @wso2is/admin.authorization.v1@2.25.83
  - @wso2is/admin.impersonation.v1@1.6.190
  - @wso2is/admin.secrets.v1@2.25.190
  - @wso2is/admin.wsfed-configuration.v1@2.25.190
  - @wso2is/admin.application-templates.v1@1.4.190
  - @wso2is/admin.api-resources.v2@2.25.190
  - @wso2is/admin.feature-gate.v1@1.4.190
  - @wso2is/admin.template-core.v1@1.5.144

## 2.31.37

### Patch Changes

- [#7722](https://github.com/wso2/identity-apps/pull/7722) [`85cd0800bc8f45b7e3d0d32cda732236761cdf7e`](https://github.com/wso2/identity-apps/commit/85cd0800bc8f45b7e3d0d32cda732236761cdf7e) Thanks [@Shenali-SJ](https://github.com/Shenali-SJ)! - Fix custom internal user authenticator is categorized under 2fa in the classic login editor

- Updated dependencies [[`60c1151f0be16d1fcd5acfa9058bb07e1b01c3eb`](https://github.com/wso2/identity-apps/commit/60c1151f0be16d1fcd5acfa9058bb07e1b01c3eb)]:
  - @wso2is/admin.connections.v1@2.33.72
  - @wso2is/admin.authentication-flow-builder.v1@2.24.189
  - @wso2is/admin.core.v1@2.39.15
  - @wso2is/admin.extensions.v1@2.36.114
  - @wso2is/admin.identity-providers.v1@2.26.189
  - @wso2is/admin.organizations.v1@2.26.189
  - @wso2is/admin.roles.v2@2.27.133
  - @wso2is/admin.application-templates.v1@1.4.189
  - @wso2is/admin.console-settings.v1@2.25.189
  - @wso2is/admin.login-flow.ai.v1@2.27.84
  - @wso2is/admin.oidc-scopes.v1@2.25.189
  - @wso2is/admin.api-resources.v2@2.25.189
  - @wso2is/admin.branding.v1@2.28.46
  - @wso2is/admin.claims.v1@2.27.99
  - @wso2is/admin.feature-gate.v1@1.4.189
  - @wso2is/admin.impersonation.v1@1.6.189
  - @wso2is/admin.secrets.v1@2.25.189
  - @wso2is/admin.server-configurations.v1@2.32.114
  - @wso2is/admin.template-core.v1@1.5.143
  - @wso2is/admin.users.v1@2.30.99
  - @wso2is/admin.userstores.v1@2.27.15
  - @wso2is/admin.wsfed-configuration.v1@2.25.189

## 2.31.36

### Patch Changes

- Updated dependencies [[`271ec1b0f62c2314ac51477064796840ae154541`](https://github.com/wso2/identity-apps/commit/271ec1b0f62c2314ac51477064796840ae154541)]:
  - @wso2is/admin.claims.v1@2.27.98
  - @wso2is/admin.connections.v1@2.33.71
  - @wso2is/admin.core.v1@2.39.14
  - @wso2is/admin.extensions.v1@2.36.113
  - @wso2is/admin.identity-providers.v1@2.26.188
  - @wso2is/admin.login-flow.ai.v1@2.27.83
  - @wso2is/admin.oidc-scopes.v1@2.25.188
  - @wso2is/admin.users.v1@2.30.98
  - @wso2is/admin.application-templates.v1@1.4.188
  - @wso2is/admin.authentication-flow-builder.v1@2.24.188
  - @wso2is/admin.console-settings.v1@2.25.188
  - @wso2is/admin.organizations.v1@2.26.188
  - @wso2is/admin.roles.v2@2.27.132
  - @wso2is/admin.api-resources.v2@2.25.188
  - @wso2is/admin.branding.v1@2.28.45
  - @wso2is/admin.feature-gate.v1@1.4.188
  - @wso2is/admin.impersonation.v1@1.6.188
  - @wso2is/admin.secrets.v1@2.25.188
  - @wso2is/admin.server-configurations.v1@2.32.113
  - @wso2is/admin.template-core.v1@1.5.142
  - @wso2is/admin.userstores.v1@2.27.14
  - @wso2is/admin.wsfed-configuration.v1@2.25.188

## 2.31.35

### Patch Changes

- Updated dependencies [[`9f12c5d944e8404248e08a315f68c634a198837a`](https://github.com/wso2/identity-apps/commit/9f12c5d944e8404248e08a315f68c634a198837a)]:
  - @wso2is/admin.connections.v1@2.33.70
  - @wso2is/admin.authentication-flow-builder.v1@2.24.187
  - @wso2is/admin.core.v1@2.39.13
  - @wso2is/admin.extensions.v1@2.36.112
  - @wso2is/admin.identity-providers.v1@2.26.187
  - @wso2is/admin.organizations.v1@2.26.187
  - @wso2is/admin.roles.v2@2.27.131
  - @wso2is/admin.application-templates.v1@1.4.187
  - @wso2is/admin.console-settings.v1@2.25.187
  - @wso2is/admin.login-flow.ai.v1@2.27.82
  - @wso2is/admin.oidc-scopes.v1@2.25.187
  - @wso2is/admin.api-resources.v2@2.25.187
  - @wso2is/admin.branding.v1@2.28.44
  - @wso2is/admin.claims.v1@2.27.97
  - @wso2is/admin.feature-gate.v1@1.4.187
  - @wso2is/admin.impersonation.v1@1.6.187
  - @wso2is/admin.secrets.v1@2.25.187
  - @wso2is/admin.server-configurations.v1@2.32.112
  - @wso2is/admin.template-core.v1@1.5.141
  - @wso2is/admin.users.v1@2.30.97
  - @wso2is/admin.userstores.v1@2.27.13
  - @wso2is/admin.wsfed-configuration.v1@2.25.187

## 2.31.34

### Patch Changes

- Updated dependencies [[`5cdf74271a03fe50199a0057ba5253860d17bb07`](https://github.com/wso2/identity-apps/commit/5cdf74271a03fe50199a0057ba5253860d17bb07), [`8c9e44c27458ffa8c71fce34a96e3dbce3733e1e`](https://github.com/wso2/identity-apps/commit/8c9e44c27458ffa8c71fce34a96e3dbce3733e1e)]:
  - @wso2is/admin.connections.v1@2.33.69
  - @wso2is/admin.authentication-flow-builder.v1@2.24.186
  - @wso2is/admin.core.v1@2.39.12
  - @wso2is/admin.extensions.v1@2.36.111
  - @wso2is/admin.identity-providers.v1@2.26.186
  - @wso2is/admin.organizations.v1@2.26.186
  - @wso2is/admin.roles.v2@2.27.130
  - @wso2is/admin.application-templates.v1@1.4.186
  - @wso2is/admin.console-settings.v1@2.25.186
  - @wso2is/admin.login-flow.ai.v1@2.27.81
  - @wso2is/admin.oidc-scopes.v1@2.25.186
  - @wso2is/admin.api-resources.v2@2.25.186
  - @wso2is/admin.branding.v1@2.28.43
  - @wso2is/admin.claims.v1@2.27.96
  - @wso2is/admin.feature-gate.v1@1.4.186
  - @wso2is/admin.impersonation.v1@1.6.186
  - @wso2is/admin.secrets.v1@2.25.186
  - @wso2is/admin.server-configurations.v1@2.32.111
  - @wso2is/admin.template-core.v1@1.5.140
  - @wso2is/admin.users.v1@2.30.96
  - @wso2is/admin.userstores.v1@2.27.12
  - @wso2is/admin.wsfed-configuration.v1@2.25.186

## 2.31.33

### Patch Changes

- Updated dependencies [[`550d087571863f97af85e1f37a84582d230bbe94`](https://github.com/wso2/identity-apps/commit/550d087571863f97af85e1f37a84582d230bbe94), [`063fe9d369c650df20207653449962881bb3e963`](https://github.com/wso2/identity-apps/commit/063fe9d369c650df20207653449962881bb3e963), [`ae40c90f3a834fcbd18e7443ff348088e46457be`](https://github.com/wso2/identity-apps/commit/ae40c90f3a834fcbd18e7443ff348088e46457be)]:
  - @wso2is/admin.connections.v1@2.33.68
  - @wso2is/form@2.6.34
  - @wso2is/i18n@2.20.1
  - @wso2is/admin.authentication-flow-builder.v1@2.24.185
  - @wso2is/admin.core.v1@2.39.11
  - @wso2is/admin.extensions.v1@2.36.110
  - @wso2is/admin.identity-providers.v1@2.26.185
  - @wso2is/admin.organizations.v1@2.26.185
  - @wso2is/admin.roles.v2@2.27.129
  - @wso2is/admin.api-resources.v2@2.25.185
  - @wso2is/admin.authorization.v1@2.25.82
  - @wso2is/admin.branding.v1@2.28.42
  - @wso2is/admin.claims.v1@2.27.95
  - @wso2is/admin.console-settings.v1@2.25.185
  - @wso2is/admin.impersonation.v1@1.6.185
  - @wso2is/admin.login-flow.ai.v1@2.27.80
  - @wso2is/admin.oidc-scopes.v1@2.25.185
  - @wso2is/admin.secrets.v1@2.25.185
  - @wso2is/admin.server-configurations.v1@2.32.110
  - @wso2is/admin.users.v1@2.30.95
  - @wso2is/admin.userstores.v1@2.27.11
  - @wso2is/admin.wsfed-configuration.v1@2.25.185
  - @wso2is/admin.application-templates.v1@1.4.185
  - @wso2is/admin.feature-gate.v1@1.4.185
  - @wso2is/admin.template-core.v1@1.5.139

## 2.31.32

### Patch Changes

- Updated dependencies [[`6e3c598e5c4d2b2bbd8cb5543ab3eea0fa4243df`](https://github.com/wso2/identity-apps/commit/6e3c598e5c4d2b2bbd8cb5543ab3eea0fa4243df)]:
  - @wso2is/i18n@2.20.0
  - @wso2is/admin.core.v1@2.39.10
  - @wso2is/admin.authorization.v1@2.25.81
  - @wso2is/admin.branding.v1@2.28.41
  - @wso2is/admin.claims.v1@2.27.94
  - @wso2is/admin.connections.v1@2.33.67
  - @wso2is/admin.console-settings.v1@2.25.184
  - @wso2is/admin.extensions.v1@2.36.109
  - @wso2is/admin.identity-providers.v1@2.26.184
  - @wso2is/admin.impersonation.v1@1.6.184
  - @wso2is/admin.login-flow.ai.v1@2.27.79
  - @wso2is/admin.oidc-scopes.v1@2.25.184
  - @wso2is/admin.organizations.v1@2.26.184
  - @wso2is/admin.roles.v2@2.27.128
  - @wso2is/admin.secrets.v1@2.25.184
  - @wso2is/admin.server-configurations.v1@2.32.109
  - @wso2is/admin.users.v1@2.30.94
  - @wso2is/admin.userstores.v1@2.27.10
  - @wso2is/admin.wsfed-configuration.v1@2.25.184
  - @wso2is/admin.api-resources.v2@2.25.184
  - @wso2is/admin.application-templates.v1@1.4.184
  - @wso2is/admin.authentication-flow-builder.v1@2.24.184
  - @wso2is/admin.feature-gate.v1@1.4.184
  - @wso2is/admin.template-core.v1@1.5.138

## 2.31.31

### Patch Changes

- Updated dependencies [[`d692c742aca6c9349ff7349b98e528cc5083803d`](https://github.com/wso2/identity-apps/commit/d692c742aca6c9349ff7349b98e528cc5083803d)]:
  - @wso2is/admin.users.v1@2.30.93
  - @wso2is/admin.claims.v1@2.27.93
  - @wso2is/admin.console-settings.v1@2.25.183
  - @wso2is/admin.core.v1@2.39.9
  - @wso2is/admin.extensions.v1@2.36.108
  - @wso2is/admin.organizations.v1@2.26.183
  - @wso2is/admin.roles.v2@2.27.127
  - @wso2is/admin.server-configurations.v1@2.32.108
  - @wso2is/admin.application-templates.v1@1.4.183
  - @wso2is/admin.authentication-flow-builder.v1@2.24.183
  - @wso2is/admin.connections.v1@2.33.66
  - @wso2is/admin.identity-providers.v1@2.26.183
  - @wso2is/admin.login-flow.ai.v1@2.27.78
  - @wso2is/admin.oidc-scopes.v1@2.25.183
  - @wso2is/admin.api-resources.v2@2.25.183
  - @wso2is/admin.branding.v1@2.28.40
  - @wso2is/admin.feature-gate.v1@1.4.183
  - @wso2is/admin.impersonation.v1@1.6.183
  - @wso2is/admin.secrets.v1@2.25.183
  - @wso2is/admin.template-core.v1@1.5.137
  - @wso2is/admin.userstores.v1@2.27.9
  - @wso2is/admin.wsfed-configuration.v1@2.25.183

## 2.31.30

### Patch Changes

- [#7701](https://github.com/wso2/identity-apps/pull/7701) [`f9752f1420e185f1a37ea267fb7edd336b8722ce`](https://github.com/wso2/identity-apps/commit/f9752f1420e185f1a37ea267fb7edd336b8722ce) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Trigger patch release to all packages to prepare for RC

- Updated dependencies [[`f9752f1420e185f1a37ea267fb7edd336b8722ce`](https://github.com/wso2/identity-apps/commit/f9752f1420e185f1a37ea267fb7edd336b8722ce)]:
  - @wso2is/admin.api-resources.v2@2.25.182
  - @wso2is/admin.application-templates.v1@1.4.182
  - @wso2is/admin.authentication-flow-builder.v1@2.24.182
  - @wso2is/admin.authorization.v1@2.25.80
  - @wso2is/admin.branding.v1@2.28.39
  - @wso2is/admin.claims.v1@2.27.92
  - @wso2is/admin.connections.v1@2.33.65
  - @wso2is/admin.console-settings.v1@2.25.182
  - @wso2is/admin.core.v1@2.39.8
  - @wso2is/admin.extensions.v1@2.36.107
  - @wso2is/admin.feature-gate.v1@1.4.182
  - @wso2is/admin.identity-providers.v1@2.26.182
  - @wso2is/admin.impersonation.v1@1.6.182
  - @wso2is/admin.login-flow.ai.v1@2.27.77
  - @wso2is/admin.oidc-scopes.v1@2.25.182
  - @wso2is/admin.organizations.v1@2.26.182
  - @wso2is/admin.roles.v2@2.27.126
  - @wso2is/admin.secrets.v1@2.25.182
  - @wso2is/admin.server-configurations.v1@2.32.107
  - @wso2is/admin.template-core.v1@1.5.136
  - @wso2is/admin.users.v1@2.30.92
  - @wso2is/admin.userstores.v1@2.27.8
  - @wso2is/admin.wsfed-configuration.v1@2.25.182
  - @wso2is/access-control@3.3.19
  - @wso2is/core@2.6.5
  - @wso2is/form@2.6.33
  - @wso2is/forms@2.3.21
  - @wso2is/i18n@2.19.21
  - @wso2is/react-components@2.9.11
  - @wso2is/validation@2.4.1

## 2.31.29

### Patch Changes

- Updated dependencies [[`fe2ddf488812e6211d5b677e691f3d2bb2663ba7`](https://github.com/wso2/identity-apps/commit/fe2ddf488812e6211d5b677e691f3d2bb2663ba7), [`bc745eb2efbeee6f3ccc4356027a4d9f7b23e78d`](https://github.com/wso2/identity-apps/commit/bc745eb2efbeee6f3ccc4356027a4d9f7b23e78d)]:
  - @wso2is/admin.claims.v1@2.27.91
  - @wso2is/admin.users.v1@2.30.91
  - @wso2is/admin.connections.v1@2.33.64
  - @wso2is/admin.core.v1@2.39.7
  - @wso2is/admin.extensions.v1@2.36.106
  - @wso2is/admin.identity-providers.v1@2.26.181
  - @wso2is/admin.login-flow.ai.v1@2.27.76
  - @wso2is/admin.oidc-scopes.v1@2.25.181
  - @wso2is/admin.console-settings.v1@2.25.181
  - @wso2is/admin.organizations.v1@2.26.181
  - @wso2is/admin.roles.v2@2.27.125
  - @wso2is/admin.server-configurations.v1@2.32.106
  - @wso2is/admin.application-templates.v1@1.4.181
  - @wso2is/admin.authentication-flow-builder.v1@2.24.181
  - @wso2is/admin.api-resources.v2@2.25.181
  - @wso2is/admin.branding.v1@2.28.38
  - @wso2is/admin.feature-gate.v1@1.4.181
  - @wso2is/admin.impersonation.v1@1.6.181
  - @wso2is/admin.secrets.v1@2.25.181
  - @wso2is/admin.template-core.v1@1.5.135
  - @wso2is/admin.userstores.v1@2.27.7
  - @wso2is/admin.wsfed-configuration.v1@2.25.181

## 2.31.28

### Patch Changes

- Updated dependencies [[`1166cdeb139983e4920a31dc43896628a869a5ef`](https://github.com/wso2/identity-apps/commit/1166cdeb139983e4920a31dc43896628a869a5ef)]:
  - @wso2is/i18n@2.19.20
  - @wso2is/admin.connections.v1@2.33.63
  - @wso2is/admin.core.v1@2.39.6
  - @wso2is/admin.authorization.v1@2.25.79
  - @wso2is/admin.branding.v1@2.28.37
  - @wso2is/admin.claims.v1@2.27.90
  - @wso2is/admin.console-settings.v1@2.25.180
  - @wso2is/admin.extensions.v1@2.36.105
  - @wso2is/admin.identity-providers.v1@2.26.180
  - @wso2is/admin.impersonation.v1@1.6.180
  - @wso2is/admin.login-flow.ai.v1@2.27.75
  - @wso2is/admin.oidc-scopes.v1@2.25.180
  - @wso2is/admin.organizations.v1@2.26.180
  - @wso2is/admin.roles.v2@2.27.124
  - @wso2is/admin.secrets.v1@2.25.180
  - @wso2is/admin.server-configurations.v1@2.32.105
  - @wso2is/admin.users.v1@2.30.90
  - @wso2is/admin.userstores.v1@2.27.6
  - @wso2is/admin.wsfed-configuration.v1@2.25.180
  - @wso2is/admin.authentication-flow-builder.v1@2.24.180
  - @wso2is/admin.api-resources.v2@2.25.180
  - @wso2is/admin.application-templates.v1@1.4.180
  - @wso2is/admin.feature-gate.v1@1.4.180
  - @wso2is/admin.template-core.v1@1.5.134

## 2.31.27

### Patch Changes

- Updated dependencies [[`27fcd8492da2d6dcf7ea022093bc5848232eb170`](https://github.com/wso2/identity-apps/commit/27fcd8492da2d6dcf7ea022093bc5848232eb170), [`864badf8609514cf84fafc6b43e75836db537f2c`](https://github.com/wso2/identity-apps/commit/864badf8609514cf84fafc6b43e75836db537f2c)]:
  - @wso2is/admin.users.v1@2.30.89
  - @wso2is/admin.core.v1@2.39.5
  - @wso2is/admin.extensions.v1@2.36.104
  - @wso2is/admin.organizations.v1@2.26.179
  - @wso2is/admin.roles.v2@2.27.123
  - @wso2is/admin.claims.v1@2.27.89
  - @wso2is/admin.console-settings.v1@2.25.179
  - @wso2is/admin.server-configurations.v1@2.32.104
  - @wso2is/admin.api-resources.v2@2.25.179
  - @wso2is/admin.application-templates.v1@1.4.179
  - @wso2is/admin.authentication-flow-builder.v1@2.24.179
  - @wso2is/admin.branding.v1@2.28.36
  - @wso2is/admin.connections.v1@2.33.62
  - @wso2is/admin.feature-gate.v1@1.4.179
  - @wso2is/admin.identity-providers.v1@2.26.179
  - @wso2is/admin.impersonation.v1@1.6.179
  - @wso2is/admin.login-flow.ai.v1@2.27.74
  - @wso2is/admin.oidc-scopes.v1@2.25.179
  - @wso2is/admin.secrets.v1@2.25.179
  - @wso2is/admin.template-core.v1@1.5.133
  - @wso2is/admin.userstores.v1@2.27.5
  - @wso2is/admin.wsfed-configuration.v1@2.25.179

## 2.31.26

### Patch Changes

- [#7684](https://github.com/wso2/identity-apps/pull/7684) [`eafa9eb0c5840b32b1b8af13e1e342a00948ac79`](https://github.com/wso2/identity-apps/commit/eafa9eb0c5840b32b1b8af13e1e342a00948ac79) Thanks [@Thumimku](https://github.com/Thumimku)! - Fix id_token signing info

- Updated dependencies []:
  - @wso2is/admin.application-templates.v1@1.4.178
  - @wso2is/admin.authentication-flow-builder.v1@2.24.178
  - @wso2is/admin.connections.v1@2.33.61
  - @wso2is/admin.console-settings.v1@2.25.178
  - @wso2is/admin.core.v1@2.39.4
  - @wso2is/admin.extensions.v1@2.36.103
  - @wso2is/admin.identity-providers.v1@2.26.178
  - @wso2is/admin.login-flow.ai.v1@2.27.73
  - @wso2is/admin.oidc-scopes.v1@2.25.178
  - @wso2is/admin.organizations.v1@2.26.178
  - @wso2is/admin.roles.v2@2.27.122
  - @wso2is/admin.api-resources.v2@2.25.178
  - @wso2is/admin.branding.v1@2.28.35
  - @wso2is/admin.claims.v1@2.27.88
  - @wso2is/admin.feature-gate.v1@1.4.178
  - @wso2is/admin.impersonation.v1@1.6.178
  - @wso2is/admin.secrets.v1@2.25.178
  - @wso2is/admin.server-configurations.v1@2.32.103
  - @wso2is/admin.template-core.v1@1.5.132
  - @wso2is/admin.users.v1@2.30.88
  - @wso2is/admin.userstores.v1@2.27.4
  - @wso2is/admin.wsfed-configuration.v1@2.25.178

## 2.31.25

### Patch Changes

- Updated dependencies [[`7307019fcddc8f82f59cf236a2ac4d698ae3d992`](https://github.com/wso2/identity-apps/commit/7307019fcddc8f82f59cf236a2ac4d698ae3d992)]:
  - @wso2is/admin.extensions.v1@2.36.102
  - @wso2is/admin.claims.v1@2.27.87
  - @wso2is/admin.authentication-flow-builder.v1@2.24.177
  - @wso2is/admin.branding.v1@2.28.34
  - @wso2is/admin.connections.v1@2.33.60
  - @wso2is/admin.console-settings.v1@2.25.177
  - @wso2is/admin.core.v1@2.39.3
  - @wso2is/admin.identity-providers.v1@2.26.177
  - @wso2is/admin.organizations.v1@2.26.177
  - @wso2is/admin.roles.v2@2.27.121
  - @wso2is/admin.server-configurations.v1@2.32.102
  - @wso2is/admin.users.v1@2.30.87
  - @wso2is/admin.userstores.v1@2.27.3
  - @wso2is/admin.login-flow.ai.v1@2.27.72
  - @wso2is/admin.oidc-scopes.v1@2.25.177
  - @wso2is/admin.application-templates.v1@1.4.177
  - @wso2is/admin.api-resources.v2@2.25.177
  - @wso2is/admin.feature-gate.v1@1.4.177
  - @wso2is/admin.impersonation.v1@1.6.177
  - @wso2is/admin.secrets.v1@2.25.177
  - @wso2is/admin.template-core.v1@1.5.131
  - @wso2is/admin.wsfed-configuration.v1@2.25.177

## 2.31.24

### Patch Changes

- Updated dependencies [[`6bb877f16b0274c87924bf33316e865310ab98f9`](https://github.com/wso2/identity-apps/commit/6bb877f16b0274c87924bf33316e865310ab98f9)]:
  - @wso2is/admin.connections.v1@2.33.59
  - @wso2is/i18n@2.19.19
  - @wso2is/admin.console-settings.v1@2.25.176
  - @wso2is/admin.core.v1@2.39.2
  - @wso2is/admin.extensions.v1@2.36.101
  - @wso2is/admin.organizations.v1@2.26.176
  - @wso2is/admin.users.v1@2.30.86
  - @wso2is/admin.authentication-flow-builder.v1@2.24.176
  - @wso2is/admin.identity-providers.v1@2.26.176
  - @wso2is/admin.roles.v2@2.27.120
  - @wso2is/admin.authorization.v1@2.25.78
  - @wso2is/admin.branding.v1@2.28.33
  - @wso2is/admin.claims.v1@2.27.86
  - @wso2is/admin.impersonation.v1@1.6.176
  - @wso2is/admin.login-flow.ai.v1@2.27.71
  - @wso2is/admin.oidc-scopes.v1@2.25.176
  - @wso2is/admin.secrets.v1@2.25.176
  - @wso2is/admin.server-configurations.v1@2.32.101
  - @wso2is/admin.userstores.v1@2.27.2
  - @wso2is/admin.wsfed-configuration.v1@2.25.176
  - @wso2is/admin.api-resources.v2@2.25.176
  - @wso2is/admin.application-templates.v1@1.4.176
  - @wso2is/admin.feature-gate.v1@1.4.176
  - @wso2is/admin.template-core.v1@1.5.130

## 2.31.23

### Patch Changes

- Updated dependencies [[`43ec90ed4870404cc792ff5200c688e9950ec374`](https://github.com/wso2/identity-apps/commit/43ec90ed4870404cc792ff5200c688e9950ec374), [`08a178715b4ed016cfcb7ce04cad67ec68d392a4`](https://github.com/wso2/identity-apps/commit/08a178715b4ed016cfcb7ce04cad67ec68d392a4), [`50f5cf243b0d0ece263bb4ab5b1ce386ac45c5c5`](https://github.com/wso2/identity-apps/commit/50f5cf243b0d0ece263bb4ab5b1ce386ac45c5c5)]:
  - @wso2is/admin.userstores.v1@2.27.1
  - @wso2is/admin.users.v1@2.30.85
  - @wso2is/admin.claims.v1@2.27.85
  - @wso2is/admin.connections.v1@2.33.58
  - @wso2is/admin.console-settings.v1@2.25.175
  - @wso2is/admin.core.v1@2.39.1
  - @wso2is/admin.extensions.v1@2.36.100
  - @wso2is/admin.identity-providers.v1@2.26.175
  - @wso2is/admin.organizations.v1@2.26.175
  - @wso2is/admin.roles.v2@2.27.119
  - @wso2is/admin.server-configurations.v1@2.32.100
  - @wso2is/admin.application-templates.v1@1.4.175
  - @wso2is/admin.authentication-flow-builder.v1@2.24.175
  - @wso2is/admin.login-flow.ai.v1@2.27.70
  - @wso2is/admin.oidc-scopes.v1@2.25.175
  - @wso2is/admin.api-resources.v2@2.25.175
  - @wso2is/admin.branding.v1@2.28.32
  - @wso2is/admin.feature-gate.v1@1.4.175
  - @wso2is/admin.impersonation.v1@1.6.175
  - @wso2is/admin.secrets.v1@2.25.175
  - @wso2is/admin.template-core.v1@1.5.129
  - @wso2is/admin.wsfed-configuration.v1@2.25.175

## 2.31.22

### Patch Changes

- Updated dependencies [[`b467e279a1973e67aaadf0586cb72a4dc1391c5f`](https://github.com/wso2/identity-apps/commit/b467e279a1973e67aaadf0586cb72a4dc1391c5f), [`b467e279a1973e67aaadf0586cb72a4dc1391c5f`](https://github.com/wso2/identity-apps/commit/b467e279a1973e67aaadf0586cb72a4dc1391c5f), [`47c768b2179f9768ebf9c858463e831ca4f079b3`](https://github.com/wso2/identity-apps/commit/47c768b2179f9768ebf9c858463e831ca4f079b3), [`785e8f986338acb7bff2eececf717b7c4f7c5575`](https://github.com/wso2/identity-apps/commit/785e8f986338acb7bff2eececf717b7c4f7c5575), [`e4657499f151f319f1dec5f2fe8166e590dde979`](https://github.com/wso2/identity-apps/commit/e4657499f151f319f1dec5f2fe8166e590dde979), [`d8e561e770097feb1d4f5ba08cde84f15c2b1a33`](https://github.com/wso2/identity-apps/commit/d8e561e770097feb1d4f5ba08cde84f15c2b1a33)]:
  - @wso2is/admin.users.v1@2.30.84
  - @wso2is/admin.userstores.v1@2.27.0
  - @wso2is/i18n@2.19.18
  - @wso2is/admin.core.v1@2.39.0
  - @wso2is/admin.console-settings.v1@2.25.174
  - @wso2is/admin.extensions.v1@2.36.99
  - @wso2is/admin.organizations.v1@2.26.174
  - @wso2is/admin.roles.v2@2.27.118
  - @wso2is/admin.claims.v1@2.27.84
  - @wso2is/admin.server-configurations.v1@2.32.99
  - @wso2is/admin.connections.v1@2.33.57
  - @wso2is/admin.identity-providers.v1@2.26.174
  - @wso2is/admin.authorization.v1@2.25.77
  - @wso2is/admin.branding.v1@2.28.31
  - @wso2is/admin.impersonation.v1@1.6.174
  - @wso2is/admin.login-flow.ai.v1@2.27.69
  - @wso2is/admin.oidc-scopes.v1@2.25.174
  - @wso2is/admin.secrets.v1@2.25.174
  - @wso2is/admin.wsfed-configuration.v1@2.25.174
  - @wso2is/admin.api-resources.v2@2.25.174
  - @wso2is/admin.application-templates.v1@1.4.174
  - @wso2is/admin.authentication-flow-builder.v1@2.24.174
  - @wso2is/admin.feature-gate.v1@1.4.174
  - @wso2is/admin.template-core.v1@1.5.128

## 2.31.21

### Patch Changes

- Updated dependencies [[`0afe5d5ec9fa5ab010b383b7fb0e841ad79a9988`](https://github.com/wso2/identity-apps/commit/0afe5d5ec9fa5ab010b383b7fb0e841ad79a9988), [`de5b007ec4edabb377f2c495a43554f09d0ec3c4`](https://github.com/wso2/identity-apps/commit/de5b007ec4edabb377f2c495a43554f09d0ec3c4)]:
  - @wso2is/admin.users.v1@2.30.83
  - @wso2is/admin.console-settings.v1@2.25.173
  - @wso2is/admin.claims.v1@2.27.83
  - @wso2is/admin.core.v1@2.38.42
  - @wso2is/admin.extensions.v1@2.36.98
  - @wso2is/admin.organizations.v1@2.26.173
  - @wso2is/admin.roles.v2@2.27.117
  - @wso2is/admin.server-configurations.v1@2.32.98
  - @wso2is/admin.connections.v1@2.33.56
  - @wso2is/admin.application-templates.v1@1.4.173
  - @wso2is/admin.authentication-flow-builder.v1@2.24.173
  - @wso2is/admin.identity-providers.v1@2.26.173
  - @wso2is/admin.login-flow.ai.v1@2.27.68
  - @wso2is/admin.oidc-scopes.v1@2.25.173
  - @wso2is/admin.api-resources.v2@2.25.173
  - @wso2is/admin.branding.v1@2.28.30
  - @wso2is/admin.feature-gate.v1@1.4.173
  - @wso2is/admin.impersonation.v1@1.6.173
  - @wso2is/admin.secrets.v1@2.25.173
  - @wso2is/admin.template-core.v1@1.5.127
  - @wso2is/admin.userstores.v1@2.26.132
  - @wso2is/admin.wsfed-configuration.v1@2.25.173

## 2.31.20

### Patch Changes

- Updated dependencies [[`3e098ee7cace95919ee2ed56c4cd4bfbaea6873d`](https://github.com/wso2/identity-apps/commit/3e098ee7cace95919ee2ed56c4cd4bfbaea6873d), [`f7bb42d096766936209f550330a21b0d8b095dcb`](https://github.com/wso2/identity-apps/commit/f7bb42d096766936209f550330a21b0d8b095dcb)]:
  - @wso2is/admin.claims.v1@2.27.82
  - @wso2is/i18n@2.19.17
  - @wso2is/admin.users.v1@2.30.82
  - @wso2is/admin.connections.v1@2.33.55
  - @wso2is/admin.core.v1@2.38.41
  - @wso2is/admin.extensions.v1@2.36.97
  - @wso2is/admin.identity-providers.v1@2.26.172
  - @wso2is/admin.login-flow.ai.v1@2.27.67
  - @wso2is/admin.oidc-scopes.v1@2.25.172
  - @wso2is/admin.authorization.v1@2.25.76
  - @wso2is/admin.branding.v1@2.28.29
  - @wso2is/admin.console-settings.v1@2.25.172
  - @wso2is/admin.impersonation.v1@1.6.172
  - @wso2is/admin.organizations.v1@2.26.172
  - @wso2is/admin.roles.v2@2.27.116
  - @wso2is/admin.secrets.v1@2.25.172
  - @wso2is/admin.server-configurations.v1@2.32.97
  - @wso2is/admin.userstores.v1@2.26.131
  - @wso2is/admin.wsfed-configuration.v1@2.25.172
  - @wso2is/admin.application-templates.v1@1.4.172
  - @wso2is/admin.authentication-flow-builder.v1@2.24.172
  - @wso2is/admin.api-resources.v2@2.25.172
  - @wso2is/admin.feature-gate.v1@1.4.172
  - @wso2is/admin.template-core.v1@1.5.126

## 2.31.19

### Patch Changes

- Updated dependencies [[`a9c9a67492fbaf6a78e9bc0fa00f27ffb221b71d`](https://github.com/wso2/identity-apps/commit/a9c9a67492fbaf6a78e9bc0fa00f27ffb221b71d), [`6c74317ac2e2ce9dcc9dc924eb9be20dd976fd92`](https://github.com/wso2/identity-apps/commit/6c74317ac2e2ce9dcc9dc924eb9be20dd976fd92)]:
  - @wso2is/admin.feature-gate.v1@1.4.171
  - @wso2is/admin.roles.v2@2.27.115
  - @wso2is/admin.application-templates.v1@1.4.171
  - @wso2is/admin.branding.v1@2.28.28
  - @wso2is/admin.connections.v1@2.33.54
  - @wso2is/admin.console-settings.v1@2.25.171
  - @wso2is/admin.core.v1@2.38.40
  - @wso2is/admin.extensions.v1@2.36.96
  - @wso2is/admin.login-flow.ai.v1@2.27.66
  - @wso2is/admin.server-configurations.v1@2.32.96
  - @wso2is/admin.users.v1@2.30.81
  - @wso2is/admin.organizations.v1@2.26.171
  - @wso2is/admin.identity-providers.v1@2.26.171
  - @wso2is/admin.authorization.v1@2.25.75
  - @wso2is/admin.claims.v1@2.27.81
  - @wso2is/admin.impersonation.v1@1.6.171
  - @wso2is/admin.oidc-scopes.v1@2.25.171
  - @wso2is/admin.secrets.v1@2.25.171
  - @wso2is/admin.userstores.v1@2.26.130
  - @wso2is/admin.wsfed-configuration.v1@2.25.171
  - @wso2is/react-components@2.9.10
  - @wso2is/admin.authentication-flow-builder.v1@2.24.171
  - @wso2is/admin.api-resources.v2@2.25.171
  - @wso2is/admin.template-core.v1@1.5.125
  - @wso2is/form@2.6.32

## 2.31.18

### Patch Changes

- Updated dependencies [[`588d8475fc682f241b92a3ee7a8759fa7f2ce840`](https://github.com/wso2/identity-apps/commit/588d8475fc682f241b92a3ee7a8759fa7f2ce840)]:
  - @wso2is/admin.users.v1@2.30.80
  - @wso2is/i18n@2.19.16
  - @wso2is/admin.claims.v1@2.27.80
  - @wso2is/admin.console-settings.v1@2.25.170
  - @wso2is/admin.core.v1@2.38.39
  - @wso2is/admin.extensions.v1@2.36.95
  - @wso2is/admin.organizations.v1@2.26.170
  - @wso2is/admin.roles.v2@2.27.114
  - @wso2is/admin.server-configurations.v1@2.32.95
  - @wso2is/admin.authorization.v1@2.25.74
  - @wso2is/admin.branding.v1@2.28.27
  - @wso2is/admin.connections.v1@2.33.53
  - @wso2is/admin.identity-providers.v1@2.26.170
  - @wso2is/admin.impersonation.v1@1.6.170
  - @wso2is/admin.login-flow.ai.v1@2.27.65
  - @wso2is/admin.oidc-scopes.v1@2.25.170
  - @wso2is/admin.secrets.v1@2.25.170
  - @wso2is/admin.userstores.v1@2.26.129
  - @wso2is/admin.wsfed-configuration.v1@2.25.170
  - @wso2is/admin.application-templates.v1@1.4.170
  - @wso2is/admin.authentication-flow-builder.v1@2.24.170
  - @wso2is/admin.api-resources.v2@2.25.170
  - @wso2is/admin.feature-gate.v1@1.4.170
  - @wso2is/admin.template-core.v1@1.5.124

## 2.31.17

### Patch Changes

- Updated dependencies [[`dccc229979d7cf244ada41117bf2e393bd494eaf`](https://github.com/wso2/identity-apps/commit/dccc229979d7cf244ada41117bf2e393bd494eaf), [`64b957d696e6e3504f21bf8dac690edea49dee0a`](https://github.com/wso2/identity-apps/commit/64b957d696e6e3504f21bf8dac690edea49dee0a), [`54d830f55a940d7c8fb08ce733e8c09390ea9669`](https://github.com/wso2/identity-apps/commit/54d830f55a940d7c8fb08ce733e8c09390ea9669)]:
  - @wso2is/admin.claims.v1@2.27.79
  - @wso2is/admin.users.v1@2.30.79
  - @wso2is/admin.core.v1@2.38.38
  - @wso2is/admin.connections.v1@2.33.52
  - @wso2is/admin.extensions.v1@2.36.94
  - @wso2is/admin.identity-providers.v1@2.26.169
  - @wso2is/admin.login-flow.ai.v1@2.27.64
  - @wso2is/admin.oidc-scopes.v1@2.25.169
  - @wso2is/admin.console-settings.v1@2.25.169
  - @wso2is/admin.organizations.v1@2.26.169
  - @wso2is/admin.roles.v2@2.27.113
  - @wso2is/admin.server-configurations.v1@2.32.94
  - @wso2is/admin.api-resources.v2@2.25.169
  - @wso2is/admin.application-templates.v1@1.4.169
  - @wso2is/admin.authentication-flow-builder.v1@2.24.169
  - @wso2is/admin.branding.v1@2.28.26
  - @wso2is/admin.feature-gate.v1@1.4.169
  - @wso2is/admin.impersonation.v1@1.6.169
  - @wso2is/admin.secrets.v1@2.25.169
  - @wso2is/admin.template-core.v1@1.5.123
  - @wso2is/admin.userstores.v1@2.26.128
  - @wso2is/admin.wsfed-configuration.v1@2.25.169

## 2.31.16

### Patch Changes

- [#7621](https://github.com/wso2/identity-apps/pull/7621) [`84aeb0b9b3edd7c4d1db93631b4c73db50426525`](https://github.com/wso2/identity-apps/commit/84aeb0b9b3edd7c4d1db93631b4c73db50426525) Thanks [@Shenali-SJ](https://github.com/Shenali-SJ)! - Add New Login Flow Authenticator Categories related to Custom Authenticators

- Updated dependencies [[`513ef8ceaa1324361b0b821fb787ce67096dc779`](https://github.com/wso2/identity-apps/commit/513ef8ceaa1324361b0b821fb787ce67096dc779), [`ff90f54ccc5e4667c0bc3972035f8ee6c20d6b73`](https://github.com/wso2/identity-apps/commit/ff90f54ccc5e4667c0bc3972035f8ee6c20d6b73), [`e714ed1fd313db6558cf65331369b8dda6675d57`](https://github.com/wso2/identity-apps/commit/e714ed1fd313db6558cf65331369b8dda6675d57), [`733eff64b8d026604551f77b355f4e8324fd9870`](https://github.com/wso2/identity-apps/commit/733eff64b8d026604551f77b355f4e8324fd9870), [`484542389020cc30563621fcb420fd814214b121`](https://github.com/wso2/identity-apps/commit/484542389020cc30563621fcb420fd814214b121), [`c181807bc3ca2cba3b07ffbc1cbe8e5ca95afea5`](https://github.com/wso2/identity-apps/commit/c181807bc3ca2cba3b07ffbc1cbe8e5ca95afea5), [`84aeb0b9b3edd7c4d1db93631b4c73db50426525`](https://github.com/wso2/identity-apps/commit/84aeb0b9b3edd7c4d1db93631b4c73db50426525), [`ccb0b6b1e6bc018a9dcea67ab2aa1f6856971578`](https://github.com/wso2/identity-apps/commit/ccb0b6b1e6bc018a9dcea67ab2aa1f6856971578), [`97b2bd85075f00752190f276e496f272177b13ba`](https://github.com/wso2/identity-apps/commit/97b2bd85075f00752190f276e496f272177b13ba)]:
  - @wso2is/admin.connections.v1@2.33.51
  - @wso2is/admin.core.v1@2.38.37
  - @wso2is/i18n@2.19.15
  - @wso2is/admin.authentication-flow-builder.v1@2.24.168
  - @wso2is/admin.identity-providers.v1@2.26.168
  - @wso2is/admin.feature-gate.v1@1.4.168
  - @wso2is/admin.extensions.v1@2.36.93
  - @wso2is/core@2.6.4
  - @wso2is/admin.users.v1@2.30.78
  - @wso2is/admin.organizations.v1@2.26.168
  - @wso2is/admin.roles.v2@2.27.112
  - @wso2is/admin.api-resources.v2@2.25.168
  - @wso2is/admin.application-templates.v1@1.4.168
  - @wso2is/admin.branding.v1@2.28.25
  - @wso2is/admin.claims.v1@2.27.78
  - @wso2is/admin.console-settings.v1@2.25.168
  - @wso2is/admin.impersonation.v1@1.6.168
  - @wso2is/admin.login-flow.ai.v1@2.27.63
  - @wso2is/admin.oidc-scopes.v1@2.25.168
  - @wso2is/admin.secrets.v1@2.25.168
  - @wso2is/admin.server-configurations.v1@2.32.93
  - @wso2is/admin.template-core.v1@1.5.122
  - @wso2is/admin.userstores.v1@2.26.127
  - @wso2is/admin.wsfed-configuration.v1@2.25.168
  - @wso2is/admin.authorization.v1@2.25.73
  - @wso2is/access-control@3.3.18
  - @wso2is/form@2.6.31
  - @wso2is/forms@2.3.20
  - @wso2is/react-components@2.9.9

## 2.31.15

### Patch Changes

- Updated dependencies [[`28ce00c62618b523387d3b81812903b4028db804`](https://github.com/wso2/identity-apps/commit/28ce00c62618b523387d3b81812903b4028db804), [`dc82f34bd265ad68d8ddaeb857e91eccafe25c4f`](https://github.com/wso2/identity-apps/commit/dc82f34bd265ad68d8ddaeb857e91eccafe25c4f)]:
  - @wso2is/admin.claims.v1@2.27.77
  - @wso2is/i18n@2.19.14
  - @wso2is/admin.users.v1@2.30.77
  - @wso2is/admin.connections.v1@2.33.50
  - @wso2is/admin.core.v1@2.38.36
  - @wso2is/admin.extensions.v1@2.36.92
  - @wso2is/admin.identity-providers.v1@2.26.167
  - @wso2is/admin.login-flow.ai.v1@2.27.62
  - @wso2is/admin.oidc-scopes.v1@2.25.167
  - @wso2is/admin.authorization.v1@2.25.72
  - @wso2is/admin.branding.v1@2.28.24
  - @wso2is/admin.console-settings.v1@2.25.167
  - @wso2is/admin.impersonation.v1@1.6.167
  - @wso2is/admin.organizations.v1@2.26.167
  - @wso2is/admin.roles.v2@2.27.111
  - @wso2is/admin.secrets.v1@2.25.167
  - @wso2is/admin.server-configurations.v1@2.32.92
  - @wso2is/admin.userstores.v1@2.26.126
  - @wso2is/admin.wsfed-configuration.v1@2.25.167
  - @wso2is/admin.application-templates.v1@1.4.167
  - @wso2is/admin.authentication-flow-builder.v1@2.24.167
  - @wso2is/admin.api-resources.v2@2.25.167
  - @wso2is/admin.feature-gate.v1@1.4.167
  - @wso2is/admin.template-core.v1@1.5.121

## 2.31.14

### Patch Changes

- Updated dependencies [[`6a3ae944300cccc0dab91705b4a077fc43c983da`](https://github.com/wso2/identity-apps/commit/6a3ae944300cccc0dab91705b4a077fc43c983da), [`e324a36fca92e7d5226a5d7471652509f86f1c47`](https://github.com/wso2/identity-apps/commit/e324a36fca92e7d5226a5d7471652509f86f1c47)]:
  - @wso2is/admin.roles.v2@2.27.110
  - @wso2is/admin.users.v1@2.30.76
  - @wso2is/admin.connections.v1@2.33.49
  - @wso2is/admin.console-settings.v1@2.25.166
  - @wso2is/admin.core.v1@2.38.35
  - @wso2is/admin.extensions.v1@2.36.91
  - @wso2is/admin.identity-providers.v1@2.26.166
  - @wso2is/admin.organizations.v1@2.26.166
  - @wso2is/admin.claims.v1@2.27.76
  - @wso2is/admin.server-configurations.v1@2.32.91
  - @wso2is/admin.application-templates.v1@1.4.166
  - @wso2is/admin.authentication-flow-builder.v1@2.24.166
  - @wso2is/admin.login-flow.ai.v1@2.27.61
  - @wso2is/admin.oidc-scopes.v1@2.25.166
  - @wso2is/admin.api-resources.v2@2.25.166
  - @wso2is/admin.branding.v1@2.28.23
  - @wso2is/admin.feature-gate.v1@1.4.166
  - @wso2is/admin.impersonation.v1@1.6.166
  - @wso2is/admin.secrets.v1@2.25.166
  - @wso2is/admin.template-core.v1@1.5.120
  - @wso2is/admin.userstores.v1@2.26.125
  - @wso2is/admin.wsfed-configuration.v1@2.25.166

## 2.31.13

### Patch Changes

- Updated dependencies [[`b2bc8174427f9f5f549f53eba586a30633226e80`](https://github.com/wso2/identity-apps/commit/b2bc8174427f9f5f549f53eba586a30633226e80), [`5df48682c36c54efb1142b9e4a254b5cd94e44a6`](https://github.com/wso2/identity-apps/commit/5df48682c36c54efb1142b9e4a254b5cd94e44a6), [`1e3945672189e694468cba5dc932f95c3ef8a16e`](https://github.com/wso2/identity-apps/commit/1e3945672189e694468cba5dc932f95c3ef8a16e)]:
  - @wso2is/admin.connections.v1@2.33.48
  - @wso2is/i18n@2.19.13
  - @wso2is/admin.users.v1@2.30.75
  - @wso2is/admin.core.v1@2.38.34
  - @wso2is/admin.authentication-flow-builder.v1@2.24.165
  - @wso2is/admin.extensions.v1@2.36.90
  - @wso2is/admin.identity-providers.v1@2.26.165
  - @wso2is/admin.organizations.v1@2.26.165
  - @wso2is/admin.roles.v2@2.27.109
  - @wso2is/admin.authorization.v1@2.25.71
  - @wso2is/admin.branding.v1@2.28.22
  - @wso2is/admin.claims.v1@2.27.75
  - @wso2is/admin.console-settings.v1@2.25.165
  - @wso2is/admin.impersonation.v1@1.6.165
  - @wso2is/admin.login-flow.ai.v1@2.27.60
  - @wso2is/admin.oidc-scopes.v1@2.25.165
  - @wso2is/admin.secrets.v1@2.25.165
  - @wso2is/admin.server-configurations.v1@2.32.90
  - @wso2is/admin.userstores.v1@2.26.124
  - @wso2is/admin.wsfed-configuration.v1@2.25.165
  - @wso2is/admin.api-resources.v2@2.25.165
  - @wso2is/admin.application-templates.v1@1.4.165
  - @wso2is/admin.feature-gate.v1@1.4.165
  - @wso2is/admin.template-core.v1@1.5.119

## 2.31.12

### Patch Changes

- Updated dependencies [[`f035717c13b4f7b38d903cfc571e7c73129aaf20`](https://github.com/wso2/identity-apps/commit/f035717c13b4f7b38d903cfc571e7c73129aaf20), [`38bc5ca0574d1632ffb432b198fc80596a8fe472`](https://github.com/wso2/identity-apps/commit/38bc5ca0574d1632ffb432b198fc80596a8fe472)]:
  - @wso2is/form@2.6.30
  - @wso2is/admin.organizations.v1@2.26.164
  - @wso2is/admin.core.v1@2.38.33
  - @wso2is/admin.api-resources.v2@2.25.164
  - @wso2is/admin.authorization.v1@2.25.70
  - @wso2is/admin.branding.v1@2.28.21
  - @wso2is/admin.claims.v1@2.27.74
  - @wso2is/admin.connections.v1@2.33.47
  - @wso2is/admin.console-settings.v1@2.25.164
  - @wso2is/admin.extensions.v1@2.36.89
  - @wso2is/admin.identity-providers.v1@2.26.164
  - @wso2is/admin.impersonation.v1@1.6.164
  - @wso2is/admin.login-flow.ai.v1@2.27.59
  - @wso2is/admin.oidc-scopes.v1@2.25.164
  - @wso2is/admin.roles.v2@2.27.108
  - @wso2is/admin.secrets.v1@2.25.164
  - @wso2is/admin.server-configurations.v1@2.32.89
  - @wso2is/admin.users.v1@2.30.74
  - @wso2is/admin.userstores.v1@2.26.123
  - @wso2is/admin.wsfed-configuration.v1@2.25.164
  - @wso2is/admin.authentication-flow-builder.v1@2.24.164
  - @wso2is/admin.feature-gate.v1@1.4.164
  - @wso2is/admin.application-templates.v1@1.4.164
  - @wso2is/admin.template-core.v1@1.5.118

## 2.31.11

### Patch Changes

- Updated dependencies [[`7262137d3207877ea593c9b95db6bda098e41702`](https://github.com/wso2/identity-apps/commit/7262137d3207877ea593c9b95db6bda098e41702)]:
  - @wso2is/admin.claims.v1@2.27.73
  - @wso2is/admin.core.v1@2.38.32
  - @wso2is/admin.connections.v1@2.33.46
  - @wso2is/admin.extensions.v1@2.36.88
  - @wso2is/admin.identity-providers.v1@2.26.163
  - @wso2is/admin.login-flow.ai.v1@2.27.58
  - @wso2is/admin.oidc-scopes.v1@2.25.163
  - @wso2is/admin.users.v1@2.30.73
  - @wso2is/admin.api-resources.v2@2.25.163
  - @wso2is/admin.application-templates.v1@1.4.163
  - @wso2is/admin.authentication-flow-builder.v1@2.24.163
  - @wso2is/admin.branding.v1@2.28.20
  - @wso2is/admin.console-settings.v1@2.25.163
  - @wso2is/admin.feature-gate.v1@1.4.163
  - @wso2is/admin.impersonation.v1@1.6.163
  - @wso2is/admin.organizations.v1@2.26.163
  - @wso2is/admin.roles.v2@2.27.107
  - @wso2is/admin.secrets.v1@2.25.163
  - @wso2is/admin.server-configurations.v1@2.32.88
  - @wso2is/admin.template-core.v1@1.5.117
  - @wso2is/admin.userstores.v1@2.26.122
  - @wso2is/admin.wsfed-configuration.v1@2.25.163

## 2.31.10

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.38.31
  - @wso2is/admin.extensions.v1@2.36.87
  - @wso2is/admin.organizations.v1@2.26.162
  - @wso2is/admin.users.v1@2.30.72
  - @wso2is/admin.console-settings.v1@2.25.162
  - @wso2is/admin.api-resources.v2@2.25.162
  - @wso2is/admin.application-templates.v1@1.4.162
  - @wso2is/admin.authentication-flow-builder.v1@2.24.162
  - @wso2is/admin.branding.v1@2.28.19
  - @wso2is/admin.claims.v1@2.27.72
  - @wso2is/admin.connections.v1@2.33.45
  - @wso2is/admin.feature-gate.v1@1.4.162
  - @wso2is/admin.identity-providers.v1@2.26.162
  - @wso2is/admin.impersonation.v1@1.6.162
  - @wso2is/admin.login-flow.ai.v1@2.27.57
  - @wso2is/admin.oidc-scopes.v1@2.25.162
  - @wso2is/admin.roles.v2@2.27.106
  - @wso2is/admin.secrets.v1@2.25.162
  - @wso2is/admin.server-configurations.v1@2.32.87
  - @wso2is/admin.template-core.v1@1.5.116
  - @wso2is/admin.userstores.v1@2.26.121
  - @wso2is/admin.wsfed-configuration.v1@2.25.162

## 2.31.9

### Patch Changes

- Updated dependencies [[`e657fb2c52925745bbe1b72e8ee2c123c2892d6d`](https://github.com/wso2/identity-apps/commit/e657fb2c52925745bbe1b72e8ee2c123c2892d6d), [`f87912f707015c530d64ec344f20433f6e0fa485`](https://github.com/wso2/identity-apps/commit/f87912f707015c530d64ec344f20433f6e0fa485), [`8a064729c69eb10c3768848370f98998ced18760`](https://github.com/wso2/identity-apps/commit/8a064729c69eb10c3768848370f98998ced18760), [`86cfa121e7a18a2d095eea97a42188c0afb378eb`](https://github.com/wso2/identity-apps/commit/86cfa121e7a18a2d095eea97a42188c0afb378eb)]:
  - @wso2is/admin.identity-providers.v1@2.26.161
  - @wso2is/admin.users.v1@2.30.71
  - @wso2is/i18n@2.19.12
  - @wso2is/admin.branding.v1@2.28.18
  - @wso2is/admin.userstores.v1@2.26.120
  - @wso2is/admin.authentication-flow-builder.v1@2.24.161
  - @wso2is/admin.connections.v1@2.33.44
  - @wso2is/admin.console-settings.v1@2.25.161
  - @wso2is/admin.core.v1@2.38.30
  - @wso2is/admin.extensions.v1@2.36.86
  - @wso2is/admin.login-flow.ai.v1@2.27.56
  - @wso2is/admin.organizations.v1@2.26.161
  - @wso2is/admin.roles.v2@2.27.105
  - @wso2is/admin.server-configurations.v1@2.32.86
  - @wso2is/admin.claims.v1@2.27.71
  - @wso2is/admin.authorization.v1@2.25.69
  - @wso2is/admin.impersonation.v1@1.6.161
  - @wso2is/admin.oidc-scopes.v1@2.25.161
  - @wso2is/admin.secrets.v1@2.25.161
  - @wso2is/admin.wsfed-configuration.v1@2.25.161
  - @wso2is/admin.application-templates.v1@1.4.161
  - @wso2is/admin.api-resources.v2@2.25.161
  - @wso2is/admin.feature-gate.v1@1.4.161
  - @wso2is/admin.template-core.v1@1.5.115

## 2.31.8

### Patch Changes

- Updated dependencies [[`36ddeaa0617e495a35379ee5012f109082c5f511`](https://github.com/wso2/identity-apps/commit/36ddeaa0617e495a35379ee5012f109082c5f511)]:
  - @wso2is/admin.extensions.v1@2.36.85
  - @wso2is/admin.core.v1@2.38.29
  - @wso2is/i18n@2.19.11
  - @wso2is/admin.authentication-flow-builder.v1@2.24.160
  - @wso2is/admin.branding.v1@2.28.17
  - @wso2is/admin.claims.v1@2.27.70
  - @wso2is/admin.connections.v1@2.33.43
  - @wso2is/admin.console-settings.v1@2.25.160
  - @wso2is/admin.identity-providers.v1@2.26.160
  - @wso2is/admin.organizations.v1@2.26.160
  - @wso2is/admin.roles.v2@2.27.104
  - @wso2is/admin.server-configurations.v1@2.32.85
  - @wso2is/admin.users.v1@2.30.70
  - @wso2is/admin.userstores.v1@2.26.119
  - @wso2is/admin.api-resources.v2@2.25.160
  - @wso2is/admin.application-templates.v1@1.4.160
  - @wso2is/admin.feature-gate.v1@1.4.160
  - @wso2is/admin.impersonation.v1@1.6.160
  - @wso2is/admin.login-flow.ai.v1@2.27.55
  - @wso2is/admin.oidc-scopes.v1@2.25.160
  - @wso2is/admin.secrets.v1@2.25.160
  - @wso2is/admin.template-core.v1@1.5.114
  - @wso2is/admin.wsfed-configuration.v1@2.25.160
  - @wso2is/admin.authorization.v1@2.25.68

## 2.31.7

### Patch Changes

- Updated dependencies [[`8ea185581ad4b70ba73c68122ff1a45937e711f4`](https://github.com/wso2/identity-apps/commit/8ea185581ad4b70ba73c68122ff1a45937e711f4), [`628096fff888d075a1d374acb9e9c242e280e683`](https://github.com/wso2/identity-apps/commit/628096fff888d075a1d374acb9e9c242e280e683), [`0aa4f0fd6251b9a48a3ce6d6c2b6e66ebf1b90e8`](https://github.com/wso2/identity-apps/commit/0aa4f0fd6251b9a48a3ce6d6c2b6e66ebf1b90e8)]:
  - @wso2is/admin.console-settings.v1@2.25.159
  - @wso2is/admin.connections.v1@2.33.42
  - @wso2is/admin.userstores.v1@2.26.118
  - @wso2is/admin.users.v1@2.30.69
  - @wso2is/admin.core.v1@2.38.28
  - @wso2is/admin.authentication-flow-builder.v1@2.24.159
  - @wso2is/admin.extensions.v1@2.36.84
  - @wso2is/admin.identity-providers.v1@2.26.159
  - @wso2is/admin.organizations.v1@2.26.159
  - @wso2is/admin.roles.v2@2.27.103
  - @wso2is/admin.claims.v1@2.27.69
  - @wso2is/admin.server-configurations.v1@2.32.84
  - @wso2is/admin.application-templates.v1@1.4.159
  - @wso2is/admin.login-flow.ai.v1@2.27.54
  - @wso2is/admin.oidc-scopes.v1@2.25.159
  - @wso2is/admin.api-resources.v2@2.25.159
  - @wso2is/admin.branding.v1@2.28.16
  - @wso2is/admin.feature-gate.v1@1.4.159
  - @wso2is/admin.impersonation.v1@1.6.159
  - @wso2is/admin.secrets.v1@2.25.159
  - @wso2is/admin.template-core.v1@1.5.113
  - @wso2is/admin.wsfed-configuration.v1@2.25.159

## 2.31.6

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.38.27
  - @wso2is/admin.api-resources.v2@2.25.158
  - @wso2is/admin.application-templates.v1@1.4.158
  - @wso2is/admin.authentication-flow-builder.v1@2.24.158
  - @wso2is/admin.branding.v1@2.28.15
  - @wso2is/admin.claims.v1@2.27.68
  - @wso2is/admin.connections.v1@2.33.41
  - @wso2is/admin.console-settings.v1@2.25.158
  - @wso2is/admin.extensions.v1@2.36.83
  - @wso2is/admin.feature-gate.v1@1.4.158
  - @wso2is/admin.identity-providers.v1@2.26.158
  - @wso2is/admin.impersonation.v1@1.6.158
  - @wso2is/admin.login-flow.ai.v1@2.27.53
  - @wso2is/admin.oidc-scopes.v1@2.25.158
  - @wso2is/admin.organizations.v1@2.26.158
  - @wso2is/admin.roles.v2@2.27.102
  - @wso2is/admin.secrets.v1@2.25.158
  - @wso2is/admin.server-configurations.v1@2.32.83
  - @wso2is/admin.template-core.v1@1.5.112
  - @wso2is/admin.users.v1@2.30.68
  - @wso2is/admin.userstores.v1@2.26.117
  - @wso2is/admin.wsfed-configuration.v1@2.25.158

## 2.31.5

### Patch Changes

- Updated dependencies [[`500f38bbec7b24a76e01fd7ce051be691cad77e1`](https://github.com/wso2/identity-apps/commit/500f38bbec7b24a76e01fd7ce051be691cad77e1)]:
  - @wso2is/admin.connections.v1@2.33.40
  - @wso2is/admin.authentication-flow-builder.v1@2.24.157
  - @wso2is/admin.core.v1@2.38.26
  - @wso2is/admin.extensions.v1@2.36.82
  - @wso2is/admin.identity-providers.v1@2.26.157
  - @wso2is/admin.organizations.v1@2.26.157
  - @wso2is/admin.roles.v2@2.27.101
  - @wso2is/admin.application-templates.v1@1.4.157
  - @wso2is/admin.console-settings.v1@2.25.157
  - @wso2is/admin.login-flow.ai.v1@2.27.52
  - @wso2is/admin.oidc-scopes.v1@2.25.157
  - @wso2is/admin.api-resources.v2@2.25.157
  - @wso2is/admin.branding.v1@2.28.14
  - @wso2is/admin.claims.v1@2.27.67
  - @wso2is/admin.feature-gate.v1@1.4.157
  - @wso2is/admin.impersonation.v1@1.6.157
  - @wso2is/admin.secrets.v1@2.25.157
  - @wso2is/admin.server-configurations.v1@2.32.82
  - @wso2is/admin.template-core.v1@1.5.111
  - @wso2is/admin.users.v1@2.30.67
  - @wso2is/admin.userstores.v1@2.26.116
  - @wso2is/admin.wsfed-configuration.v1@2.25.157

## 2.31.4

### Patch Changes

- Updated dependencies [[`968a51fa1d33112f4c40e65f3dd2e3a7576dae35`](https://github.com/wso2/identity-apps/commit/968a51fa1d33112f4c40e65f3dd2e3a7576dae35)]:
  - @wso2is/admin.authentication-flow-builder.v1@2.24.156
  - @wso2is/admin.identity-providers.v1@2.26.156
  - @wso2is/admin.connections.v1@2.33.39
  - @wso2is/i18n@2.19.10
  - @wso2is/admin.console-settings.v1@2.25.156
  - @wso2is/admin.core.v1@2.38.25
  - @wso2is/admin.extensions.v1@2.36.81
  - @wso2is/admin.login-flow.ai.v1@2.27.51
  - @wso2is/admin.organizations.v1@2.26.156
  - @wso2is/admin.roles.v2@2.27.100
  - @wso2is/admin.server-configurations.v1@2.32.81
  - @wso2is/admin.users.v1@2.30.66
  - @wso2is/admin.authorization.v1@2.25.67
  - @wso2is/admin.branding.v1@2.28.13
  - @wso2is/admin.claims.v1@2.27.66
  - @wso2is/admin.impersonation.v1@1.6.156
  - @wso2is/admin.oidc-scopes.v1@2.25.156
  - @wso2is/admin.secrets.v1@2.25.156
  - @wso2is/admin.userstores.v1@2.26.115
  - @wso2is/admin.wsfed-configuration.v1@2.25.156
  - @wso2is/react-components@2.9.8
  - @wso2is/admin.application-templates.v1@1.4.156
  - @wso2is/admin.api-resources.v2@2.25.156
  - @wso2is/admin.feature-gate.v1@1.4.156
  - @wso2is/admin.template-core.v1@1.5.110
  - @wso2is/form@2.6.29

## 2.31.3

### Patch Changes

- [#7567](https://github.com/wso2/identity-apps/pull/7567) [`fd3ca709e6182de5b74d1b49a2312c0154de6f4e`](https://github.com/wso2/identity-apps/commit/fd3ca709e6182de5b74d1b49a2312c0154de6f4e) Thanks [@Shenali-SJ](https://github.com/Shenali-SJ)! - Update Custom Authenticator Content in Application Edit Login Flow

- Updated dependencies [[`fd3ca709e6182de5b74d1b49a2312c0154de6f4e`](https://github.com/wso2/identity-apps/commit/fd3ca709e6182de5b74d1b49a2312c0154de6f4e), [`d87d3a73019a4ea92ea9f4107cd88c72138f6ca9`](https://github.com/wso2/identity-apps/commit/d87d3a73019a4ea92ea9f4107cd88c72138f6ca9)]:
  - @wso2is/admin.authentication-flow-builder.v1@2.24.155
  - @wso2is/admin.identity-providers.v1@2.26.155
  - @wso2is/admin.connections.v1@2.33.38
  - @wso2is/admin.console-settings.v1@2.25.155
  - @wso2is/admin.core.v1@2.38.24
  - @wso2is/admin.extensions.v1@2.36.80
  - @wso2is/admin.login-flow.ai.v1@2.27.50
  - @wso2is/admin.organizations.v1@2.26.155
  - @wso2is/admin.roles.v2@2.27.99
  - @wso2is/admin.server-configurations.v1@2.32.80
  - @wso2is/admin.users.v1@2.30.65
  - @wso2is/admin.application-templates.v1@1.4.155
  - @wso2is/admin.oidc-scopes.v1@2.25.155
  - @wso2is/admin.api-resources.v2@2.25.155
  - @wso2is/admin.branding.v1@2.28.12
  - @wso2is/admin.claims.v1@2.27.65
  - @wso2is/admin.feature-gate.v1@1.4.155
  - @wso2is/admin.impersonation.v1@1.6.155
  - @wso2is/admin.secrets.v1@2.25.155
  - @wso2is/admin.template-core.v1@1.5.109
  - @wso2is/admin.userstores.v1@2.26.114
  - @wso2is/admin.wsfed-configuration.v1@2.25.155

## 2.31.2

### Patch Changes

- Updated dependencies [[`1fcc6b498d66115c4ecada2fb204e9aa02b4f902`](https://github.com/wso2/identity-apps/commit/1fcc6b498d66115c4ecada2fb204e9aa02b4f902), [`b041a8138ec334f5b8ca43759811aef2701b4fef`](https://github.com/wso2/identity-apps/commit/b041a8138ec334f5b8ca43759811aef2701b4fef)]:
  - @wso2is/admin.organizations.v1@2.26.154
  - @wso2is/admin.extensions.v1@2.36.79
  - @wso2is/admin.roles.v2@2.27.98
  - @wso2is/admin.api-resources.v2@2.25.154
  - @wso2is/admin.authentication-flow-builder.v1@2.24.154
  - @wso2is/admin.branding.v1@2.28.11
  - @wso2is/admin.claims.v1@2.27.64
  - @wso2is/admin.connections.v1@2.33.37
  - @wso2is/admin.console-settings.v1@2.25.154
  - @wso2is/admin.core.v1@2.38.23
  - @wso2is/admin.feature-gate.v1@1.4.154
  - @wso2is/admin.identity-providers.v1@2.26.154
  - @wso2is/admin.login-flow.ai.v1@2.27.49
  - @wso2is/admin.server-configurations.v1@2.32.79
  - @wso2is/admin.users.v1@2.30.64
  - @wso2is/admin.userstores.v1@2.26.113
  - @wso2is/admin.application-templates.v1@1.4.154
  - @wso2is/admin.oidc-scopes.v1@2.25.154
  - @wso2is/admin.impersonation.v1@1.6.154
  - @wso2is/admin.secrets.v1@2.25.154
  - @wso2is/admin.template-core.v1@1.5.108
  - @wso2is/admin.wsfed-configuration.v1@2.25.154

## 2.31.1

### Patch Changes

- Updated dependencies [[`c1c517a789ccef7f8ce198bf61f4b49a43e83643`](https://github.com/wso2/identity-apps/commit/c1c517a789ccef7f8ce198bf61f4b49a43e83643)]:
  - @wso2is/admin.server-configurations.v1@2.32.78
  - @wso2is/admin.authentication-flow-builder.v1@2.24.153
  - @wso2is/admin.branding.v1@2.28.10
  - @wso2is/admin.claims.v1@2.27.63
  - @wso2is/admin.console-settings.v1@2.25.153
  - @wso2is/admin.core.v1@2.38.22
  - @wso2is/admin.extensions.v1@2.36.78
  - @wso2is/admin.identity-providers.v1@2.26.153
  - @wso2is/admin.impersonation.v1@1.6.153
  - @wso2is/admin.roles.v2@2.27.97
  - @wso2is/admin.users.v1@2.30.63
  - @wso2is/admin.application-templates.v1@1.4.153
  - @wso2is/admin.connections.v1@2.33.36
  - @wso2is/admin.login-flow.ai.v1@2.27.48
  - @wso2is/admin.oidc-scopes.v1@2.25.153
  - @wso2is/admin.organizations.v1@2.26.153
  - @wso2is/admin.api-resources.v2@2.25.153
  - @wso2is/admin.feature-gate.v1@1.4.153
  - @wso2is/admin.secrets.v1@2.25.153
  - @wso2is/admin.template-core.v1@1.5.107
  - @wso2is/admin.userstores.v1@2.26.112
  - @wso2is/admin.wsfed-configuration.v1@2.25.153

## 2.31.0

### Minor Changes

- [#7549](https://github.com/wso2/identity-apps/pull/7549) [`ac5462d1d31e99e66511f1288f5d0d9227e848c8`](https://github.com/wso2/identity-apps/commit/ac5462d1d31e99e66511f1288f5d0d9227e848c8) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Implement UI changes for the SAML attribute name format

### Patch Changes

- Updated dependencies [[`ac5462d1d31e99e66511f1288f5d0d9227e848c8`](https://github.com/wso2/identity-apps/commit/ac5462d1d31e99e66511f1288f5d0d9227e848c8)]:
  - @wso2is/i18n@2.19.9
  - @wso2is/admin.application-templates.v1@1.4.152
  - @wso2is/admin.authentication-flow-builder.v1@2.24.152
  - @wso2is/admin.connections.v1@2.33.35
  - @wso2is/admin.console-settings.v1@2.25.152
  - @wso2is/admin.core.v1@2.38.21
  - @wso2is/admin.extensions.v1@2.36.77
  - @wso2is/admin.identity-providers.v1@2.26.152
  - @wso2is/admin.login-flow.ai.v1@2.27.47
  - @wso2is/admin.oidc-scopes.v1@2.25.152
  - @wso2is/admin.organizations.v1@2.26.152
  - @wso2is/admin.roles.v2@2.27.96
  - @wso2is/admin.authorization.v1@2.25.66
  - @wso2is/admin.branding.v1@2.28.9
  - @wso2is/admin.claims.v1@2.27.62
  - @wso2is/admin.impersonation.v1@1.6.152
  - @wso2is/admin.secrets.v1@2.25.152
  - @wso2is/admin.server-configurations.v1@2.32.77
  - @wso2is/admin.users.v1@2.30.62
  - @wso2is/admin.userstores.v1@2.26.111
  - @wso2is/admin.wsfed-configuration.v1@2.25.152
  - @wso2is/admin.api-resources.v2@2.25.152
  - @wso2is/admin.feature-gate.v1@1.4.152
  - @wso2is/admin.template-core.v1@1.5.106

## 2.30.151

### Patch Changes

- [#7481](https://github.com/wso2/identity-apps/pull/7481) [`e998183d32ddfd3cf05e77e72426a0b1d76895c8`](https://github.com/wso2/identity-apps/commit/e998183d32ddfd3cf05e77e72426a0b1d76895c8) Thanks [@Shenali-SJ](https://github.com/Shenali-SJ)! - Add Support for Connected Apps in Custom Local Authenticators

- Updated dependencies [[`e998183d32ddfd3cf05e77e72426a0b1d76895c8`](https://github.com/wso2/identity-apps/commit/e998183d32ddfd3cf05e77e72426a0b1d76895c8), [`8e418341bb2598088ac90ed7ef745319960834cb`](https://github.com/wso2/identity-apps/commit/8e418341bb2598088ac90ed7ef745319960834cb)]:
  - @wso2is/admin.connections.v1@2.33.34
  - @wso2is/admin.users.v1@2.30.61
  - @wso2is/admin.application-templates.v1@1.4.151
  - @wso2is/admin.authentication-flow-builder.v1@2.24.151
  - @wso2is/admin.console-settings.v1@2.25.151
  - @wso2is/admin.core.v1@2.38.20
  - @wso2is/admin.extensions.v1@2.36.76
  - @wso2is/admin.identity-providers.v1@2.26.151
  - @wso2is/admin.login-flow.ai.v1@2.27.46
  - @wso2is/admin.oidc-scopes.v1@2.25.151
  - @wso2is/admin.organizations.v1@2.26.151
  - @wso2is/admin.roles.v2@2.27.95
  - @wso2is/admin.claims.v1@2.27.61
  - @wso2is/admin.server-configurations.v1@2.32.76
  - @wso2is/admin.api-resources.v2@2.25.151
  - @wso2is/admin.branding.v1@2.28.8
  - @wso2is/admin.feature-gate.v1@1.4.151
  - @wso2is/admin.impersonation.v1@1.6.151
  - @wso2is/admin.secrets.v1@2.25.151
  - @wso2is/admin.template-core.v1@1.5.105
  - @wso2is/admin.userstores.v1@2.26.110
  - @wso2is/admin.wsfed-configuration.v1@2.25.151

## 2.30.150

### Patch Changes

- Updated dependencies [[`9959872b4af362b4d778edff0801e44eef29b86e`](https://github.com/wso2/identity-apps/commit/9959872b4af362b4d778edff0801e44eef29b86e), [`1e74483bdbff3abefae2187661d4d98640fc5479`](https://github.com/wso2/identity-apps/commit/1e74483bdbff3abefae2187661d4d98640fc5479)]:
  - @wso2is/admin.connections.v1@2.33.33
  - @wso2is/i18n@2.19.8
  - @wso2is/admin.authentication-flow-builder.v1@2.24.150
  - @wso2is/admin.identity-providers.v1@2.26.150
  - @wso2is/admin.core.v1@2.38.19
  - @wso2is/admin.extensions.v1@2.36.75
  - @wso2is/admin.organizations.v1@2.26.150
  - @wso2is/admin.roles.v2@2.27.94
  - @wso2is/admin.authorization.v1@2.25.65
  - @wso2is/admin.branding.v1@2.28.7
  - @wso2is/admin.claims.v1@2.27.60
  - @wso2is/admin.console-settings.v1@2.25.150
  - @wso2is/admin.impersonation.v1@1.6.150
  - @wso2is/admin.login-flow.ai.v1@2.27.45
  - @wso2is/admin.oidc-scopes.v1@2.25.150
  - @wso2is/admin.secrets.v1@2.25.150
  - @wso2is/admin.server-configurations.v1@2.32.75
  - @wso2is/admin.users.v1@2.30.60
  - @wso2is/admin.userstores.v1@2.26.109
  - @wso2is/admin.wsfed-configuration.v1@2.25.150
  - @wso2is/admin.application-templates.v1@1.4.150
  - @wso2is/admin.api-resources.v2@2.25.150
  - @wso2is/admin.feature-gate.v1@1.4.150
  - @wso2is/admin.template-core.v1@1.5.104

## 2.30.149

### Patch Changes

- Updated dependencies [[`622d3517b93aedd535d531eb579977a57fe36763`](https://github.com/wso2/identity-apps/commit/622d3517b93aedd535d531eb579977a57fe36763)]:
  - @wso2is/admin.console-settings.v1@2.25.149
  - @wso2is/admin.connections.v1@2.33.32
  - @wso2is/admin.core.v1@2.38.18
  - @wso2is/admin.application-templates.v1@1.4.149
  - @wso2is/admin.authentication-flow-builder.v1@2.24.149
  - @wso2is/admin.extensions.v1@2.36.74
  - @wso2is/admin.identity-providers.v1@2.26.149
  - @wso2is/admin.login-flow.ai.v1@2.27.44
  - @wso2is/admin.oidc-scopes.v1@2.25.149
  - @wso2is/admin.organizations.v1@2.26.149
  - @wso2is/admin.roles.v2@2.27.93
  - @wso2is/admin.api-resources.v2@2.25.149
  - @wso2is/admin.branding.v1@2.28.6
  - @wso2is/admin.claims.v1@2.27.59
  - @wso2is/admin.feature-gate.v1@1.4.149
  - @wso2is/admin.impersonation.v1@1.6.149
  - @wso2is/admin.secrets.v1@2.25.149
  - @wso2is/admin.server-configurations.v1@2.32.74
  - @wso2is/admin.template-core.v1@1.5.103
  - @wso2is/admin.users.v1@2.30.59
  - @wso2is/admin.userstores.v1@2.26.108
  - @wso2is/admin.wsfed-configuration.v1@2.25.149

## 2.30.148

### Patch Changes

- [#7547](https://github.com/wso2/identity-apps/pull/7547) [`25472cb2e3404df1f97bfcadb50740ca5af8a951`](https://github.com/wso2/identity-apps/commit/25472cb2e3404df1f97bfcadb50740ca5af8a951) Thanks [@brionmario](https://github.com/brionmario)! - - Bump `@oxygen-ui` version.
  - Fix https://github.com/wso2/product-is/issues/22470
  - Fix https://github.com/wso2/product-is/issues/22471
- Updated dependencies [[`8cebca0336f5769f65fda60960b78d8404049301`](https://github.com/wso2/identity-apps/commit/8cebca0336f5769f65fda60960b78d8404049301), [`80a7be95880da49d6096695bb16ac2bb62efabcd`](https://github.com/wso2/identity-apps/commit/80a7be95880da49d6096695bb16ac2bb62efabcd), [`2d217e1db4e15705aff2c18a68fcb8e51f4db319`](https://github.com/wso2/identity-apps/commit/2d217e1db4e15705aff2c18a68fcb8e51f4db319), [`25472cb2e3404df1f97bfcadb50740ca5af8a951`](https://github.com/wso2/identity-apps/commit/25472cb2e3404df1f97bfcadb50740ca5af8a951)]:
  - @wso2is/react-components@2.9.7
  - @wso2is/core@2.6.3
  - @wso2is/admin.roles.v2@2.27.92
  - @wso2is/i18n@2.19.7
  - @wso2is/admin.authentication-flow-builder.v1@2.24.148
  - @wso2is/admin.application-templates.v1@1.4.148
  - @wso2is/admin.server-configurations.v1@2.32.73
  - @wso2is/admin.wsfed-configuration.v1@2.25.148
  - @wso2is/admin.identity-providers.v1@2.26.148
  - @wso2is/admin.console-settings.v1@2.25.148
  - @wso2is/admin.api-resources.v2@2.25.148
  - @wso2is/admin.authorization.v1@2.25.64
  - @wso2is/admin.impersonation.v1@1.6.148
  - @wso2is/admin.login-flow.ai.v1@2.27.43
  - @wso2is/admin.organizations.v1@2.26.148
  - @wso2is/admin.template-core.v1@1.5.102
  - @wso2is/admin.feature-gate.v1@1.4.148
  - @wso2is/admin.connections.v1@2.33.31
  - @wso2is/admin.oidc-scopes.v1@2.25.148
  - @wso2is/admin.extensions.v1@2.36.73
  - @wso2is/admin.userstores.v1@2.26.107
  - @wso2is/admin.branding.v1@2.28.5
  - @wso2is/admin.secrets.v1@2.25.148
  - @wso2is/admin.claims.v1@2.27.58
  - @wso2is/admin.users.v1@2.30.58
  - @wso2is/admin.core.v1@2.38.17
  - @wso2is/form@2.6.28
  - @wso2is/access-control@3.3.17
  - @wso2is/forms@2.3.19

## 2.30.147

### Patch Changes

- Updated dependencies [[`253fc31ee468af168e95c7e22bfa180e71b409d8`](https://github.com/wso2/identity-apps/commit/253fc31ee468af168e95c7e22bfa180e71b409d8)]:
  - @wso2is/admin.server-configurations.v1@2.32.72
  - @wso2is/admin.authentication-flow-builder.v1@2.24.147
  - @wso2is/admin.branding.v1@2.28.4
  - @wso2is/admin.claims.v1@2.27.57
  - @wso2is/admin.console-settings.v1@2.25.147
  - @wso2is/admin.core.v1@2.38.16
  - @wso2is/admin.extensions.v1@2.36.72
  - @wso2is/admin.identity-providers.v1@2.26.147
  - @wso2is/admin.impersonation.v1@1.6.147
  - @wso2is/admin.roles.v2@2.27.91
  - @wso2is/admin.users.v1@2.30.57
  - @wso2is/admin.application-templates.v1@1.4.147
  - @wso2is/admin.connections.v1@2.33.30
  - @wso2is/admin.login-flow.ai.v1@2.27.42
  - @wso2is/admin.oidc-scopes.v1@2.25.147
  - @wso2is/admin.organizations.v1@2.26.147
  - @wso2is/admin.api-resources.v2@2.25.147
  - @wso2is/admin.feature-gate.v1@1.4.147
  - @wso2is/admin.secrets.v1@2.25.147
  - @wso2is/admin.template-core.v1@1.5.101
  - @wso2is/admin.userstores.v1@2.26.106
  - @wso2is/admin.wsfed-configuration.v1@2.25.147

## 2.30.146

### Patch Changes

- [#7539](https://github.com/wso2/identity-apps/pull/7539) [`5b00d6e9bdcc80090c6c525a66514931a987647f`](https://github.com/wso2/identity-apps/commit/5b00d6e9bdcc80090c6c525a66514931a987647f) Thanks [@NipuniBhagya](https://github.com/NipuniBhagya)! - Add access control for branding link in application edit page

- Updated dependencies [[`4a8f0320d82b3c2ed9f26473e0d950a74a6080a8`](https://github.com/wso2/identity-apps/commit/4a8f0320d82b3c2ed9f26473e0d950a74a6080a8), [`5b00d6e9bdcc80090c6c525a66514931a987647f`](https://github.com/wso2/identity-apps/commit/5b00d6e9bdcc80090c6c525a66514931a987647f), [`d1bb49ef3881a4569df6ff2c976a250bb886e091`](https://github.com/wso2/identity-apps/commit/d1bb49ef3881a4569df6ff2c976a250bb886e091), [`863e421af246486a4d00034666ff3d64c13f37ce`](https://github.com/wso2/identity-apps/commit/863e421af246486a4d00034666ff3d64c13f37ce), [`2f4f0b8075af344cacad3a264545170aa0a151d7`](https://github.com/wso2/identity-apps/commit/2f4f0b8075af344cacad3a264545170aa0a151d7), [`8156ef36ebc15563e88b42477a2ce40a936d7add`](https://github.com/wso2/identity-apps/commit/8156ef36ebc15563e88b42477a2ce40a936d7add), [`8161cc441a1cf598f59f50e26d55527a1eb07cc7`](https://github.com/wso2/identity-apps/commit/8161cc441a1cf598f59f50e26d55527a1eb07cc7), [`0d3ed8c3568d01f5f9b4858299025a917fec93c5`](https://github.com/wso2/identity-apps/commit/0d3ed8c3568d01f5f9b4858299025a917fec93c5)]:
  - @wso2is/admin.connections.v1@2.33.29
  - @wso2is/i18n@2.19.6
  - @wso2is/admin.branding.v1@2.28.3
  - @wso2is/admin.users.v1@2.30.56
  - @wso2is/admin.claims.v1@2.27.56
  - @wso2is/admin.server-configurations.v1@2.32.71
  - @wso2is/react-components@2.9.6
  - @wso2is/admin.core.v1@2.38.15
  - @wso2is/admin.authentication-flow-builder.v1@2.24.146
  - @wso2is/admin.extensions.v1@2.36.71
  - @wso2is/admin.identity-providers.v1@2.26.146
  - @wso2is/admin.organizations.v1@2.26.146
  - @wso2is/admin.roles.v2@2.27.90
  - @wso2is/admin.authorization.v1@2.25.63
  - @wso2is/admin.console-settings.v1@2.25.146
  - @wso2is/admin.impersonation.v1@1.6.146
  - @wso2is/admin.login-flow.ai.v1@2.27.41
  - @wso2is/admin.oidc-scopes.v1@2.25.146
  - @wso2is/admin.secrets.v1@2.25.146
  - @wso2is/admin.userstores.v1@2.26.105
  - @wso2is/admin.wsfed-configuration.v1@2.25.146
  - @wso2is/admin.application-templates.v1@1.4.146
  - @wso2is/admin.api-resources.v2@2.25.146
  - @wso2is/form@2.6.27
  - @wso2is/admin.feature-gate.v1@1.4.146
  - @wso2is/admin.template-core.v1@1.5.100

## 2.30.145

### Patch Changes

- [#7519](https://github.com/wso2/identity-apps/pull/7519) [`b4cba28321177f383170ac4bb7b4d75ce7ca404b`](https://github.com/wso2/identity-apps/commit/b4cba28321177f383170ac4bb7b4d75ce7ca404b) Thanks [@NipuniBhagya](https://github.com/NipuniBhagya)! - Improve AI feature banners

* [#7528](https://github.com/wso2/identity-apps/pull/7528) [`216c37f9ad942dbf25f33cf0edcb4b0995f3b350`](https://github.com/wso2/identity-apps/commit/216c37f9ad942dbf25f33cf0edcb4b0995f3b350) Thanks [@Yasasr1](https://github.com/Yasasr1)! - Enable shared access tab for ws-federation applications.

* Updated dependencies [[`b4cba28321177f383170ac4bb7b4d75ce7ca404b`](https://github.com/wso2/identity-apps/commit/b4cba28321177f383170ac4bb7b4d75ce7ca404b)]:
  - @wso2is/admin.feature-gate.v1@1.4.145
  - @wso2is/admin.login-flow.ai.v1@2.27.40
  - @wso2is/i18n@2.19.5
  - @wso2is/admin.application-templates.v1@1.4.145
  - @wso2is/admin.authentication-flow-builder.v1@2.24.145
  - @wso2is/admin.connections.v1@2.33.28
  - @wso2is/admin.console-settings.v1@2.25.145
  - @wso2is/admin.core.v1@2.38.14
  - @wso2is/admin.extensions.v1@2.36.70
  - @wso2is/admin.identity-providers.v1@2.26.145
  - @wso2is/admin.oidc-scopes.v1@2.25.145
  - @wso2is/admin.organizations.v1@2.26.145
  - @wso2is/admin.roles.v2@2.27.89
  - @wso2is/admin.branding.v1@2.28.2
  - @wso2is/admin.server-configurations.v1@2.32.70
  - @wso2is/admin.users.v1@2.30.55
  - @wso2is/admin.authorization.v1@2.25.62
  - @wso2is/admin.claims.v1@2.27.55
  - @wso2is/admin.impersonation.v1@1.6.145
  - @wso2is/admin.secrets.v1@2.25.145
  - @wso2is/admin.userstores.v1@2.26.104
  - @wso2is/admin.wsfed-configuration.v1@2.25.145
  - @wso2is/admin.api-resources.v2@2.25.145
  - @wso2is/admin.template-core.v1@1.5.99

## 2.30.144

### Patch Changes

- Updated dependencies [[`43ab5e89caf6862202104d13ecc45454c04c7fb0`](https://github.com/wso2/identity-apps/commit/43ab5e89caf6862202104d13ecc45454c04c7fb0)]:
  - @wso2is/admin.users.v1@2.30.54
  - @wso2is/forms@2.3.18
  - @wso2is/admin.claims.v1@2.27.54
  - @wso2is/admin.console-settings.v1@2.25.144
  - @wso2is/admin.core.v1@2.38.13
  - @wso2is/admin.extensions.v1@2.36.69
  - @wso2is/admin.organizations.v1@2.26.144
  - @wso2is/admin.roles.v2@2.27.88
  - @wso2is/admin.server-configurations.v1@2.32.69
  - @wso2is/admin.api-resources.v2@2.25.144
  - @wso2is/admin.authorization.v1@2.25.61
  - @wso2is/admin.branding.v1@2.28.1
  - @wso2is/admin.connections.v1@2.33.27
  - @wso2is/admin.identity-providers.v1@2.26.144
  - @wso2is/admin.impersonation.v1@1.6.144
  - @wso2is/admin.login-flow.ai.v1@2.27.39
  - @wso2is/admin.oidc-scopes.v1@2.25.144
  - @wso2is/admin.secrets.v1@2.25.144
  - @wso2is/admin.userstores.v1@2.26.103
  - @wso2is/admin.wsfed-configuration.v1@2.25.144
  - @wso2is/admin.application-templates.v1@1.4.144
  - @wso2is/admin.authentication-flow-builder.v1@2.24.144
  - @wso2is/admin.feature-gate.v1@1.4.144
  - @wso2is/admin.template-core.v1@1.5.98

## 2.30.143

### Patch Changes

- [#7521](https://github.com/wso2/identity-apps/pull/7521) [`cd117cf2ec84b7d54f6a4571151d8d13bdffaf53`](https://github.com/wso2/identity-apps/commit/cd117cf2ec84b7d54f6a4571151d8d13bdffaf53) Thanks [@ShanChathusanda93](https://github.com/ShanChathusanda93)! - hide app settings from sub orgs

* [#7123](https://github.com/wso2/identity-apps/pull/7123) [`0aca53b8d7f18b9d8488911500b86c7178eb9be6`](https://github.com/wso2/identity-apps/commit/0aca53b8d7f18b9d8488911500b86c7178eb9be6) Thanks [@sahandilshan](https://github.com/sahandilshan)! - Ingore regex pattern matching for inbound OAuth apps

* Updated dependencies [[`0aca53b8d7f18b9d8488911500b86c7178eb9be6`](https://github.com/wso2/identity-apps/commit/0aca53b8d7f18b9d8488911500b86c7178eb9be6), [`36688f8894c54be04e79e8d2f2c97ddba30f688d`](https://github.com/wso2/identity-apps/commit/36688f8894c54be04e79e8d2f2c97ddba30f688d), [`04be5207ce0c3539ae960f3417151baa3d5bcddd`](https://github.com/wso2/identity-apps/commit/04be5207ce0c3539ae960f3417151baa3d5bcddd)]:
  - @wso2is/react-components@2.9.5
  - @wso2is/core@2.6.2
  - @wso2is/admin.branding.v1@2.28.0
  - @wso2is/i18n@2.19.4
  - @wso2is/admin.connections.v1@2.33.26
  - @wso2is/admin.application-templates.v1@1.4.143
  - @wso2is/admin.authentication-flow-builder.v1@2.24.143
  - @wso2is/admin.console-settings.v1@2.25.143
  - @wso2is/admin.core.v1@2.38.12
  - @wso2is/admin.extensions.v1@2.36.68
  - @wso2is/admin.identity-providers.v1@2.26.143
  - @wso2is/admin.login-flow.ai.v1@2.27.38
  - @wso2is/admin.oidc-scopes.v1@2.25.143
  - @wso2is/admin.organizations.v1@2.26.143
  - @wso2is/admin.roles.v2@2.27.87
  - @wso2is/admin.api-resources.v2@2.25.143
  - @wso2is/admin.authorization.v1@2.25.60
  - @wso2is/admin.claims.v1@2.27.53
  - @wso2is/admin.impersonation.v1@1.6.143
  - @wso2is/admin.secrets.v1@2.25.143
  - @wso2is/admin.server-configurations.v1@2.32.68
  - @wso2is/admin.users.v1@2.30.53
  - @wso2is/admin.userstores.v1@2.26.102
  - @wso2is/admin.wsfed-configuration.v1@2.25.143
  - @wso2is/form@2.6.26
  - @wso2is/admin.feature-gate.v1@1.4.143
  - @wso2is/admin.template-core.v1@1.5.97
  - @wso2is/access-control@3.3.16
  - @wso2is/forms@2.3.17

## 2.30.142

### Patch Changes

- Updated dependencies [[`e1fd42a4d68b6b9c3d06c36b749fa46bb04c064d`](https://github.com/wso2/identity-apps/commit/e1fd42a4d68b6b9c3d06c36b749fa46bb04c064d)]:
  - @wso2is/admin.core.v1@2.38.11
  - @wso2is/admin.api-resources.v2@2.25.142
  - @wso2is/admin.application-templates.v1@1.4.142
  - @wso2is/admin.authentication-flow-builder.v1@2.24.142
  - @wso2is/admin.branding.v1@2.27.115
  - @wso2is/admin.claims.v1@2.27.52
  - @wso2is/admin.connections.v1@2.33.25
  - @wso2is/admin.console-settings.v1@2.25.142
  - @wso2is/admin.extensions.v1@2.36.67
  - @wso2is/admin.feature-gate.v1@1.4.142
  - @wso2is/admin.identity-providers.v1@2.26.142
  - @wso2is/admin.impersonation.v1@1.6.142
  - @wso2is/admin.login-flow.ai.v1@2.27.37
  - @wso2is/admin.oidc-scopes.v1@2.25.142
  - @wso2is/admin.organizations.v1@2.26.142
  - @wso2is/admin.roles.v2@2.27.86
  - @wso2is/admin.secrets.v1@2.25.142
  - @wso2is/admin.server-configurations.v1@2.32.67
  - @wso2is/admin.template-core.v1@1.5.96
  - @wso2is/admin.users.v1@2.30.52
  - @wso2is/admin.userstores.v1@2.26.101
  - @wso2is/admin.wsfed-configuration.v1@2.25.142

## 2.30.141

### Patch Changes

- Updated dependencies [[`8ccf4ae097eac87ddeaee83830d283ae00957784`](https://github.com/wso2/identity-apps/commit/8ccf4ae097eac87ddeaee83830d283ae00957784)]:
  - @wso2is/admin.connections.v1@2.33.24
  - @wso2is/admin.authentication-flow-builder.v1@2.24.141
  - @wso2is/admin.core.v1@2.38.10
  - @wso2is/admin.extensions.v1@2.36.66
  - @wso2is/admin.identity-providers.v1@2.26.141
  - @wso2is/admin.organizations.v1@2.26.141
  - @wso2is/admin.roles.v2@2.27.85
  - @wso2is/admin.application-templates.v1@1.4.141
  - @wso2is/admin.console-settings.v1@2.25.141
  - @wso2is/admin.login-flow.ai.v1@2.27.36
  - @wso2is/admin.oidc-scopes.v1@2.25.141
  - @wso2is/admin.api-resources.v2@2.25.141
  - @wso2is/admin.branding.v1@2.27.114
  - @wso2is/admin.claims.v1@2.27.51
  - @wso2is/admin.feature-gate.v1@1.4.141
  - @wso2is/admin.impersonation.v1@1.6.141
  - @wso2is/admin.secrets.v1@2.25.141
  - @wso2is/admin.server-configurations.v1@2.32.66
  - @wso2is/admin.template-core.v1@1.5.95
  - @wso2is/admin.users.v1@2.30.51
  - @wso2is/admin.userstores.v1@2.26.100
  - @wso2is/admin.wsfed-configuration.v1@2.25.141

## 2.30.140

### Patch Changes

- [#7508](https://github.com/wso2/identity-apps/pull/7508) [`a9231ac6175b28be3d696cb55004cca77191402e`](https://github.com/wso2/identity-apps/commit/a9231ac6175b28be3d696cb55004cca77191402e) Thanks [@ShanChathusanda93](https://github.com/ShanChathusanda93)! - hide unwanted configurations for sub org apps

- Updated dependencies [[`2c831ff7dc0a263fc0ed20b4599f4a13dd4dc6df`](https://github.com/wso2/identity-apps/commit/2c831ff7dc0a263fc0ed20b4599f4a13dd4dc6df), [`a9231ac6175b28be3d696cb55004cca77191402e`](https://github.com/wso2/identity-apps/commit/a9231ac6175b28be3d696cb55004cca77191402e)]:
  - @wso2is/react-components@2.9.4
  - @wso2is/i18n@2.19.3
  - @wso2is/admin.extensions.v1@2.36.65
  - @wso2is/admin.authorization.v1@2.25.59
  - @wso2is/admin.branding.v1@2.27.113
  - @wso2is/admin.claims.v1@2.27.50
  - @wso2is/admin.connections.v1@2.33.23
  - @wso2is/admin.console-settings.v1@2.25.140
  - @wso2is/admin.identity-providers.v1@2.26.140
  - @wso2is/admin.impersonation.v1@1.6.140
  - @wso2is/admin.login-flow.ai.v1@2.27.35
  - @wso2is/admin.oidc-scopes.v1@2.25.140
  - @wso2is/admin.organizations.v1@2.26.140
  - @wso2is/admin.roles.v2@2.27.84
  - @wso2is/admin.secrets.v1@2.25.140
  - @wso2is/admin.server-configurations.v1@2.32.65
  - @wso2is/admin.users.v1@2.30.50
  - @wso2is/admin.userstores.v1@2.26.99
  - @wso2is/admin.wsfed-configuration.v1@2.25.140
  - @wso2is/admin.core.v1@2.38.9
  - @wso2is/admin.api-resources.v2@2.25.140
  - @wso2is/admin.authentication-flow-builder.v1@2.24.140
  - @wso2is/form@2.6.25
  - @wso2is/admin.application-templates.v1@1.4.140
  - @wso2is/admin.feature-gate.v1@1.4.140
  - @wso2is/admin.template-core.v1@1.5.94

## 2.30.139

### Patch Changes

- Updated dependencies [[`ab6106079bb48bb3b4207aadf592a7cd3df6c4f2`](https://github.com/wso2/identity-apps/commit/ab6106079bb48bb3b4207aadf592a7cd3df6c4f2)]:
  - @wso2is/admin.users.v1@2.30.49
  - @wso2is/admin.claims.v1@2.27.49
  - @wso2is/admin.console-settings.v1@2.25.139
  - @wso2is/admin.core.v1@2.38.8
  - @wso2is/admin.extensions.v1@2.36.64
  - @wso2is/admin.organizations.v1@2.26.139
  - @wso2is/admin.roles.v2@2.27.83
  - @wso2is/admin.server-configurations.v1@2.32.64
  - @wso2is/admin.application-templates.v1@1.4.139
  - @wso2is/admin.authentication-flow-builder.v1@2.24.139
  - @wso2is/admin.connections.v1@2.33.22
  - @wso2is/admin.identity-providers.v1@2.26.139
  - @wso2is/admin.login-flow.ai.v1@2.27.34
  - @wso2is/admin.oidc-scopes.v1@2.25.139
  - @wso2is/admin.api-resources.v2@2.25.139
  - @wso2is/admin.branding.v1@2.27.112
  - @wso2is/admin.feature-gate.v1@1.4.139
  - @wso2is/admin.impersonation.v1@1.6.139
  - @wso2is/admin.secrets.v1@2.25.139
  - @wso2is/admin.template-core.v1@1.5.93
  - @wso2is/admin.userstores.v1@2.26.98
  - @wso2is/admin.wsfed-configuration.v1@2.25.139

## 2.30.138

### Patch Changes

- Updated dependencies [[`480166a60002ab0a856aeada79fa3b7fb0a814ce`](https://github.com/wso2/identity-apps/commit/480166a60002ab0a856aeada79fa3b7fb0a814ce)]:
  - @wso2is/admin.users.v1@2.30.48
  - @wso2is/admin.claims.v1@2.27.48
  - @wso2is/admin.console-settings.v1@2.25.138
  - @wso2is/admin.core.v1@2.38.7
  - @wso2is/admin.extensions.v1@2.36.63
  - @wso2is/admin.organizations.v1@2.26.138
  - @wso2is/admin.roles.v2@2.27.82
  - @wso2is/admin.server-configurations.v1@2.32.63
  - @wso2is/admin.connections.v1@2.33.21
  - @wso2is/admin.authorization.v1@2.25.58
  - @wso2is/admin.branding.v1@2.27.111
  - @wso2is/admin.identity-providers.v1@2.26.138
  - @wso2is/admin.impersonation.v1@1.6.138
  - @wso2is/admin.login-flow.ai.v1@2.27.33
  - @wso2is/admin.oidc-scopes.v1@2.25.138
  - @wso2is/admin.secrets.v1@2.25.138
  - @wso2is/admin.userstores.v1@2.26.97
  - @wso2is/admin.wsfed-configuration.v1@2.25.138
  - @wso2is/react-components@2.9.3
  - @wso2is/admin.application-templates.v1@1.4.138
  - @wso2is/admin.authentication-flow-builder.v1@2.24.138
  - @wso2is/admin.api-resources.v2@2.25.138
  - @wso2is/admin.feature-gate.v1@1.4.138
  - @wso2is/admin.template-core.v1@1.5.92
  - @wso2is/form@2.6.24

## 2.30.137

### Patch Changes

- [#7496](https://github.com/wso2/identity-apps/pull/7496) [`e9949d9081c28719a43f50246f0b2dfac5334f78`](https://github.com/wso2/identity-apps/commit/e9949d9081c28719a43f50246f0b2dfac5334f78) Thanks [@ShanChathusanda93](https://github.com/ShanChathusanda93)! - enable user attributes in sub org apps

- Updated dependencies [[`bb8c0b38541fe6bb367f74621b4c27587d82ebdd`](https://github.com/wso2/identity-apps/commit/bb8c0b38541fe6bb367f74621b4c27587d82ebdd)]:
  - @wso2is/admin.server-configurations.v1@2.32.62
  - @wso2is/core@2.6.1
  - @wso2is/admin.authentication-flow-builder.v1@2.24.137
  - @wso2is/admin.branding.v1@2.27.110
  - @wso2is/admin.claims.v1@2.27.47
  - @wso2is/admin.console-settings.v1@2.25.137
  - @wso2is/admin.core.v1@2.38.6
  - @wso2is/admin.extensions.v1@2.36.62
  - @wso2is/admin.identity-providers.v1@2.26.137
  - @wso2is/admin.impersonation.v1@1.6.137
  - @wso2is/admin.roles.v2@2.27.81
  - @wso2is/admin.users.v1@2.30.47
  - @wso2is/admin.api-resources.v2@2.25.137
  - @wso2is/admin.authorization.v1@2.25.57
  - @wso2is/admin.connections.v1@2.33.20
  - @wso2is/admin.feature-gate.v1@1.4.137
  - @wso2is/admin.login-flow.ai.v1@2.27.32
  - @wso2is/admin.oidc-scopes.v1@2.25.137
  - @wso2is/admin.organizations.v1@2.26.137
  - @wso2is/admin.secrets.v1@2.25.137
  - @wso2is/admin.template-core.v1@1.5.91
  - @wso2is/admin.userstores.v1@2.26.96
  - @wso2is/admin.wsfed-configuration.v1@2.25.137
  - @wso2is/access-control@3.3.15
  - @wso2is/form@2.6.23
  - @wso2is/forms@2.3.16
  - @wso2is/i18n@2.19.2
  - @wso2is/react-components@2.9.2
  - @wso2is/admin.application-templates.v1@1.4.137

## 2.30.136

### Patch Changes

- Updated dependencies [[`18a74388ea24649a45d9cf9cf47cee491bd7b216`](https://github.com/wso2/identity-apps/commit/18a74388ea24649a45d9cf9cf47cee491bd7b216), [`21db5cdc160709b1fde7b72025655976ce1b1f6f`](https://github.com/wso2/identity-apps/commit/21db5cdc160709b1fde7b72025655976ce1b1f6f)]:
  - @wso2is/admin.connections.v1@2.33.19
  - @wso2is/i18n@2.19.1
  - @wso2is/admin.users.v1@2.30.46
  - @wso2is/admin.authentication-flow-builder.v1@2.24.136
  - @wso2is/admin.core.v1@2.38.5
  - @wso2is/admin.extensions.v1@2.36.61
  - @wso2is/admin.identity-providers.v1@2.26.136
  - @wso2is/admin.organizations.v1@2.26.136
  - @wso2is/admin.roles.v2@2.27.80
  - @wso2is/admin.authorization.v1@2.25.56
  - @wso2is/admin.branding.v1@2.27.109
  - @wso2is/admin.claims.v1@2.27.46
  - @wso2is/admin.console-settings.v1@2.25.136
  - @wso2is/admin.impersonation.v1@1.6.136
  - @wso2is/admin.login-flow.ai.v1@2.27.31
  - @wso2is/admin.oidc-scopes.v1@2.25.136
  - @wso2is/admin.secrets.v1@2.25.136
  - @wso2is/admin.server-configurations.v1@2.32.61
  - @wso2is/admin.userstores.v1@2.26.95
  - @wso2is/admin.wsfed-configuration.v1@2.25.136
  - @wso2is/admin.application-templates.v1@1.4.136
  - @wso2is/admin.api-resources.v2@2.25.136
  - @wso2is/admin.feature-gate.v1@1.4.136
  - @wso2is/admin.template-core.v1@1.5.90

## 2.30.135

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.connections.v1@2.33.18
  - @wso2is/admin.core.v1@2.38.4
  - @wso2is/admin.extensions.v1@2.36.60
  - @wso2is/admin.organizations.v1@2.26.135
  - @wso2is/admin.users.v1@2.30.45
  - @wso2is/admin.authentication-flow-builder.v1@2.24.135
  - @wso2is/admin.identity-providers.v1@2.26.135
  - @wso2is/admin.roles.v2@2.27.79
  - @wso2is/admin.api-resources.v2@2.25.135
  - @wso2is/admin.application-templates.v1@1.4.135
  - @wso2is/admin.branding.v1@2.27.108
  - @wso2is/admin.claims.v1@2.27.45
  - @wso2is/admin.console-settings.v1@2.25.135
  - @wso2is/admin.feature-gate.v1@1.4.135
  - @wso2is/admin.impersonation.v1@1.6.135
  - @wso2is/admin.login-flow.ai.v1@2.27.30
  - @wso2is/admin.oidc-scopes.v1@2.25.135
  - @wso2is/admin.secrets.v1@2.25.135
  - @wso2is/admin.server-configurations.v1@2.32.60
  - @wso2is/admin.template-core.v1@1.5.89
  - @wso2is/admin.userstores.v1@2.26.94
  - @wso2is/admin.wsfed-configuration.v1@2.25.135

## 2.30.134

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.connections.v1@2.33.17
  - @wso2is/admin.core.v1@2.38.3
  - @wso2is/admin.authentication-flow-builder.v1@2.24.134
  - @wso2is/admin.extensions.v1@2.36.59
  - @wso2is/admin.identity-providers.v1@2.26.134
  - @wso2is/admin.organizations.v1@2.26.134
  - @wso2is/admin.roles.v2@2.27.78
  - @wso2is/admin.api-resources.v2@2.25.134
  - @wso2is/admin.application-templates.v1@1.4.134
  - @wso2is/admin.branding.v1@2.27.107
  - @wso2is/admin.claims.v1@2.27.44
  - @wso2is/admin.console-settings.v1@2.25.134
  - @wso2is/admin.feature-gate.v1@1.4.134
  - @wso2is/admin.impersonation.v1@1.6.134
  - @wso2is/admin.login-flow.ai.v1@2.27.29
  - @wso2is/admin.oidc-scopes.v1@2.25.134
  - @wso2is/admin.secrets.v1@2.25.134
  - @wso2is/admin.server-configurations.v1@2.32.59
  - @wso2is/admin.template-core.v1@1.5.88
  - @wso2is/admin.users.v1@2.30.44
  - @wso2is/admin.userstores.v1@2.26.93
  - @wso2is/admin.wsfed-configuration.v1@2.25.134

## 2.30.133

### Patch Changes

- Updated dependencies [[`920ae1b6a0128998f55cb617422f9160ba3a3992`](https://github.com/wso2/identity-apps/commit/920ae1b6a0128998f55cb617422f9160ba3a3992), [`1252dac5c4b382b0730281099e5a242331740b49`](https://github.com/wso2/identity-apps/commit/1252dac5c4b382b0730281099e5a242331740b49)]:
  - @wso2is/admin.connections.v1@2.33.16
  - @wso2is/admin.roles.v2@2.27.77
  - @wso2is/admin.authentication-flow-builder.v1@2.24.133
  - @wso2is/admin.core.v1@2.38.2
  - @wso2is/admin.extensions.v1@2.36.58
  - @wso2is/admin.identity-providers.v1@2.26.133
  - @wso2is/admin.organizations.v1@2.26.133
  - @wso2is/admin.console-settings.v1@2.25.133
  - @wso2is/admin.users.v1@2.30.43
  - @wso2is/admin.application-templates.v1@1.4.133
  - @wso2is/admin.login-flow.ai.v1@2.27.28
  - @wso2is/admin.oidc-scopes.v1@2.25.133
  - @wso2is/admin.api-resources.v2@2.25.133
  - @wso2is/admin.branding.v1@2.27.106
  - @wso2is/admin.claims.v1@2.27.43
  - @wso2is/admin.feature-gate.v1@1.4.133
  - @wso2is/admin.impersonation.v1@1.6.133
  - @wso2is/admin.secrets.v1@2.25.133
  - @wso2is/admin.server-configurations.v1@2.32.58
  - @wso2is/admin.template-core.v1@1.5.87
  - @wso2is/admin.userstores.v1@2.26.92
  - @wso2is/admin.wsfed-configuration.v1@2.25.133

## 2.30.132

### Patch Changes

- Updated dependencies [[`2c880fbf9da65f902c6aeae45a79bf4794fef879`](https://github.com/wso2/identity-apps/commit/2c880fbf9da65f902c6aeae45a79bf4794fef879)]:
  - @wso2is/admin.roles.v2@2.27.76
  - @wso2is/admin.connections.v1@2.33.15
  - @wso2is/admin.console-settings.v1@2.25.132
  - @wso2is/admin.core.v1@2.38.1
  - @wso2is/admin.extensions.v1@2.36.57
  - @wso2is/admin.identity-providers.v1@2.26.132
  - @wso2is/admin.organizations.v1@2.26.132
  - @wso2is/admin.users.v1@2.30.42
  - @wso2is/admin.application-templates.v1@1.4.132
  - @wso2is/admin.authentication-flow-builder.v1@2.24.132
  - @wso2is/admin.login-flow.ai.v1@2.27.27
  - @wso2is/admin.oidc-scopes.v1@2.25.132
  - @wso2is/admin.api-resources.v2@2.25.132
  - @wso2is/admin.branding.v1@2.27.105
  - @wso2is/admin.claims.v1@2.27.42
  - @wso2is/admin.feature-gate.v1@1.4.132
  - @wso2is/admin.impersonation.v1@1.6.132
  - @wso2is/admin.secrets.v1@2.25.132
  - @wso2is/admin.server-configurations.v1@2.32.57
  - @wso2is/admin.template-core.v1@1.5.86
  - @wso2is/admin.userstores.v1@2.26.91
  - @wso2is/admin.wsfed-configuration.v1@2.25.132

## 2.30.131

### Patch Changes

- Updated dependencies [[`48f29c2d78a19be905c80ccd0873130a1e9835f8`](https://github.com/wso2/identity-apps/commit/48f29c2d78a19be905c80ccd0873130a1e9835f8), [`5f74a67b842b049e740d0c006410c055249e5c0d`](https://github.com/wso2/identity-apps/commit/5f74a67b842b049e740d0c006410c055249e5c0d)]:
  - @wso2is/admin.users.v1@2.30.41
  - @wso2is/admin.core.v1@2.38.0
  - @wso2is/i18n@2.19.0
  - @wso2is/admin.claims.v1@2.27.41
  - @wso2is/admin.console-settings.v1@2.25.131
  - @wso2is/admin.extensions.v1@2.36.56
  - @wso2is/admin.organizations.v1@2.26.131
  - @wso2is/admin.roles.v2@2.27.75
  - @wso2is/admin.server-configurations.v1@2.32.56
  - @wso2is/admin.api-resources.v2@2.25.131
  - @wso2is/admin.application-templates.v1@1.4.131
  - @wso2is/admin.authentication-flow-builder.v1@2.24.131
  - @wso2is/admin.branding.v1@2.27.104
  - @wso2is/admin.connections.v1@2.33.14
  - @wso2is/admin.feature-gate.v1@1.4.131
  - @wso2is/admin.identity-providers.v1@2.26.131
  - @wso2is/admin.impersonation.v1@1.6.131
  - @wso2is/admin.login-flow.ai.v1@2.27.26
  - @wso2is/admin.oidc-scopes.v1@2.25.131
  - @wso2is/admin.secrets.v1@2.25.131
  - @wso2is/admin.template-core.v1@1.5.85
  - @wso2is/admin.userstores.v1@2.26.90
  - @wso2is/admin.wsfed-configuration.v1@2.25.131
  - @wso2is/admin.authorization.v1@2.25.55

## 2.30.130

### Patch Changes

- Updated dependencies [[`0fe45738f242dfe6672745d4203e9cf7dad2bde7`](https://github.com/wso2/identity-apps/commit/0fe45738f242dfe6672745d4203e9cf7dad2bde7)]:
  - @wso2is/admin.core.v1@2.37.38
  - @wso2is/admin.api-resources.v2@2.25.130
  - @wso2is/admin.application-templates.v1@1.4.130
  - @wso2is/admin.authentication-flow-builder.v1@2.24.130
  - @wso2is/admin.branding.v1@2.27.103
  - @wso2is/admin.claims.v1@2.27.40
  - @wso2is/admin.connections.v1@2.33.13
  - @wso2is/admin.console-settings.v1@2.25.130
  - @wso2is/admin.extensions.v1@2.36.55
  - @wso2is/admin.feature-gate.v1@1.4.130
  - @wso2is/admin.identity-providers.v1@2.26.130
  - @wso2is/admin.impersonation.v1@1.6.130
  - @wso2is/admin.login-flow.ai.v1@2.27.25
  - @wso2is/admin.oidc-scopes.v1@2.25.130
  - @wso2is/admin.organizations.v1@2.26.130
  - @wso2is/admin.roles.v2@2.27.74
  - @wso2is/admin.secrets.v1@2.25.130
  - @wso2is/admin.server-configurations.v1@2.32.55
  - @wso2is/admin.template-core.v1@1.5.84
  - @wso2is/admin.users.v1@2.30.40
  - @wso2is/admin.userstores.v1@2.26.89
  - @wso2is/admin.wsfed-configuration.v1@2.25.130

## 2.30.129

### Patch Changes

- Updated dependencies [[`49558bf36efbc5075d4bda46ff307d807faa913c`](https://github.com/wso2/identity-apps/commit/49558bf36efbc5075d4bda46ff307d807faa913c), [`f8d897f936c4eaf890f0534abcce1aa66c7a5c95`](https://github.com/wso2/identity-apps/commit/f8d897f936c4eaf890f0534abcce1aa66c7a5c95)]:
  - @wso2is/admin.connections.v1@2.33.12
  - @wso2is/admin.core.v1@2.37.37
  - @wso2is/admin.authentication-flow-builder.v1@2.24.129
  - @wso2is/admin.extensions.v1@2.36.54
  - @wso2is/admin.identity-providers.v1@2.26.129
  - @wso2is/admin.organizations.v1@2.26.129
  - @wso2is/admin.roles.v2@2.27.73
  - @wso2is/admin.api-resources.v2@2.25.129
  - @wso2is/admin.application-templates.v1@1.4.129
  - @wso2is/admin.branding.v1@2.27.102
  - @wso2is/admin.claims.v1@2.27.39
  - @wso2is/admin.console-settings.v1@2.25.129
  - @wso2is/admin.feature-gate.v1@1.4.129
  - @wso2is/admin.impersonation.v1@1.6.129
  - @wso2is/admin.login-flow.ai.v1@2.27.24
  - @wso2is/admin.oidc-scopes.v1@2.25.129
  - @wso2is/admin.secrets.v1@2.25.129
  - @wso2is/admin.server-configurations.v1@2.32.54
  - @wso2is/admin.template-core.v1@1.5.83
  - @wso2is/admin.users.v1@2.30.39
  - @wso2is/admin.userstores.v1@2.26.88
  - @wso2is/admin.wsfed-configuration.v1@2.25.129

## 2.30.128

### Patch Changes

- Updated dependencies [[`a5454fb62efc8eeb5c4149cff9dd7196ab1eca25`](https://github.com/wso2/identity-apps/commit/a5454fb62efc8eeb5c4149cff9dd7196ab1eca25)]:
  - @wso2is/admin.console-settings.v1@2.25.128
  - @wso2is/admin.connections.v1@2.33.11
  - @wso2is/admin.core.v1@2.37.36
  - @wso2is/admin.application-templates.v1@1.4.128
  - @wso2is/admin.authentication-flow-builder.v1@2.24.128
  - @wso2is/admin.extensions.v1@2.36.53
  - @wso2is/admin.identity-providers.v1@2.26.128
  - @wso2is/admin.login-flow.ai.v1@2.27.23
  - @wso2is/admin.oidc-scopes.v1@2.25.128
  - @wso2is/admin.organizations.v1@2.26.128
  - @wso2is/admin.roles.v2@2.27.72
  - @wso2is/admin.api-resources.v2@2.25.128
  - @wso2is/admin.branding.v1@2.27.101
  - @wso2is/admin.claims.v1@2.27.38
  - @wso2is/admin.feature-gate.v1@1.4.128
  - @wso2is/admin.impersonation.v1@1.6.128
  - @wso2is/admin.secrets.v1@2.25.128
  - @wso2is/admin.server-configurations.v1@2.32.53
  - @wso2is/admin.template-core.v1@1.5.82
  - @wso2is/admin.users.v1@2.30.38
  - @wso2is/admin.userstores.v1@2.26.87
  - @wso2is/admin.wsfed-configuration.v1@2.25.128

## 2.30.127

### Patch Changes

- Updated dependencies [[`c1567e073a5a1589496101d34019dea11f215949`](https://github.com/wso2/identity-apps/commit/c1567e073a5a1589496101d34019dea11f215949)]:
  - @wso2is/admin.users.v1@2.30.37
  - @wso2is/admin.claims.v1@2.27.37
  - @wso2is/admin.console-settings.v1@2.25.127
  - @wso2is/admin.core.v1@2.37.35
  - @wso2is/admin.extensions.v1@2.36.52
  - @wso2is/admin.organizations.v1@2.26.127
  - @wso2is/admin.roles.v2@2.27.71
  - @wso2is/admin.server-configurations.v1@2.32.52
  - @wso2is/admin.application-templates.v1@1.4.127
  - @wso2is/admin.authentication-flow-builder.v1@2.24.127
  - @wso2is/admin.connections.v1@2.33.10
  - @wso2is/admin.identity-providers.v1@2.26.127
  - @wso2is/admin.login-flow.ai.v1@2.27.22
  - @wso2is/admin.oidc-scopes.v1@2.25.127
  - @wso2is/admin.api-resources.v2@2.25.127
  - @wso2is/admin.branding.v1@2.27.100
  - @wso2is/admin.feature-gate.v1@1.4.127
  - @wso2is/admin.impersonation.v1@1.6.127
  - @wso2is/admin.secrets.v1@2.25.127
  - @wso2is/admin.template-core.v1@1.5.81
  - @wso2is/admin.userstores.v1@2.26.86
  - @wso2is/admin.wsfed-configuration.v1@2.25.127

## 2.30.126

### Patch Changes

- Updated dependencies [[`9b9fa859458d35b9a073317f5aa36c61b1dd0c92`](https://github.com/wso2/identity-apps/commit/9b9fa859458d35b9a073317f5aa36c61b1dd0c92)]:
  - @wso2is/admin.roles.v2@2.27.70
  - @wso2is/admin.console-settings.v1@2.25.126
  - @wso2is/admin.core.v1@2.37.34
  - @wso2is/admin.extensions.v1@2.36.51
  - @wso2is/admin.organizations.v1@2.26.126
  - @wso2is/admin.users.v1@2.30.36
  - @wso2is/admin.connections.v1@2.33.9
  - @wso2is/admin.identity-providers.v1@2.26.126
  - @wso2is/admin.api-resources.v2@2.25.126
  - @wso2is/admin.application-templates.v1@1.4.126
  - @wso2is/admin.authentication-flow-builder.v1@2.24.126
  - @wso2is/admin.branding.v1@2.27.99
  - @wso2is/admin.claims.v1@2.27.36
  - @wso2is/admin.feature-gate.v1@1.4.126
  - @wso2is/admin.impersonation.v1@1.6.126
  - @wso2is/admin.login-flow.ai.v1@2.27.21
  - @wso2is/admin.oidc-scopes.v1@2.25.126
  - @wso2is/admin.secrets.v1@2.25.126
  - @wso2is/admin.server-configurations.v1@2.32.51
  - @wso2is/admin.template-core.v1@1.5.80
  - @wso2is/admin.userstores.v1@2.26.85
  - @wso2is/admin.wsfed-configuration.v1@2.25.126

## 2.30.125

### Patch Changes

- Updated dependencies [[`216ef9336657dee546fd212705ccc023e61fb923`](https://github.com/wso2/identity-apps/commit/216ef9336657dee546fd212705ccc023e61fb923)]:
  - @wso2is/admin.users.v1@2.30.35
  - @wso2is/i18n@2.18.3
  - @wso2is/admin.claims.v1@2.27.35
  - @wso2is/admin.console-settings.v1@2.25.125
  - @wso2is/admin.core.v1@2.37.33
  - @wso2is/admin.extensions.v1@2.36.50
  - @wso2is/admin.organizations.v1@2.26.125
  - @wso2is/admin.roles.v2@2.27.69
  - @wso2is/admin.server-configurations.v1@2.32.50
  - @wso2is/admin.authorization.v1@2.25.54
  - @wso2is/admin.branding.v1@2.27.98
  - @wso2is/admin.connections.v1@2.33.8
  - @wso2is/admin.identity-providers.v1@2.26.125
  - @wso2is/admin.impersonation.v1@1.6.125
  - @wso2is/admin.login-flow.ai.v1@2.27.20
  - @wso2is/admin.oidc-scopes.v1@2.25.125
  - @wso2is/admin.secrets.v1@2.25.125
  - @wso2is/admin.userstores.v1@2.26.84
  - @wso2is/admin.wsfed-configuration.v1@2.25.125
  - @wso2is/admin.application-templates.v1@1.4.125
  - @wso2is/admin.authentication-flow-builder.v1@2.24.125
  - @wso2is/admin.api-resources.v2@2.25.125
  - @wso2is/admin.feature-gate.v1@1.4.125
  - @wso2is/admin.template-core.v1@1.5.79

## 2.30.124

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.37.32
  - @wso2is/admin.connections.v1@2.33.7
  - @wso2is/admin.api-resources.v2@2.25.124
  - @wso2is/admin.application-templates.v1@1.4.124
  - @wso2is/admin.authentication-flow-builder.v1@2.24.124
  - @wso2is/admin.branding.v1@2.27.97
  - @wso2is/admin.claims.v1@2.27.34
  - @wso2is/admin.console-settings.v1@2.25.124
  - @wso2is/admin.extensions.v1@2.36.49
  - @wso2is/admin.feature-gate.v1@1.4.124
  - @wso2is/admin.identity-providers.v1@2.26.124
  - @wso2is/admin.impersonation.v1@1.6.124
  - @wso2is/admin.login-flow.ai.v1@2.27.19
  - @wso2is/admin.oidc-scopes.v1@2.25.124
  - @wso2is/admin.organizations.v1@2.26.124
  - @wso2is/admin.roles.v2@2.27.68
  - @wso2is/admin.secrets.v1@2.25.124
  - @wso2is/admin.server-configurations.v1@2.32.49
  - @wso2is/admin.template-core.v1@1.5.78
  - @wso2is/admin.users.v1@2.30.34
  - @wso2is/admin.userstores.v1@2.26.83
  - @wso2is/admin.wsfed-configuration.v1@2.25.124

## 2.30.123

### Patch Changes

- Updated dependencies [[`1080563c7d5f0f95f1392c4df6048bb8b79ce7bf`](https://github.com/wso2/identity-apps/commit/1080563c7d5f0f95f1392c4df6048bb8b79ce7bf)]:
  - @wso2is/admin.connections.v1@2.33.6
  - @wso2is/admin.authentication-flow-builder.v1@2.24.123
  - @wso2is/admin.core.v1@2.37.31
  - @wso2is/admin.extensions.v1@2.36.48
  - @wso2is/admin.identity-providers.v1@2.26.123
  - @wso2is/admin.organizations.v1@2.26.123
  - @wso2is/admin.roles.v2@2.27.67
  - @wso2is/admin.application-templates.v1@1.4.123
  - @wso2is/admin.console-settings.v1@2.25.123
  - @wso2is/admin.login-flow.ai.v1@2.27.18
  - @wso2is/admin.oidc-scopes.v1@2.25.123
  - @wso2is/admin.api-resources.v2@2.25.123
  - @wso2is/admin.branding.v1@2.27.96
  - @wso2is/admin.claims.v1@2.27.33
  - @wso2is/admin.feature-gate.v1@1.4.123
  - @wso2is/admin.impersonation.v1@1.6.123
  - @wso2is/admin.secrets.v1@2.25.123
  - @wso2is/admin.server-configurations.v1@2.32.48
  - @wso2is/admin.template-core.v1@1.5.77
  - @wso2is/admin.users.v1@2.30.33
  - @wso2is/admin.userstores.v1@2.26.82
  - @wso2is/admin.wsfed-configuration.v1@2.25.123

## 2.30.122

### Patch Changes

- Updated dependencies [[`991ff0e5349d6bc87f6b8d3559f84fcfe7953004`](https://github.com/wso2/identity-apps/commit/991ff0e5349d6bc87f6b8d3559f84fcfe7953004)]:
  - @wso2is/admin.users.v1@2.30.32
  - @wso2is/admin.claims.v1@2.27.32
  - @wso2is/admin.console-settings.v1@2.25.122
  - @wso2is/admin.core.v1@2.37.30
  - @wso2is/admin.extensions.v1@2.36.47
  - @wso2is/admin.organizations.v1@2.26.122
  - @wso2is/admin.roles.v2@2.27.66
  - @wso2is/admin.server-configurations.v1@2.32.47
  - @wso2is/admin.application-templates.v1@1.4.122
  - @wso2is/admin.authentication-flow-builder.v1@2.24.122
  - @wso2is/admin.connections.v1@2.33.5
  - @wso2is/admin.identity-providers.v1@2.26.122
  - @wso2is/admin.login-flow.ai.v1@2.27.17
  - @wso2is/admin.oidc-scopes.v1@2.25.122
  - @wso2is/admin.api-resources.v2@2.25.122
  - @wso2is/admin.branding.v1@2.27.95
  - @wso2is/admin.feature-gate.v1@1.4.122
  - @wso2is/admin.impersonation.v1@1.6.122
  - @wso2is/admin.secrets.v1@2.25.122
  - @wso2is/admin.template-core.v1@1.5.76
  - @wso2is/admin.userstores.v1@2.26.81
  - @wso2is/admin.wsfed-configuration.v1@2.25.122

## 2.30.121

### Patch Changes

- Updated dependencies [[`18e8c1c6768f359ebfb0424152c6585df98249a5`](https://github.com/wso2/identity-apps/commit/18e8c1c6768f359ebfb0424152c6585df98249a5)]:
  - @wso2is/admin.extensions.v1@2.36.46
  - @wso2is/admin.authentication-flow-builder.v1@2.24.121
  - @wso2is/admin.branding.v1@2.27.94
  - @wso2is/admin.claims.v1@2.27.31
  - @wso2is/admin.connections.v1@2.33.4
  - @wso2is/admin.console-settings.v1@2.25.121
  - @wso2is/admin.core.v1@2.37.29
  - @wso2is/admin.identity-providers.v1@2.26.121
  - @wso2is/admin.organizations.v1@2.26.121
  - @wso2is/admin.roles.v2@2.27.65
  - @wso2is/admin.server-configurations.v1@2.32.46
  - @wso2is/admin.users.v1@2.30.31
  - @wso2is/admin.userstores.v1@2.26.80
  - @wso2is/admin.application-templates.v1@1.4.121
  - @wso2is/admin.login-flow.ai.v1@2.27.16
  - @wso2is/admin.oidc-scopes.v1@2.25.121
  - @wso2is/admin.api-resources.v2@2.25.121
  - @wso2is/admin.feature-gate.v1@1.4.121
  - @wso2is/admin.impersonation.v1@1.6.121
  - @wso2is/admin.secrets.v1@2.25.121
  - @wso2is/admin.template-core.v1@1.5.75
  - @wso2is/admin.wsfed-configuration.v1@2.25.121

## 2.30.120

### Patch Changes

- Updated dependencies [[`706c6d545c9e9199588bc73cc6c072565b74eda9`](https://github.com/wso2/identity-apps/commit/706c6d545c9e9199588bc73cc6c072565b74eda9)]:
  - @wso2is/admin.connections.v1@2.33.3
  - @wso2is/admin.core.v1@2.37.28
  - @wso2is/admin.extensions.v1@2.36.45
  - @wso2is/admin.authentication-flow-builder.v1@2.24.120
  - @wso2is/admin.identity-providers.v1@2.26.120
  - @wso2is/admin.organizations.v1@2.26.120
  - @wso2is/admin.roles.v2@2.27.64
  - @wso2is/admin.api-resources.v2@2.25.120
  - @wso2is/admin.application-templates.v1@1.4.120
  - @wso2is/admin.branding.v1@2.27.93
  - @wso2is/admin.claims.v1@2.27.30
  - @wso2is/admin.console-settings.v1@2.25.120
  - @wso2is/admin.feature-gate.v1@1.4.120
  - @wso2is/admin.impersonation.v1@1.6.120
  - @wso2is/admin.login-flow.ai.v1@2.27.15
  - @wso2is/admin.oidc-scopes.v1@2.25.120
  - @wso2is/admin.secrets.v1@2.25.120
  - @wso2is/admin.server-configurations.v1@2.32.45
  - @wso2is/admin.template-core.v1@1.5.74
  - @wso2is/admin.users.v1@2.30.30
  - @wso2is/admin.userstores.v1@2.26.79
  - @wso2is/admin.wsfed-configuration.v1@2.25.120

## 2.30.119

### Patch Changes

- Updated dependencies [[`c9245493cf5b3ae0f02b13d85c3905223cfcb21d`](https://github.com/wso2/identity-apps/commit/c9245493cf5b3ae0f02b13d85c3905223cfcb21d), [`f86a9460f4cbeb73994bb6a24609744f037ad580`](https://github.com/wso2/identity-apps/commit/f86a9460f4cbeb73994bb6a24609744f037ad580)]:
  - @wso2is/admin.organizations.v1@2.26.119
  - @wso2is/admin.connections.v1@2.33.2
  - @wso2is/admin.extensions.v1@2.36.44
  - @wso2is/admin.roles.v2@2.27.63
  - @wso2is/admin.userstores.v1@2.26.78
  - @wso2is/admin.api-resources.v2@2.25.119
  - @wso2is/admin.authentication-flow-builder.v1@2.24.119
  - @wso2is/admin.branding.v1@2.27.92
  - @wso2is/admin.claims.v1@2.27.29
  - @wso2is/admin.console-settings.v1@2.25.119
  - @wso2is/admin.core.v1@2.37.27
  - @wso2is/admin.feature-gate.v1@1.4.119
  - @wso2is/admin.identity-providers.v1@2.26.119
  - @wso2is/admin.login-flow.ai.v1@2.27.14
  - @wso2is/admin.server-configurations.v1@2.32.44
  - @wso2is/admin.users.v1@2.30.29
  - @wso2is/admin.application-templates.v1@1.4.119
  - @wso2is/admin.oidc-scopes.v1@2.25.119
  - @wso2is/admin.impersonation.v1@1.6.119
  - @wso2is/admin.secrets.v1@2.25.119
  - @wso2is/admin.template-core.v1@1.5.73
  - @wso2is/admin.wsfed-configuration.v1@2.25.119

## 2.30.118

### Patch Changes

- [#7332](https://github.com/wso2/identity-apps/pull/7332) [`4da42930c024dedb5002867b82928df3198c5546`](https://github.com/wso2/identity-apps/commit/4da42930c024dedb5002867b82928df3198c5546) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Remove barrel files from @wso2is/admin.core.v1 module

- Updated dependencies [[`4da42930c024dedb5002867b82928df3198c5546`](https://github.com/wso2/identity-apps/commit/4da42930c024dedb5002867b82928df3198c5546), [`1aa2273fe1f0a066f9623e6b2a25833f277be7f9`](https://github.com/wso2/identity-apps/commit/1aa2273fe1f0a066f9623e6b2a25833f277be7f9)]:
  - @wso2is/admin.authentication-flow-builder.v1@2.24.118
  - @wso2is/admin.application-templates.v1@1.4.118
  - @wso2is/admin.server-configurations.v1@2.32.43
  - @wso2is/admin.wsfed-configuration.v1@2.25.118
  - @wso2is/admin.identity-providers.v1@2.26.118
  - @wso2is/admin.console-settings.v1@2.25.118
  - @wso2is/admin.api-resources.v2@2.25.118
  - @wso2is/admin.authorization.v1@2.25.53
  - @wso2is/admin.impersonation.v1@1.6.118
  - @wso2is/admin.login-flow.ai.v1@2.27.13
  - @wso2is/admin.organizations.v1@2.26.118
  - @wso2is/admin.template-core.v1@1.5.72
  - @wso2is/admin.feature-gate.v1@1.4.118
  - @wso2is/admin.connections.v1@2.33.1
  - @wso2is/admin.oidc-scopes.v1@2.25.118
  - @wso2is/admin.extensions.v1@2.36.43
  - @wso2is/admin.userstores.v1@2.26.77
  - @wso2is/admin.branding.v1@2.27.91
  - @wso2is/admin.secrets.v1@2.25.118
  - @wso2is/admin.claims.v1@2.27.28
  - @wso2is/react-components@2.9.1
  - @wso2is/admin.roles.v2@2.27.62
  - @wso2is/admin.users.v1@2.30.28
  - @wso2is/admin.core.v1@2.37.26
  - @wso2is/form@2.6.22
  - @wso2is/i18n@2.18.2

## 2.30.117

### Patch Changes

- Updated dependencies [[`e6715bb83a7e674a02443f68ffdd71aeb82f64ed`](https://github.com/wso2/identity-apps/commit/e6715bb83a7e674a02443f68ffdd71aeb82f64ed), [`b4f965e293948682763b30059ee9dca47f9bc744`](https://github.com/wso2/identity-apps/commit/b4f965e293948682763b30059ee9dca47f9bc744), [`756bca6449a5f4092cbea1a27939cd2c95452c4c`](https://github.com/wso2/identity-apps/commit/756bca6449a5f4092cbea1a27939cd2c95452c4c)]:
  - @wso2is/admin.users.v1@2.30.27
  - @wso2is/admin.connections.v1@2.33.0
  - @wso2is/admin.identity-providers.v1@2.26.117
  - @wso2is/admin.core.v1@2.37.25
  - @wso2is/i18n@2.18.1
  - @wso2is/admin.claims.v1@2.27.27
  - @wso2is/admin.console-settings.v1@2.25.117
  - @wso2is/admin.extensions.v1@2.36.42
  - @wso2is/admin.organizations.v1@2.26.117
  - @wso2is/admin.roles.v2@2.27.61
  - @wso2is/admin.server-configurations.v1@2.32.42
  - @wso2is/admin.authentication-flow-builder.v1@2.24.117
  - @wso2is/admin.login-flow.ai.v1@2.27.12
  - @wso2is/admin.api-resources.v2@2.25.117
  - @wso2is/admin.application-templates.v1@1.4.117
  - @wso2is/admin.branding.v1@2.27.90
  - @wso2is/admin.feature-gate.v1@1.4.117
  - @wso2is/admin.impersonation.v1@1.6.117
  - @wso2is/admin.oidc-scopes.v1@2.25.117
  - @wso2is/admin.secrets.v1@2.25.117
  - @wso2is/admin.template-core.v1@1.5.71
  - @wso2is/admin.userstores.v1@2.26.76
  - @wso2is/admin.wsfed-configuration.v1@2.25.117
  - @wso2is/admin.authorization.v1@2.25.52

## 2.30.116

### Patch Changes

- Updated dependencies [[`6d6d70456efbff3725a566889de169fb91eba0a3`](https://github.com/wso2/identity-apps/commit/6d6d70456efbff3725a566889de169fb91eba0a3)]:
  - @wso2is/i18n@2.18.0
  - @wso2is/admin.core.v1@2.37.24
  - @wso2is/admin.authorization.v1@2.25.51
  - @wso2is/admin.branding.v1@2.27.89
  - @wso2is/admin.claims.v1@2.27.26
  - @wso2is/admin.connections.v1@2.32.26
  - @wso2is/admin.console-settings.v1@2.25.116
  - @wso2is/admin.extensions.v1@2.36.41
  - @wso2is/admin.identity-providers.v1@2.26.116
  - @wso2is/admin.impersonation.v1@1.6.116
  - @wso2is/admin.login-flow.ai.v1@2.27.11
  - @wso2is/admin.oidc-scopes.v1@2.25.116
  - @wso2is/admin.organizations.v1@2.26.116
  - @wso2is/admin.roles.v2@2.27.60
  - @wso2is/admin.secrets.v1@2.25.116
  - @wso2is/admin.server-configurations.v1@2.32.41
  - @wso2is/admin.users.v1@2.30.26
  - @wso2is/admin.userstores.v1@2.26.75
  - @wso2is/admin.wsfed-configuration.v1@2.25.116
  - @wso2is/admin.api-resources.v2@2.25.116
  - @wso2is/admin.application-templates.v1@1.4.116
  - @wso2is/admin.authentication-flow-builder.v1@2.24.116
  - @wso2is/admin.feature-gate.v1@1.4.116
  - @wso2is/admin.template-core.v1@1.5.70

## 2.30.115

### Patch Changes

- [#7417](https://github.com/wso2/identity-apps/pull/7417) [`bde5fe98cf70b2f0f8ce96063d7971588beda36d`](https://github.com/wso2/identity-apps/commit/bde5fe98cf70b2f0f8ce96063d7971588beda36d) Thanks [@ShanChathusanda93](https://github.com/ShanChathusanda93)! - fix login flow tab

- Updated dependencies [[`487651a6db5cfa2b19468f9cb1219d7c23fad989`](https://github.com/wso2/identity-apps/commit/487651a6db5cfa2b19468f9cb1219d7c23fad989)]:
  - @wso2is/admin.server-configurations.v1@2.32.40
  - @wso2is/admin.authentication-flow-builder.v1@2.24.115
  - @wso2is/admin.branding.v1@2.27.88
  - @wso2is/admin.claims.v1@2.27.25
  - @wso2is/admin.console-settings.v1@2.25.115
  - @wso2is/admin.core.v1@2.37.23
  - @wso2is/admin.extensions.v1@2.36.40
  - @wso2is/admin.identity-providers.v1@2.26.115
  - @wso2is/admin.impersonation.v1@1.6.115
  - @wso2is/admin.roles.v2@2.27.59
  - @wso2is/admin.users.v1@2.30.25
  - @wso2is/admin.application-templates.v1@1.4.115
  - @wso2is/admin.connections.v1@2.32.25
  - @wso2is/admin.login-flow.ai.v1@2.27.10
  - @wso2is/admin.oidc-scopes.v1@2.25.115
  - @wso2is/admin.organizations.v1@2.26.115
  - @wso2is/admin.api-resources.v2@2.25.115
  - @wso2is/admin.feature-gate.v1@1.4.115
  - @wso2is/admin.secrets.v1@2.25.115
  - @wso2is/admin.template-core.v1@1.5.69
  - @wso2is/admin.userstores.v1@2.26.74
  - @wso2is/admin.wsfed-configuration.v1@2.25.115

## 2.30.114

### Patch Changes

- Updated dependencies [[`4898382d1ff5f375ad747960d72c705acf2e6bc2`](https://github.com/wso2/identity-apps/commit/4898382d1ff5f375ad747960d72c705acf2e6bc2)]:
  - @wso2is/admin.roles.v2@2.27.58
  - @wso2is/admin.connections.v1@2.32.24
  - @wso2is/admin.console-settings.v1@2.25.114
  - @wso2is/admin.core.v1@2.37.22
  - @wso2is/admin.extensions.v1@2.36.39
  - @wso2is/admin.identity-providers.v1@2.26.114
  - @wso2is/admin.organizations.v1@2.26.114
  - @wso2is/admin.users.v1@2.30.24
  - @wso2is/admin.application-templates.v1@1.4.114
  - @wso2is/admin.authentication-flow-builder.v1@2.24.114
  - @wso2is/admin.login-flow.ai.v1@2.27.9
  - @wso2is/admin.oidc-scopes.v1@2.25.114
  - @wso2is/admin.api-resources.v2@2.25.114
  - @wso2is/admin.branding.v1@2.27.87
  - @wso2is/admin.claims.v1@2.27.24
  - @wso2is/admin.feature-gate.v1@1.4.114
  - @wso2is/admin.impersonation.v1@1.6.114
  - @wso2is/admin.secrets.v1@2.25.114
  - @wso2is/admin.server-configurations.v1@2.32.39
  - @wso2is/admin.template-core.v1@1.5.68
  - @wso2is/admin.userstores.v1@2.26.73
  - @wso2is/admin.wsfed-configuration.v1@2.25.114

## 2.30.113

### Patch Changes

- Updated dependencies [[`b67d22c81d5c8be72c09abd36ed829a88fb22a4b`](https://github.com/wso2/identity-apps/commit/b67d22c81d5c8be72c09abd36ed829a88fb22a4b), [`985c81584c0d9d2a803b3ee12fc80d473249e341`](https://github.com/wso2/identity-apps/commit/985c81584c0d9d2a803b3ee12fc80d473249e341)]:
  - @wso2is/react-components@2.9.0
  - @wso2is/core@2.6.0
  - @wso2is/i18n@2.17.0
  - @wso2is/admin.api-resources.v2@2.25.113
  - @wso2is/admin.authentication-flow-builder.v1@2.24.113
  - @wso2is/admin.authorization.v1@2.25.50
  - @wso2is/admin.branding.v1@2.27.86
  - @wso2is/admin.claims.v1@2.27.23
  - @wso2is/admin.connections.v1@2.32.23
  - @wso2is/admin.console-settings.v1@2.25.113
  - @wso2is/admin.core.v1@2.37.21
  - @wso2is/admin.extensions.v1@2.36.38
  - @wso2is/admin.identity-providers.v1@2.26.113
  - @wso2is/admin.impersonation.v1@1.6.113
  - @wso2is/admin.login-flow.ai.v1@2.27.8
  - @wso2is/admin.oidc-scopes.v1@2.25.113
  - @wso2is/admin.organizations.v1@2.26.113
  - @wso2is/admin.roles.v2@2.27.57
  - @wso2is/admin.secrets.v1@2.25.113
  - @wso2is/admin.server-configurations.v1@2.32.38
  - @wso2is/admin.users.v1@2.30.23
  - @wso2is/admin.userstores.v1@2.26.72
  - @wso2is/admin.wsfed-configuration.v1@2.25.113
  - @wso2is/form@2.6.21
  - @wso2is/admin.feature-gate.v1@1.4.113
  - @wso2is/admin.template-core.v1@1.5.67
  - @wso2is/access-control@3.3.14
  - @wso2is/forms@2.3.15
  - @wso2is/admin.application-templates.v1@1.4.113

## 2.30.112

### Patch Changes

- Updated dependencies [[`bbfb046145fb557911950c923dc7dd08507f6822`](https://github.com/wso2/identity-apps/commit/bbfb046145fb557911950c923dc7dd08507f6822)]:
  - @wso2is/admin.connections.v1@2.32.22
  - @wso2is/admin.extensions.v1@2.36.37
  - @wso2is/i18n@2.16.12
  - @wso2is/admin.authentication-flow-builder.v1@2.24.112
  - @wso2is/admin.core.v1@2.37.20
  - @wso2is/admin.identity-providers.v1@2.26.112
  - @wso2is/admin.organizations.v1@2.26.112
  - @wso2is/admin.roles.v2@2.27.56
  - @wso2is/admin.branding.v1@2.27.85
  - @wso2is/admin.claims.v1@2.27.22
  - @wso2is/admin.console-settings.v1@2.25.112
  - @wso2is/admin.server-configurations.v1@2.32.37
  - @wso2is/admin.users.v1@2.30.22
  - @wso2is/admin.userstores.v1@2.26.71
  - @wso2is/admin.authorization.v1@2.25.49
  - @wso2is/admin.impersonation.v1@1.6.112
  - @wso2is/admin.login-flow.ai.v1@2.27.7
  - @wso2is/admin.oidc-scopes.v1@2.25.112
  - @wso2is/admin.secrets.v1@2.25.112
  - @wso2is/admin.wsfed-configuration.v1@2.25.112
  - @wso2is/admin.application-templates.v1@1.4.112
  - @wso2is/admin.api-resources.v2@2.25.112
  - @wso2is/admin.feature-gate.v1@1.4.112
  - @wso2is/admin.template-core.v1@1.5.66

## 2.30.111

### Patch Changes

- Updated dependencies [[`9b6fe9141f5260d6e3760298badd6e0f6c7ec499`](https://github.com/wso2/identity-apps/commit/9b6fe9141f5260d6e3760298badd6e0f6c7ec499)]:
  - @wso2is/admin.identity-providers.v1@2.26.111
  - @wso2is/admin.template-core.v1@1.5.65
  - @wso2is/admin.connections.v1@2.32.21
  - @wso2is/react-components@2.8.27
  - @wso2is/admin.core.v1@2.37.19
  - @wso2is/form@2.6.20
  - @wso2is/i18n@2.16.11
  - @wso2is/admin.authentication-flow-builder.v1@2.24.111
  - @wso2is/admin.console-settings.v1@2.25.111
  - @wso2is/admin.extensions.v1@2.36.36
  - @wso2is/admin.login-flow.ai.v1@2.27.6
  - @wso2is/admin.organizations.v1@2.26.111
  - @wso2is/admin.roles.v2@2.27.55
  - @wso2is/admin.server-configurations.v1@2.32.36
  - @wso2is/admin.users.v1@2.30.21
  - @wso2is/admin.application-templates.v1@1.4.111
  - @wso2is/admin.api-resources.v2@2.25.111
  - @wso2is/admin.authorization.v1@2.25.48
  - @wso2is/admin.branding.v1@2.27.84
  - @wso2is/admin.claims.v1@2.27.21
  - @wso2is/admin.impersonation.v1@1.6.111
  - @wso2is/admin.oidc-scopes.v1@2.25.111
  - @wso2is/admin.secrets.v1@2.25.111
  - @wso2is/admin.userstores.v1@2.26.70
  - @wso2is/admin.wsfed-configuration.v1@2.25.111
  - @wso2is/admin.feature-gate.v1@1.4.111

## 2.30.110

### Patch Changes

- Updated dependencies [[`f5eb7968aa0f8482f61b3d3fd8809dc82fb6457f`](https://github.com/wso2/identity-apps/commit/f5eb7968aa0f8482f61b3d3fd8809dc82fb6457f)]:
  - @wso2is/admin.server-configurations.v1@2.32.35
  - @wso2is/i18n@2.16.10
  - @wso2is/admin.core.v1@2.37.18
  - @wso2is/admin.authentication-flow-builder.v1@2.24.110
  - @wso2is/admin.branding.v1@2.27.83
  - @wso2is/admin.claims.v1@2.27.20
  - @wso2is/admin.console-settings.v1@2.25.110
  - @wso2is/admin.extensions.v1@2.36.35
  - @wso2is/admin.identity-providers.v1@2.26.110
  - @wso2is/admin.impersonation.v1@1.6.110
  - @wso2is/admin.roles.v2@2.27.54
  - @wso2is/admin.users.v1@2.30.20
  - @wso2is/admin.authorization.v1@2.25.47
  - @wso2is/admin.connections.v1@2.32.20
  - @wso2is/admin.login-flow.ai.v1@2.27.5
  - @wso2is/admin.oidc-scopes.v1@2.25.110
  - @wso2is/admin.organizations.v1@2.26.110
  - @wso2is/admin.secrets.v1@2.25.110
  - @wso2is/admin.userstores.v1@2.26.69
  - @wso2is/admin.wsfed-configuration.v1@2.25.110
  - @wso2is/admin.api-resources.v2@2.25.110
  - @wso2is/admin.application-templates.v1@1.4.110
  - @wso2is/admin.feature-gate.v1@1.4.110
  - @wso2is/admin.template-core.v1@1.5.64

## 2.30.109

### Patch Changes

- Updated dependencies [[`dcb12dbb4a3bd97ba51e0affdc255d35496db14f`](https://github.com/wso2/identity-apps/commit/dcb12dbb4a3bd97ba51e0affdc255d35496db14f)]:
  - @wso2is/admin.feature-gate.v1@1.4.109
  - @wso2is/admin.application-templates.v1@1.4.109
  - @wso2is/admin.branding.v1@2.27.82
  - @wso2is/admin.connections.v1@2.32.19
  - @wso2is/admin.console-settings.v1@2.25.109
  - @wso2is/admin.core.v1@2.37.17
  - @wso2is/admin.extensions.v1@2.36.34
  - @wso2is/admin.login-flow.ai.v1@2.27.4
  - @wso2is/admin.server-configurations.v1@2.32.34
  - @wso2is/admin.users.v1@2.30.19
  - @wso2is/admin.authentication-flow-builder.v1@2.24.109
  - @wso2is/admin.identity-providers.v1@2.26.109
  - @wso2is/admin.oidc-scopes.v1@2.25.109
  - @wso2is/admin.organizations.v1@2.26.109
  - @wso2is/admin.roles.v2@2.27.53
  - @wso2is/admin.api-resources.v2@2.25.109
  - @wso2is/admin.claims.v1@2.27.19
  - @wso2is/admin.impersonation.v1@1.6.109
  - @wso2is/admin.secrets.v1@2.25.109
  - @wso2is/admin.template-core.v1@1.5.63
  - @wso2is/admin.userstores.v1@2.26.68
  - @wso2is/admin.wsfed-configuration.v1@2.25.109

## 2.30.108

### Patch Changes

- [#7397](https://github.com/wso2/identity-apps/pull/7397) [`f2781e4a69965864b7f58255df1516e2bb322a7a`](https://github.com/wso2/identity-apps/commit/f2781e4a69965864b7f58255df1516e2bb322a7a) Thanks [@ShanChathusanda93](https://github.com/ShanChathusanda93)! - hide tabs in app edit for sub org apps

- Updated dependencies []:
  - @wso2is/admin.application-templates.v1@1.4.108
  - @wso2is/admin.authentication-flow-builder.v1@2.24.108
  - @wso2is/admin.connections.v1@2.32.18
  - @wso2is/admin.console-settings.v1@2.25.108
  - @wso2is/admin.core.v1@2.37.16
  - @wso2is/admin.extensions.v1@2.36.33
  - @wso2is/admin.identity-providers.v1@2.26.108
  - @wso2is/admin.login-flow.ai.v1@2.27.3
  - @wso2is/admin.oidc-scopes.v1@2.25.108
  - @wso2is/admin.organizations.v1@2.26.108
  - @wso2is/admin.roles.v2@2.27.52
  - @wso2is/admin.api-resources.v2@2.25.108
  - @wso2is/admin.branding.v1@2.27.81
  - @wso2is/admin.claims.v1@2.27.18
  - @wso2is/admin.feature-gate.v1@1.4.108
  - @wso2is/admin.impersonation.v1@1.6.108
  - @wso2is/admin.secrets.v1@2.25.108
  - @wso2is/admin.server-configurations.v1@2.32.33
  - @wso2is/admin.template-core.v1@1.5.62
  - @wso2is/admin.users.v1@2.30.18
  - @wso2is/admin.userstores.v1@2.26.67
  - @wso2is/admin.wsfed-configuration.v1@2.25.108

## 2.30.107

### Patch Changes

- Updated dependencies [[`651f2836dd609e7d87d67549b4d5faef2d7aee14`](https://github.com/wso2/identity-apps/commit/651f2836dd609e7d87d67549b4d5faef2d7aee14)]:
  - @wso2is/i18n@2.16.9
  - @wso2is/admin.core.v1@2.37.15
  - @wso2is/admin.authorization.v1@2.25.46
  - @wso2is/admin.branding.v1@2.27.80
  - @wso2is/admin.claims.v1@2.27.17
  - @wso2is/admin.connections.v1@2.32.17
  - @wso2is/admin.console-settings.v1@2.25.107
  - @wso2is/admin.extensions.v1@2.36.32
  - @wso2is/admin.identity-providers.v1@2.26.107
  - @wso2is/admin.impersonation.v1@1.6.107
  - @wso2is/admin.login-flow.ai.v1@2.27.2
  - @wso2is/admin.oidc-scopes.v1@2.25.107
  - @wso2is/admin.organizations.v1@2.26.107
  - @wso2is/admin.roles.v2@2.27.51
  - @wso2is/admin.secrets.v1@2.25.107
  - @wso2is/admin.server-configurations.v1@2.32.32
  - @wso2is/admin.users.v1@2.30.17
  - @wso2is/admin.userstores.v1@2.26.66
  - @wso2is/admin.wsfed-configuration.v1@2.25.107
  - @wso2is/admin.api-resources.v2@2.25.107
  - @wso2is/admin.application-templates.v1@1.4.107
  - @wso2is/admin.authentication-flow-builder.v1@2.24.107
  - @wso2is/admin.feature-gate.v1@1.4.107
  - @wso2is/admin.template-core.v1@1.5.61

## 2.30.106

### Patch Changes

- Updated dependencies [[`6a86d803a5997538ab424336e29f7401c7fb3582`](https://github.com/wso2/identity-apps/commit/6a86d803a5997538ab424336e29f7401c7fb3582), [`a9cee2b815ae3823e7511ecc6234b45d879ebe8c`](https://github.com/wso2/identity-apps/commit/a9cee2b815ae3823e7511ecc6234b45d879ebe8c)]:
  - @wso2is/admin.server-configurations.v1@2.32.31
  - @wso2is/admin.extensions.v1@2.36.31
  - @wso2is/i18n@2.16.8
  - @wso2is/admin.claims.v1@2.27.16
  - @wso2is/admin.authentication-flow-builder.v1@2.24.106
  - @wso2is/admin.branding.v1@2.27.79
  - @wso2is/admin.console-settings.v1@2.25.106
  - @wso2is/admin.core.v1@2.37.14
  - @wso2is/admin.identity-providers.v1@2.26.106
  - @wso2is/admin.impersonation.v1@1.6.106
  - @wso2is/admin.roles.v2@2.27.50
  - @wso2is/admin.users.v1@2.30.16
  - @wso2is/admin.connections.v1@2.32.16
  - @wso2is/admin.organizations.v1@2.26.106
  - @wso2is/admin.userstores.v1@2.26.65
  - @wso2is/admin.authorization.v1@2.25.45
  - @wso2is/admin.login-flow.ai.v1@2.27.1
  - @wso2is/admin.oidc-scopes.v1@2.25.106
  - @wso2is/admin.secrets.v1@2.25.106
  - @wso2is/admin.wsfed-configuration.v1@2.25.106
  - @wso2is/admin.application-templates.v1@1.4.106
  - @wso2is/admin.api-resources.v2@2.25.106
  - @wso2is/admin.feature-gate.v1@1.4.106
  - @wso2is/admin.template-core.v1@1.5.60

## 2.30.105

### Patch Changes

- Updated dependencies [[`92a6766086071fd5e0986f91803804783b9159bf`](https://github.com/wso2/identity-apps/commit/92a6766086071fd5e0986f91803804783b9159bf), [`ba11f5b2cd996d6719e2d4fd1d7bfd406725d1c5`](https://github.com/wso2/identity-apps/commit/ba11f5b2cd996d6719e2d4fd1d7bfd406725d1c5)]:
  - @wso2is/admin.application-templates.v1@1.4.105
  - @wso2is/admin.server-configurations.v1@2.32.30
  - @wso2is/admin.feature-gate.v1@1.4.105
  - @wso2is/admin.branding.v1@2.27.78
  - @wso2is/core@2.5.9
  - @wso2is/admin.login-flow.ai.v1@2.27.0
  - @wso2is/admin.connections.v1@2.32.15
  - @wso2is/admin.core.v1@2.37.13
  - @wso2is/admin.authentication-flow-builder.v1@2.24.105
  - @wso2is/admin.claims.v1@2.27.15
  - @wso2is/admin.console-settings.v1@2.25.105
  - @wso2is/admin.extensions.v1@2.36.30
  - @wso2is/admin.identity-providers.v1@2.26.105
  - @wso2is/admin.impersonation.v1@1.6.105
  - @wso2is/admin.roles.v2@2.27.49
  - @wso2is/admin.users.v1@2.30.15
  - @wso2is/admin.api-resources.v2@2.25.105
  - @wso2is/admin.authorization.v1@2.25.44
  - @wso2is/admin.oidc-scopes.v1@2.25.105
  - @wso2is/admin.organizations.v1@2.26.105
  - @wso2is/admin.secrets.v1@2.25.105
  - @wso2is/admin.template-core.v1@1.5.59
  - @wso2is/admin.userstores.v1@2.26.64
  - @wso2is/admin.wsfed-configuration.v1@2.25.105
  - @wso2is/access-control@3.3.13
  - @wso2is/form@2.6.19
  - @wso2is/forms@2.3.14
  - @wso2is/i18n@2.16.7
  - @wso2is/react-components@2.8.26

## 2.30.104

### Patch Changes

- Updated dependencies [[`689dcc45ad43831b2805c3b91f04bdd254e1a7ef`](https://github.com/wso2/identity-apps/commit/689dcc45ad43831b2805c3b91f04bdd254e1a7ef)]:
  - @wso2is/i18n@2.16.6
  - @wso2is/admin.authorization.v1@2.25.43
  - @wso2is/admin.branding.v1@2.27.77
  - @wso2is/admin.claims.v1@2.27.14
  - @wso2is/admin.connections.v1@2.32.14
  - @wso2is/admin.console-settings.v1@2.25.104
  - @wso2is/admin.extensions.v1@2.36.29
  - @wso2is/admin.identity-providers.v1@2.26.104
  - @wso2is/admin.impersonation.v1@1.6.104
  - @wso2is/admin.login-flow.ai.v1@2.26.104
  - @wso2is/admin.oidc-scopes.v1@2.25.104
  - @wso2is/admin.organizations.v1@2.26.104
  - @wso2is/admin.roles.v2@2.27.48
  - @wso2is/admin.secrets.v1@2.25.104
  - @wso2is/admin.server-configurations.v1@2.32.29
  - @wso2is/admin.users.v1@2.30.14
  - @wso2is/admin.userstores.v1@2.26.63
  - @wso2is/admin.wsfed-configuration.v1@2.25.104
  - @wso2is/react-components@2.8.25
  - @wso2is/admin.core.v1@2.37.12
  - @wso2is/admin.authentication-flow-builder.v1@2.24.104
  - @wso2is/admin.api-resources.v2@2.25.104
  - @wso2is/admin.feature-gate.v1@1.4.104
  - @wso2is/form@2.6.18
  - @wso2is/admin.application-templates.v1@1.4.104
  - @wso2is/admin.template-core.v1@1.5.58

## 2.30.103

### Patch Changes

- [#7389](https://github.com/wso2/identity-apps/pull/7389) [`29042319cdcbe1119ec8e3342bff3a4a74a69b48`](https://github.com/wso2/identity-apps/commit/29042319cdcbe1119ec8e3342bff3a4a74a69b48) Thanks [@Thumimku](https://github.com/Thumimku)! - add checkbox to hybridflow

- Updated dependencies [[`897424e026699eb987ff8a0fb473e6bba5f8c117`](https://github.com/wso2/identity-apps/commit/897424e026699eb987ff8a0fb473e6bba5f8c117), [`9e3977c9c5e90cbe454147b42b121aecc28d9ab9`](https://github.com/wso2/identity-apps/commit/9e3977c9c5e90cbe454147b42b121aecc28d9ab9)]:
  - @wso2is/admin.connections.v1@2.32.13
  - @wso2is/i18n@2.16.5
  - @wso2is/admin.authentication-flow-builder.v1@2.24.103
  - @wso2is/admin.core.v1@2.37.11
  - @wso2is/admin.extensions.v1@2.36.28
  - @wso2is/admin.identity-providers.v1@2.26.103
  - @wso2is/admin.organizations.v1@2.26.103
  - @wso2is/admin.roles.v2@2.27.47
  - @wso2is/admin.authorization.v1@2.25.42
  - @wso2is/admin.branding.v1@2.27.76
  - @wso2is/admin.claims.v1@2.27.13
  - @wso2is/admin.console-settings.v1@2.25.103
  - @wso2is/admin.impersonation.v1@1.6.103
  - @wso2is/admin.login-flow.ai.v1@2.26.103
  - @wso2is/admin.oidc-scopes.v1@2.25.103
  - @wso2is/admin.secrets.v1@2.25.103
  - @wso2is/admin.server-configurations.v1@2.32.28
  - @wso2is/admin.users.v1@2.30.13
  - @wso2is/admin.userstores.v1@2.26.62
  - @wso2is/admin.wsfed-configuration.v1@2.25.103
  - @wso2is/admin.application-templates.v1@1.4.103
  - @wso2is/admin.api-resources.v2@2.25.103
  - @wso2is/admin.feature-gate.v1@1.4.103
  - @wso2is/admin.template-core.v1@1.5.57

## 2.30.102

### Patch Changes

- [#7385](https://github.com/wso2/identity-apps/pull/7385) [`021fdf5adf6e2f23176661e33ac94d16f33171b6`](https://github.com/wso2/identity-apps/commit/021fdf5adf6e2f23176661e33ac94d16f33171b6) Thanks [@Thumimku](https://github.com/Thumimku)! - revert checkbox of hybrid flow config

- Updated dependencies [[`fa707cce1d0e1a54a282a57bd137e047e6dd207e`](https://github.com/wso2/identity-apps/commit/fa707cce1d0e1a54a282a57bd137e047e6dd207e)]:
  - @wso2is/admin.console-settings.v1@2.25.102
  - @wso2is/admin.users.v1@2.30.12
  - @wso2is/admin.application-templates.v1@1.4.102
  - @wso2is/admin.authentication-flow-builder.v1@2.24.102
  - @wso2is/admin.connections.v1@2.32.12
  - @wso2is/admin.core.v1@2.37.10
  - @wso2is/admin.extensions.v1@2.36.27
  - @wso2is/admin.identity-providers.v1@2.26.102
  - @wso2is/admin.login-flow.ai.v1@2.26.102
  - @wso2is/admin.oidc-scopes.v1@2.25.102
  - @wso2is/admin.organizations.v1@2.26.102
  - @wso2is/admin.roles.v2@2.27.46
  - @wso2is/admin.claims.v1@2.27.12
  - @wso2is/admin.server-configurations.v1@2.32.27
  - @wso2is/admin.api-resources.v2@2.25.102
  - @wso2is/admin.branding.v1@2.27.75
  - @wso2is/admin.feature-gate.v1@1.4.102
  - @wso2is/admin.impersonation.v1@1.6.102
  - @wso2is/admin.secrets.v1@2.25.102
  - @wso2is/admin.template-core.v1@1.5.56
  - @wso2is/admin.userstores.v1@2.26.61
  - @wso2is/admin.wsfed-configuration.v1@2.25.102

## 2.30.101

### Patch Changes

- Updated dependencies [[`0939ecb46c7e1d115924c6da953d2f575ebbf83a`](https://github.com/wso2/identity-apps/commit/0939ecb46c7e1d115924c6da953d2f575ebbf83a)]:
  - @wso2is/i18n@2.16.4
  - @wso2is/admin.core.v1@2.37.9
  - @wso2is/admin.authorization.v1@2.25.41
  - @wso2is/admin.branding.v1@2.27.74
  - @wso2is/admin.claims.v1@2.27.11
  - @wso2is/admin.connections.v1@2.32.11
  - @wso2is/admin.console-settings.v1@2.25.101
  - @wso2is/admin.extensions.v1@2.36.26
  - @wso2is/admin.identity-providers.v1@2.26.101
  - @wso2is/admin.impersonation.v1@1.6.101
  - @wso2is/admin.login-flow.ai.v1@2.26.101
  - @wso2is/admin.oidc-scopes.v1@2.25.101
  - @wso2is/admin.organizations.v1@2.26.101
  - @wso2is/admin.roles.v2@2.27.45
  - @wso2is/admin.secrets.v1@2.25.101
  - @wso2is/admin.server-configurations.v1@2.32.26
  - @wso2is/admin.users.v1@2.30.11
  - @wso2is/admin.userstores.v1@2.26.60
  - @wso2is/admin.wsfed-configuration.v1@2.25.101
  - @wso2is/admin.api-resources.v2@2.25.101
  - @wso2is/admin.application-templates.v1@1.4.101
  - @wso2is/admin.authentication-flow-builder.v1@2.24.101
  - @wso2is/admin.feature-gate.v1@1.4.101
  - @wso2is/admin.template-core.v1@1.5.55

## 2.30.100

### Patch Changes

- [#7343](https://github.com/wso2/identity-apps/pull/7343) [`20852203b5868edd1045c8ea236955076b85cdfc`](https://github.com/wso2/identity-apps/commit/20852203b5868edd1045c8ea236955076b85cdfc) Thanks [@osandamaleesha](https://github.com/osandamaleesha)! - Add Pre update password extension

- Updated dependencies [[`20852203b5868edd1045c8ea236955076b85cdfc`](https://github.com/wso2/identity-apps/commit/20852203b5868edd1045c8ea236955076b85cdfc)]:
  - @wso2is/admin.core.v1@2.37.8
  - @wso2is/i18n@2.16.3
  - @wso2is/admin.application-templates.v1@1.4.100
  - @wso2is/admin.authentication-flow-builder.v1@2.24.100
  - @wso2is/admin.connections.v1@2.32.10
  - @wso2is/admin.console-settings.v1@2.25.100
  - @wso2is/admin.extensions.v1@2.36.25
  - @wso2is/admin.identity-providers.v1@2.26.100
  - @wso2is/admin.login-flow.ai.v1@2.26.100
  - @wso2is/admin.oidc-scopes.v1@2.25.100
  - @wso2is/admin.organizations.v1@2.26.100
  - @wso2is/admin.roles.v2@2.27.44
  - @wso2is/admin.api-resources.v2@2.25.100
  - @wso2is/admin.branding.v1@2.27.73
  - @wso2is/admin.claims.v1@2.27.10
  - @wso2is/admin.feature-gate.v1@1.4.100
  - @wso2is/admin.impersonation.v1@1.6.100
  - @wso2is/admin.secrets.v1@2.25.100
  - @wso2is/admin.server-configurations.v1@2.32.25
  - @wso2is/admin.template-core.v1@1.5.54
  - @wso2is/admin.users.v1@2.30.10
  - @wso2is/admin.userstores.v1@2.26.59
  - @wso2is/admin.wsfed-configuration.v1@2.25.100
  - @wso2is/admin.authorization.v1@2.25.40

## 2.30.99

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.37.7
  - @wso2is/admin.api-resources.v2@2.25.99
  - @wso2is/admin.application-templates.v1@1.4.99
  - @wso2is/admin.authentication-flow-builder.v1@2.24.99
  - @wso2is/admin.branding.v1@2.27.72
  - @wso2is/admin.claims.v1@2.27.9
  - @wso2is/admin.connections.v1@2.32.9
  - @wso2is/admin.console-settings.v1@2.25.99
  - @wso2is/admin.extensions.v1@2.36.24
  - @wso2is/admin.feature-gate.v1@1.4.99
  - @wso2is/admin.identity-providers.v1@2.26.99
  - @wso2is/admin.impersonation.v1@1.6.99
  - @wso2is/admin.login-flow.ai.v1@2.26.99
  - @wso2is/admin.oidc-scopes.v1@2.25.99
  - @wso2is/admin.organizations.v1@2.26.99
  - @wso2is/admin.roles.v2@2.27.43
  - @wso2is/admin.secrets.v1@2.25.99
  - @wso2is/admin.server-configurations.v1@2.32.24
  - @wso2is/admin.template-core.v1@1.5.53
  - @wso2is/admin.users.v1@2.30.9
  - @wso2is/admin.userstores.v1@2.26.58
  - @wso2is/admin.wsfed-configuration.v1@2.25.99

## 2.30.98

### Patch Changes

- [#7366](https://github.com/wso2/identity-apps/pull/7366) [`d875ff4ee1889464749dbb573a80091ef7f76759`](https://github.com/wso2/identity-apps/commit/d875ff4ee1889464749dbb573a80091ef7f76759) Thanks [@Thumimku](https://github.com/Thumimku)! - Change hybrid config from radio btn to check box

- Updated dependencies []:
  - @wso2is/admin.application-templates.v1@1.4.98
  - @wso2is/admin.authentication-flow-builder.v1@2.24.98
  - @wso2is/admin.connections.v1@2.32.8
  - @wso2is/admin.console-settings.v1@2.25.98
  - @wso2is/admin.core.v1@2.37.6
  - @wso2is/admin.extensions.v1@2.36.23
  - @wso2is/admin.identity-providers.v1@2.26.98
  - @wso2is/admin.login-flow.ai.v1@2.26.98
  - @wso2is/admin.oidc-scopes.v1@2.25.98
  - @wso2is/admin.organizations.v1@2.26.98
  - @wso2is/admin.roles.v2@2.27.42
  - @wso2is/admin.api-resources.v2@2.25.98
  - @wso2is/admin.branding.v1@2.27.71
  - @wso2is/admin.claims.v1@2.27.8
  - @wso2is/admin.feature-gate.v1@1.4.98
  - @wso2is/admin.impersonation.v1@1.6.98
  - @wso2is/admin.secrets.v1@2.25.98
  - @wso2is/admin.server-configurations.v1@2.32.23
  - @wso2is/admin.template-core.v1@1.5.52
  - @wso2is/admin.users.v1@2.30.8
  - @wso2is/admin.userstores.v1@2.26.57
  - @wso2is/admin.wsfed-configuration.v1@2.25.98

## 2.30.97

### Patch Changes

- Updated dependencies [[`dfe37eaa32b41e8102d8cbd923602cf71077b92f`](https://github.com/wso2/identity-apps/commit/dfe37eaa32b41e8102d8cbd923602cf71077b92f)]:
  - @wso2is/admin.users.v1@2.30.7
  - @wso2is/admin.claims.v1@2.27.7
  - @wso2is/admin.console-settings.v1@2.25.97
  - @wso2is/admin.core.v1@2.37.5
  - @wso2is/admin.extensions.v1@2.36.22
  - @wso2is/admin.organizations.v1@2.26.97
  - @wso2is/admin.roles.v2@2.27.41
  - @wso2is/admin.server-configurations.v1@2.32.22
  - @wso2is/admin.application-templates.v1@1.4.97
  - @wso2is/admin.authentication-flow-builder.v1@2.24.97
  - @wso2is/admin.connections.v1@2.32.7
  - @wso2is/admin.identity-providers.v1@2.26.97
  - @wso2is/admin.login-flow.ai.v1@2.26.97
  - @wso2is/admin.oidc-scopes.v1@2.25.97
  - @wso2is/admin.api-resources.v2@2.25.97
  - @wso2is/admin.branding.v1@2.27.70
  - @wso2is/admin.feature-gate.v1@1.4.97
  - @wso2is/admin.impersonation.v1@1.6.97
  - @wso2is/admin.secrets.v1@2.25.97
  - @wso2is/admin.template-core.v1@1.5.51
  - @wso2is/admin.userstores.v1@2.26.56
  - @wso2is/admin.wsfed-configuration.v1@2.25.97

## 2.30.96

### Patch Changes

- [#7255](https://github.com/wso2/identity-apps/pull/7255) [`363d4abbf6d2c327f398b4833806c87f1a3883d9`](https://github.com/wso2/identity-apps/commit/363d4abbf6d2c327f398b4833806c87f1a3883d9) Thanks [@sandushi](https://github.com/sandushi)! - Add password reset enforcer authenticator

- Updated dependencies [[`363d4abbf6d2c327f398b4833806c87f1a3883d9`](https://github.com/wso2/identity-apps/commit/363d4abbf6d2c327f398b4833806c87f1a3883d9), [`365c0cf9158518f16d330a8b55173cf2cc673b46`](https://github.com/wso2/identity-apps/commit/365c0cf9158518f16d330a8b55173cf2cc673b46)]:
  - @wso2is/admin.connections.v1@2.32.6
  - @wso2is/admin.users.v1@2.30.6
  - @wso2is/admin.application-templates.v1@1.4.96
  - @wso2is/admin.authentication-flow-builder.v1@2.24.96
  - @wso2is/admin.console-settings.v1@2.25.96
  - @wso2is/admin.core.v1@2.37.4
  - @wso2is/admin.extensions.v1@2.36.21
  - @wso2is/admin.identity-providers.v1@2.26.96
  - @wso2is/admin.login-flow.ai.v1@2.26.96
  - @wso2is/admin.oidc-scopes.v1@2.25.96
  - @wso2is/admin.organizations.v1@2.26.96
  - @wso2is/admin.roles.v2@2.27.40
  - @wso2is/admin.claims.v1@2.27.6
  - @wso2is/admin.server-configurations.v1@2.32.21
  - @wso2is/admin.api-resources.v2@2.25.96
  - @wso2is/admin.branding.v1@2.27.69
  - @wso2is/admin.feature-gate.v1@1.4.96
  - @wso2is/admin.impersonation.v1@1.6.96
  - @wso2is/admin.secrets.v1@2.25.96
  - @wso2is/admin.template-core.v1@1.5.50
  - @wso2is/admin.userstores.v1@2.26.55
  - @wso2is/admin.wsfed-configuration.v1@2.25.96

## 2.30.95

### Patch Changes

- Updated dependencies [[`31b4e92ae73fea1372a03f9aa0511f062030e44f`](https://github.com/wso2/identity-apps/commit/31b4e92ae73fea1372a03f9aa0511f062030e44f)]:
  - @wso2is/admin.extensions.v1@2.36.20
  - @wso2is/admin.claims.v1@2.27.5
  - @wso2is/admin.users.v1@2.30.5
  - @wso2is/admin.core.v1@2.37.3
  - @wso2is/core@2.5.8
  - @wso2is/admin.authentication-flow-builder.v1@2.24.95
  - @wso2is/admin.branding.v1@2.27.68
  - @wso2is/admin.connections.v1@2.32.5
  - @wso2is/admin.console-settings.v1@2.25.95
  - @wso2is/admin.identity-providers.v1@2.26.95
  - @wso2is/admin.organizations.v1@2.26.95
  - @wso2is/admin.roles.v2@2.27.39
  - @wso2is/admin.server-configurations.v1@2.32.20
  - @wso2is/admin.userstores.v1@2.26.54
  - @wso2is/admin.login-flow.ai.v1@2.26.95
  - @wso2is/admin.oidc-scopes.v1@2.25.95
  - @wso2is/admin.api-resources.v2@2.25.95
  - @wso2is/admin.application-templates.v1@1.4.95
  - @wso2is/admin.feature-gate.v1@1.4.95
  - @wso2is/admin.impersonation.v1@1.6.95
  - @wso2is/admin.secrets.v1@2.25.95
  - @wso2is/admin.template-core.v1@1.5.49
  - @wso2is/admin.wsfed-configuration.v1@2.25.95
  - @wso2is/admin.authorization.v1@2.25.39
  - @wso2is/access-control@3.3.12
  - @wso2is/form@2.6.17
  - @wso2is/forms@2.3.13
  - @wso2is/i18n@2.16.2
  - @wso2is/react-components@2.8.24

## 2.30.94

### Patch Changes

- Updated dependencies [[`5d39c0975774564423edebcb268291eb24932e23`](https://github.com/wso2/identity-apps/commit/5d39c0975774564423edebcb268291eb24932e23), [`7de99c9b05b5f11e8350796ba370d54e8b2dc181`](https://github.com/wso2/identity-apps/commit/7de99c9b05b5f11e8350796ba370d54e8b2dc181)]:
  - @wso2is/i18n@2.16.1
  - @wso2is/admin.connections.v1@2.32.4
  - @wso2is/admin.core.v1@2.37.2
  - @wso2is/admin.authorization.v1@2.25.38
  - @wso2is/admin.branding.v1@2.27.67
  - @wso2is/admin.claims.v1@2.27.4
  - @wso2is/admin.console-settings.v1@2.25.94
  - @wso2is/admin.extensions.v1@2.36.19
  - @wso2is/admin.identity-providers.v1@2.26.94
  - @wso2is/admin.impersonation.v1@1.6.94
  - @wso2is/admin.login-flow.ai.v1@2.26.94
  - @wso2is/admin.oidc-scopes.v1@2.25.94
  - @wso2is/admin.organizations.v1@2.26.94
  - @wso2is/admin.roles.v2@2.27.38
  - @wso2is/admin.secrets.v1@2.25.94
  - @wso2is/admin.server-configurations.v1@2.32.19
  - @wso2is/admin.users.v1@2.30.4
  - @wso2is/admin.userstores.v1@2.26.53
  - @wso2is/admin.wsfed-configuration.v1@2.25.94
  - @wso2is/react-components@2.8.23
  - @wso2is/admin.authentication-flow-builder.v1@2.24.94
  - @wso2is/admin.api-resources.v2@2.25.94
  - @wso2is/admin.application-templates.v1@1.4.94
  - @wso2is/admin.feature-gate.v1@1.4.94
  - @wso2is/admin.template-core.v1@1.5.48
  - @wso2is/form@2.6.16

## 2.30.93

### Patch Changes

- Updated dependencies [[`be52c8983d37dca292073fba8885125dbd39e703`](https://github.com/wso2/identity-apps/commit/be52c8983d37dca292073fba8885125dbd39e703)]:
  - @wso2is/admin.branding.v1@2.27.66
  - @wso2is/admin.core.v1@2.37.1
  - @wso2is/admin.application-templates.v1@1.4.93
  - @wso2is/admin.authentication-flow-builder.v1@2.24.93
  - @wso2is/admin.connections.v1@2.32.3
  - @wso2is/admin.console-settings.v1@2.25.93
  - @wso2is/admin.extensions.v1@2.36.18
  - @wso2is/admin.identity-providers.v1@2.26.93
  - @wso2is/admin.login-flow.ai.v1@2.26.93
  - @wso2is/admin.oidc-scopes.v1@2.25.93
  - @wso2is/admin.organizations.v1@2.26.93
  - @wso2is/admin.roles.v2@2.27.37
  - @wso2is/admin.api-resources.v2@2.25.93
  - @wso2is/admin.claims.v1@2.27.3
  - @wso2is/admin.feature-gate.v1@1.4.93
  - @wso2is/admin.impersonation.v1@1.6.93
  - @wso2is/admin.secrets.v1@2.25.93
  - @wso2is/admin.server-configurations.v1@2.32.18
  - @wso2is/admin.template-core.v1@1.5.47
  - @wso2is/admin.users.v1@2.30.3
  - @wso2is/admin.userstores.v1@2.26.52
  - @wso2is/admin.wsfed-configuration.v1@2.25.93

## 2.30.92

### Patch Changes

- [#7351](https://github.com/wso2/identity-apps/pull/7351) [`790ff6bbdbda324a95285d903b04da27a7533b2b`](https://github.com/wso2/identity-apps/commit/790ff6bbdbda324a95285d903b04da27a7533b2b) Thanks [@shanggeeth](https://github.com/shanggeeth)! - Fix an issue where enable signature validation is not updated when certificate alias is enabled

- Updated dependencies [[`363aeec4c658628cf89027a9f81f52f545421842`](https://github.com/wso2/identity-apps/commit/363aeec4c658628cf89027a9f81f52f545421842), [`50b9ac91f7ff1da3f2e9d3d4ec99a84ff16f3523`](https://github.com/wso2/identity-apps/commit/50b9ac91f7ff1da3f2e9d3d4ec99a84ff16f3523), [`abf5c953b8f48db5cdb855e75f5c1b847d1e42f0`](https://github.com/wso2/identity-apps/commit/abf5c953b8f48db5cdb855e75f5c1b847d1e42f0)]:
  - @wso2is/admin.core.v1@2.37.0
  - @wso2is/i18n@2.16.0
  - @wso2is/admin.users.v1@2.30.2
  - @wso2is/core@2.5.7
  - @wso2is/admin.claims.v1@2.27.2
  - @wso2is/admin.api-resources.v2@2.25.92
  - @wso2is/admin.application-templates.v1@1.4.92
  - @wso2is/admin.authentication-flow-builder.v1@2.24.92
  - @wso2is/admin.branding.v1@2.27.65
  - @wso2is/admin.connections.v1@2.32.2
  - @wso2is/admin.console-settings.v1@2.25.92
  - @wso2is/admin.extensions.v1@2.36.17
  - @wso2is/admin.feature-gate.v1@1.4.92
  - @wso2is/admin.identity-providers.v1@2.26.92
  - @wso2is/admin.impersonation.v1@1.6.92
  - @wso2is/admin.login-flow.ai.v1@2.26.92
  - @wso2is/admin.oidc-scopes.v1@2.25.92
  - @wso2is/admin.organizations.v1@2.26.92
  - @wso2is/admin.roles.v2@2.27.36
  - @wso2is/admin.secrets.v1@2.25.92
  - @wso2is/admin.server-configurations.v1@2.32.17
  - @wso2is/admin.template-core.v1@1.5.46
  - @wso2is/admin.userstores.v1@2.26.51
  - @wso2is/admin.wsfed-configuration.v1@2.25.92
  - @wso2is/admin.authorization.v1@2.25.37
  - @wso2is/access-control@3.3.11
  - @wso2is/form@2.6.15
  - @wso2is/forms@2.3.12
  - @wso2is/react-components@2.8.22

## 2.30.91

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.36.1
  - @wso2is/admin.api-resources.v2@2.25.91
  - @wso2is/admin.application-templates.v1@1.4.91
  - @wso2is/admin.authentication-flow-builder.v1@2.24.91
  - @wso2is/admin.branding.v1@2.27.64
  - @wso2is/admin.claims.v1@2.27.1
  - @wso2is/admin.connections.v1@2.32.1
  - @wso2is/admin.console-settings.v1@2.25.91
  - @wso2is/admin.extensions.v1@2.36.16
  - @wso2is/admin.feature-gate.v1@1.4.91
  - @wso2is/admin.identity-providers.v1@2.26.91
  - @wso2is/admin.impersonation.v1@1.6.91
  - @wso2is/admin.login-flow.ai.v1@2.26.91
  - @wso2is/admin.oidc-scopes.v1@2.25.91
  - @wso2is/admin.organizations.v1@2.26.91
  - @wso2is/admin.roles.v2@2.27.35
  - @wso2is/admin.secrets.v1@2.25.91
  - @wso2is/admin.server-configurations.v1@2.32.16
  - @wso2is/admin.template-core.v1@1.5.45
  - @wso2is/admin.users.v1@2.30.1
  - @wso2is/admin.userstores.v1@2.26.50
  - @wso2is/admin.wsfed-configuration.v1@2.25.91

## 2.30.90

### Patch Changes

- Updated dependencies [[`066e6a556b348a29874119fdd30e7779e644db84`](https://github.com/wso2/identity-apps/commit/066e6a556b348a29874119fdd30e7779e644db84)]:
  - @wso2is/admin.connections.v1@2.32.0
  - @wso2is/admin.claims.v1@2.27.0
  - @wso2is/admin.users.v1@2.30.0
  - @wso2is/admin.core.v1@2.36.0
  - @wso2is/admin.authentication-flow-builder.v1@2.24.90
  - @wso2is/admin.extensions.v1@2.36.15
  - @wso2is/admin.identity-providers.v1@2.26.90
  - @wso2is/admin.organizations.v1@2.26.90
  - @wso2is/admin.roles.v2@2.27.34
  - @wso2is/admin.login-flow.ai.v1@2.26.90
  - @wso2is/admin.oidc-scopes.v1@2.25.90
  - @wso2is/admin.console-settings.v1@2.25.90
  - @wso2is/admin.server-configurations.v1@2.32.15
  - @wso2is/admin.api-resources.v2@2.25.90
  - @wso2is/admin.application-templates.v1@1.4.90
  - @wso2is/admin.branding.v1@2.27.63
  - @wso2is/admin.feature-gate.v1@1.4.90
  - @wso2is/admin.impersonation.v1@1.6.90
  - @wso2is/admin.secrets.v1@2.25.90
  - @wso2is/admin.template-core.v1@1.5.44
  - @wso2is/admin.userstores.v1@2.26.49
  - @wso2is/admin.wsfed-configuration.v1@2.25.90

## 2.30.89

### Patch Changes

- Updated dependencies [[`cfe475febd8e3972a545cf12bb86e7fd08d344ea`](https://github.com/wso2/identity-apps/commit/cfe475febd8e3972a545cf12bb86e7fd08d344ea), [`f2c7a35ce347d4ac7e3e15f3f50404c9d701d212`](https://github.com/wso2/identity-apps/commit/f2c7a35ce347d4ac7e3e15f3f50404c9d701d212), [`f6939061baec44323111cd5a09164d1e7a441324`](https://github.com/wso2/identity-apps/commit/f6939061baec44323111cd5a09164d1e7a441324)]:
  - @wso2is/admin.core.v1@2.35.27
  - @wso2is/i18n@2.15.2
  - @wso2is/admin.api-resources.v2@2.25.89
  - @wso2is/admin.application-templates.v1@1.4.89
  - @wso2is/admin.authentication-flow-builder.v1@2.24.89
  - @wso2is/admin.branding.v1@2.27.62
  - @wso2is/admin.claims.v1@2.26.48
  - @wso2is/admin.connections.v1@2.31.5
  - @wso2is/admin.console-settings.v1@2.25.89
  - @wso2is/admin.extensions.v1@2.36.14
  - @wso2is/admin.feature-gate.v1@1.4.89
  - @wso2is/admin.identity-providers.v1@2.26.89
  - @wso2is/admin.impersonation.v1@1.6.89
  - @wso2is/admin.login-flow.ai.v1@2.26.89
  - @wso2is/admin.oidc-scopes.v1@2.25.89
  - @wso2is/admin.organizations.v1@2.26.89
  - @wso2is/admin.roles.v2@2.27.33
  - @wso2is/admin.secrets.v1@2.25.89
  - @wso2is/admin.server-configurations.v1@2.32.14
  - @wso2is/admin.template-core.v1@1.5.43
  - @wso2is/admin.users.v1@2.29.48
  - @wso2is/admin.userstores.v1@2.26.48
  - @wso2is/admin.wsfed-configuration.v1@2.25.89
  - @wso2is/admin.authorization.v1@2.25.36

## 2.30.88

### Patch Changes

- Updated dependencies [[`ad9d93a8a57e076b40ef78674ed0242e8bbeca91`](https://github.com/wso2/identity-apps/commit/ad9d93a8a57e076b40ef78674ed0242e8bbeca91)]:
  - @wso2is/admin.organizations.v1@2.26.88
  - @wso2is/admin.api-resources.v2@2.25.88
  - @wso2is/admin.authentication-flow-builder.v1@2.24.88
  - @wso2is/admin.branding.v1@2.27.61
  - @wso2is/admin.connections.v1@2.31.4
  - @wso2is/admin.console-settings.v1@2.25.88
  - @wso2is/admin.core.v1@2.35.26
  - @wso2is/admin.extensions.v1@2.36.13
  - @wso2is/admin.feature-gate.v1@1.4.88
  - @wso2is/admin.identity-providers.v1@2.26.88
  - @wso2is/admin.login-flow.ai.v1@2.26.88
  - @wso2is/admin.roles.v2@2.27.32
  - @wso2is/admin.server-configurations.v1@2.32.13
  - @wso2is/admin.users.v1@2.29.47
  - @wso2is/admin.application-templates.v1@1.4.88
  - @wso2is/admin.oidc-scopes.v1@2.25.88
  - @wso2is/admin.claims.v1@2.26.47
  - @wso2is/admin.impersonation.v1@1.6.88
  - @wso2is/admin.secrets.v1@2.25.88
  - @wso2is/admin.template-core.v1@1.5.42
  - @wso2is/admin.userstores.v1@2.26.47
  - @wso2is/admin.wsfed-configuration.v1@2.25.88

## 2.30.87

### Patch Changes

- [#7321](https://github.com/wso2/identity-apps/pull/7321) [`cbe83e7ecee7bd19053fdb554e4f73ab279ec2e8`](https://github.com/wso2/identity-apps/commit/cbe83e7ecee7bd19053fdb554e4f73ab279ec2e8) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Remove barrel files in @wso2is/admin.branding.v1 module

- Updated dependencies [[`cbe83e7ecee7bd19053fdb554e4f73ab279ec2e8`](https://github.com/wso2/identity-apps/commit/cbe83e7ecee7bd19053fdb554e4f73ab279ec2e8), [`ed6e0a5dfe66c7ef786cff892008fd74fac10e2b`](https://github.com/wso2/identity-apps/commit/ed6e0a5dfe66c7ef786cff892008fd74fac10e2b)]:
  - @wso2is/admin.branding.v1@2.27.60
  - @wso2is/admin.users.v1@2.29.46
  - @wso2is/admin.core.v1@2.35.25
  - @wso2is/admin.application-templates.v1@1.4.87
  - @wso2is/admin.authentication-flow-builder.v1@2.24.87
  - @wso2is/admin.connections.v1@2.31.3
  - @wso2is/admin.console-settings.v1@2.25.87
  - @wso2is/admin.extensions.v1@2.36.12
  - @wso2is/admin.identity-providers.v1@2.26.87
  - @wso2is/admin.login-flow.ai.v1@2.26.87
  - @wso2is/admin.oidc-scopes.v1@2.25.87
  - @wso2is/admin.organizations.v1@2.26.87
  - @wso2is/admin.roles.v2@2.27.31
  - @wso2is/admin.claims.v1@2.26.46
  - @wso2is/admin.server-configurations.v1@2.32.12
  - @wso2is/admin.api-resources.v2@2.25.87
  - @wso2is/admin.feature-gate.v1@1.4.87
  - @wso2is/admin.impersonation.v1@1.6.87
  - @wso2is/admin.secrets.v1@2.25.87
  - @wso2is/admin.template-core.v1@1.5.41
  - @wso2is/admin.userstores.v1@2.26.46
  - @wso2is/admin.wsfed-configuration.v1@2.25.87

## 2.30.86

### Patch Changes

- Updated dependencies [[`4497e3e2a3ec1ea0ca94aad71d3bd8580e3f1b98`](https://github.com/wso2/identity-apps/commit/4497e3e2a3ec1ea0ca94aad71d3bd8580e3f1b98)]:
  - @wso2is/admin.claims.v1@2.26.45
  - @wso2is/core@2.5.6
  - @wso2is/i18n@2.15.1
  - @wso2is/admin.connections.v1@2.31.2
  - @wso2is/admin.core.v1@2.35.24
  - @wso2is/admin.extensions.v1@2.36.11
  - @wso2is/admin.identity-providers.v1@2.26.86
  - @wso2is/admin.login-flow.ai.v1@2.26.86
  - @wso2is/admin.oidc-scopes.v1@2.25.86
  - @wso2is/admin.users.v1@2.29.45
  - @wso2is/admin.api-resources.v2@2.25.86
  - @wso2is/admin.authentication-flow-builder.v1@2.24.86
  - @wso2is/admin.authorization.v1@2.25.35
  - @wso2is/admin.branding.v1@2.27.59
  - @wso2is/admin.console-settings.v1@2.25.86
  - @wso2is/admin.feature-gate.v1@1.4.86
  - @wso2is/admin.impersonation.v1@1.6.86
  - @wso2is/admin.organizations.v1@2.26.86
  - @wso2is/admin.roles.v2@2.27.30
  - @wso2is/admin.secrets.v1@2.25.86
  - @wso2is/admin.server-configurations.v1@2.32.11
  - @wso2is/admin.template-core.v1@1.5.40
  - @wso2is/admin.userstores.v1@2.26.45
  - @wso2is/admin.wsfed-configuration.v1@2.25.86
  - @wso2is/access-control@3.3.10
  - @wso2is/form@2.6.14
  - @wso2is/forms@2.3.11
  - @wso2is/react-components@2.8.21
  - @wso2is/admin.application-templates.v1@1.4.86

## 2.30.85

### Patch Changes

- [#7326](https://github.com/wso2/identity-apps/pull/7326) [`fe7fe766fc92bca1f6ac5f6ba0b43312923b8c27`](https://github.com/wso2/identity-apps/commit/fe7fe766fc92bca1f6ac5f6ba0b43312923b8c27) Thanks [@adibmbrk](https://github.com/adibmbrk)! - Fix icon color not changing when info tab is active in application edit

- Updated dependencies []:
  - @wso2is/admin.application-templates.v1@1.4.85
  - @wso2is/admin.authentication-flow-builder.v1@2.24.85
  - @wso2is/admin.connections.v1@2.31.1
  - @wso2is/admin.console-settings.v1@2.25.85
  - @wso2is/admin.core.v1@2.35.23
  - @wso2is/admin.extensions.v1@2.36.10
  - @wso2is/admin.identity-providers.v1@2.26.85
  - @wso2is/admin.login-flow.ai.v1@2.26.85
  - @wso2is/admin.oidc-scopes.v1@2.25.85
  - @wso2is/admin.organizations.v1@2.26.85
  - @wso2is/admin.roles.v2@2.27.29
  - @wso2is/admin.api-resources.v2@2.25.85
  - @wso2is/admin.branding.v1@2.27.58
  - @wso2is/admin.claims.v1@2.26.44
  - @wso2is/admin.feature-gate.v1@1.4.85
  - @wso2is/admin.impersonation.v1@1.6.85
  - @wso2is/admin.secrets.v1@2.25.85
  - @wso2is/admin.server-configurations.v1@2.32.10
  - @wso2is/admin.template-core.v1@1.5.39
  - @wso2is/admin.users.v1@2.29.44
  - @wso2is/admin.userstores.v1@2.26.44
  - @wso2is/admin.wsfed-configuration.v1@2.25.85

## 2.30.84

### Patch Changes

- [#7318](https://github.com/wso2/identity-apps/pull/7318) [`23bd7d4f6d6d70d789ad7115ffd1fbec742455a6`](https://github.com/wso2/identity-apps/commit/23bd7d4f6d6d70d789ad7115ffd1fbec742455a6) Thanks [@JeethJJ](https://github.com/JeethJJ)! - Bump oxygen version and enable active policy view.

* [#7313](https://github.com/wso2/identity-apps/pull/7313) [`ad63bbe54541ed6b28e1f254f3e7f5e7b6767d7b`](https://github.com/wso2/identity-apps/commit/ad63bbe54541ed6b28e1f254f3e7f5e7b6767d7b) Thanks [@JeethJJ](https://github.com/JeethJJ)! - Bump oxygen version

* Updated dependencies [[`9ecf97c14319c2af32a0ef375c02c4b70cf159d5`](https://github.com/wso2/identity-apps/commit/9ecf97c14319c2af32a0ef375c02c4b70cf159d5), [`23bd7d4f6d6d70d789ad7115ffd1fbec742455a6`](https://github.com/wso2/identity-apps/commit/23bd7d4f6d6d70d789ad7115ffd1fbec742455a6), [`ad63bbe54541ed6b28e1f254f3e7f5e7b6767d7b`](https://github.com/wso2/identity-apps/commit/ad63bbe54541ed6b28e1f254f3e7f5e7b6767d7b), [`5a5577aacf0a12d03246c9b829c8168296b37dcf`](https://github.com/wso2/identity-apps/commit/5a5577aacf0a12d03246c9b829c8168296b37dcf)]:
  - @wso2is/admin.connections.v1@2.31.0
  - @wso2is/i18n@2.15.0
  - @wso2is/admin.authentication-flow-builder.v1@2.24.84
  - @wso2is/admin.application-templates.v1@1.4.84
  - @wso2is/admin.server-configurations.v1@2.32.9
  - @wso2is/admin.wsfed-configuration.v1@2.25.84
  - @wso2is/admin.identity-providers.v1@2.26.84
  - @wso2is/admin.console-settings.v1@2.25.84
  - @wso2is/admin.api-resources.v2@2.25.84
  - @wso2is/admin.authorization.v1@2.25.34
  - @wso2is/admin.impersonation.v1@1.6.84
  - @wso2is/admin.login-flow.ai.v1@2.26.84
  - @wso2is/admin.organizations.v1@2.26.84
  - @wso2is/admin.template-core.v1@1.5.38
  - @wso2is/admin.feature-gate.v1@1.4.84
  - @wso2is/admin.oidc-scopes.v1@2.25.84
  - @wso2is/admin.extensions.v1@2.36.9
  - @wso2is/admin.userstores.v1@2.26.43
  - @wso2is/admin.branding.v1@2.27.57
  - @wso2is/admin.secrets.v1@2.25.84
  - @wso2is/admin.claims.v1@2.26.43
  - @wso2is/react-components@2.8.20
  - @wso2is/admin.roles.v2@2.27.28
  - @wso2is/admin.users.v1@2.29.43
  - @wso2is/admin.core.v1@2.35.22
  - @wso2is/form@2.6.13

## 2.30.83

### Patch Changes

- [#7297](https://github.com/wso2/identity-apps/pull/7297) [`647e28cd3e4ba79e2d016cbbcd343c007a487a7f`](https://github.com/wso2/identity-apps/commit/647e28cd3e4ba79e2d016cbbcd343c007a487a7f) Thanks [@shanggeeth](https://github.com/shanggeeth)! - Enable request signature validation checkbox when signature validation with certificate alias is enabled

* [#7306](https://github.com/wso2/identity-apps/pull/7306) [`f9db643943377216b8525a183f3ad4855a3bd4af`](https://github.com/wso2/identity-apps/commit/f9db643943377216b8525a183f3ad4855a3bd4af) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Update oxygen-ui to 2.2.0

* Updated dependencies [[`f9db643943377216b8525a183f3ad4855a3bd4af`](https://github.com/wso2/identity-apps/commit/f9db643943377216b8525a183f3ad4855a3bd4af), [`afd3f3bb5aae4dab8dc85ea58fb529af057e9095`](https://github.com/wso2/identity-apps/commit/afd3f3bb5aae4dab8dc85ea58fb529af057e9095)]:
  - @wso2is/admin.authentication-flow-builder.v1@2.24.83
  - @wso2is/admin.server-configurations.v1@2.32.8
  - @wso2is/admin.wsfed-configuration.v1@2.25.83
  - @wso2is/admin.identity-providers.v1@2.26.83
  - @wso2is/admin.console-settings.v1@2.25.83
  - @wso2is/admin.api-resources.v2@2.25.83
  - @wso2is/admin.authorization.v1@2.25.33
  - @wso2is/admin.impersonation.v1@1.6.83
  - @wso2is/admin.login-flow.ai.v1@2.26.83
  - @wso2is/admin.organizations.v1@2.26.83
  - @wso2is/admin.feature-gate.v1@1.4.83
  - @wso2is/admin.connections.v1@2.30.19
  - @wso2is/admin.oidc-scopes.v1@2.25.83
  - @wso2is/admin.extensions.v1@2.36.8
  - @wso2is/admin.userstores.v1@2.26.42
  - @wso2is/admin.branding.v1@2.27.56
  - @wso2is/admin.secrets.v1@2.25.83
  - @wso2is/admin.claims.v1@2.26.42
  - @wso2is/react-components@2.8.19
  - @wso2is/admin.roles.v2@2.27.27
  - @wso2is/admin.users.v1@2.29.42
  - @wso2is/admin.core.v1@2.35.21
  - @wso2is/admin.application-templates.v1@1.4.83
  - @wso2is/form@2.6.12
  - @wso2is/admin.template-core.v1@1.5.37

## 2.30.82

### Patch Changes

- Updated dependencies [[`6380a4e6899b0659684c143dd475c48ba7668a50`](https://github.com/wso2/identity-apps/commit/6380a4e6899b0659684c143dd475c48ba7668a50)]:
  - @wso2is/admin.roles.v2@2.27.26
  - @wso2is/admin.connections.v1@2.30.18
  - @wso2is/admin.console-settings.v1@2.25.82
  - @wso2is/admin.core.v1@2.35.20
  - @wso2is/admin.extensions.v1@2.36.7
  - @wso2is/admin.identity-providers.v1@2.26.82
  - @wso2is/admin.organizations.v1@2.26.82
  - @wso2is/admin.users.v1@2.29.41
  - @wso2is/admin.application-templates.v1@1.4.82
  - @wso2is/admin.authentication-flow-builder.v1@2.24.82
  - @wso2is/admin.login-flow.ai.v1@2.26.82
  - @wso2is/admin.oidc-scopes.v1@2.25.82
  - @wso2is/admin.api-resources.v2@2.25.82
  - @wso2is/admin.branding.v1@2.27.55
  - @wso2is/admin.claims.v1@2.26.41
  - @wso2is/admin.feature-gate.v1@1.4.82
  - @wso2is/admin.impersonation.v1@1.6.82
  - @wso2is/admin.secrets.v1@2.25.82
  - @wso2is/admin.server-configurations.v1@2.32.7
  - @wso2is/admin.template-core.v1@1.5.36
  - @wso2is/admin.userstores.v1@2.26.41
  - @wso2is/admin.wsfed-configuration.v1@2.25.82

## 2.30.81

### Patch Changes

- Updated dependencies [[`d18c7c8d774be7063e00ab9ccfd8edb65b77ff13`](https://github.com/wso2/identity-apps/commit/d18c7c8d774be7063e00ab9ccfd8edb65b77ff13)]:
  - @wso2is/admin.organizations.v1@2.26.81
  - @wso2is/admin.api-resources.v2@2.25.81
  - @wso2is/admin.authentication-flow-builder.v1@2.24.81
  - @wso2is/admin.branding.v1@2.27.54
  - @wso2is/admin.connections.v1@2.30.17
  - @wso2is/admin.console-settings.v1@2.25.81
  - @wso2is/admin.core.v1@2.35.19
  - @wso2is/admin.extensions.v1@2.36.6
  - @wso2is/admin.feature-gate.v1@1.4.81
  - @wso2is/admin.identity-providers.v1@2.26.81
  - @wso2is/admin.login-flow.ai.v1@2.26.81
  - @wso2is/admin.roles.v2@2.27.25
  - @wso2is/admin.server-configurations.v1@2.32.6
  - @wso2is/admin.users.v1@2.29.40
  - @wso2is/admin.application-templates.v1@1.4.81
  - @wso2is/admin.oidc-scopes.v1@2.25.81
  - @wso2is/admin.claims.v1@2.26.40
  - @wso2is/admin.impersonation.v1@1.6.81
  - @wso2is/admin.secrets.v1@2.25.81
  - @wso2is/admin.template-core.v1@1.5.35
  - @wso2is/admin.userstores.v1@2.26.40
  - @wso2is/admin.wsfed-configuration.v1@2.25.81

## 2.30.80

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.authorization.v1@2.25.32
  - @wso2is/admin.branding.v1@2.27.53
  - @wso2is/admin.claims.v1@2.26.39
  - @wso2is/admin.connections.v1@2.30.16
  - @wso2is/admin.console-settings.v1@2.25.80
  - @wso2is/admin.extensions.v1@2.36.5
  - @wso2is/admin.identity-providers.v1@2.26.80
  - @wso2is/admin.impersonation.v1@1.6.80
  - @wso2is/admin.login-flow.ai.v1@2.26.80
  - @wso2is/admin.oidc-scopes.v1@2.25.80
  - @wso2is/admin.organizations.v1@2.26.80
  - @wso2is/admin.roles.v2@2.27.24
  - @wso2is/admin.secrets.v1@2.25.80
  - @wso2is/admin.server-configurations.v1@2.32.5
  - @wso2is/admin.users.v1@2.29.39
  - @wso2is/admin.userstores.v1@2.26.39
  - @wso2is/admin.wsfed-configuration.v1@2.25.80
  - @wso2is/react-components@2.8.18
  - @wso2is/admin.core.v1@2.35.18
  - @wso2is/admin.authentication-flow-builder.v1@2.24.80
  - @wso2is/admin.api-resources.v2@2.25.80
  - @wso2is/admin.feature-gate.v1@1.4.80
  - @wso2is/form@2.6.11
  - @wso2is/admin.application-templates.v1@1.4.80
  - @wso2is/admin.template-core.v1@1.5.34

## 2.30.79

### Patch Changes

- Updated dependencies [[`c1394df22ae507e372f5b7e091be2dceb581d5e0`](https://github.com/wso2/identity-apps/commit/c1394df22ae507e372f5b7e091be2dceb581d5e0)]:
  - @wso2is/admin.users.v1@2.29.38
  - @wso2is/admin.claims.v1@2.26.38
  - @wso2is/admin.console-settings.v1@2.25.79
  - @wso2is/admin.core.v1@2.35.17
  - @wso2is/admin.extensions.v1@2.36.4
  - @wso2is/admin.organizations.v1@2.26.79
  - @wso2is/admin.roles.v2@2.27.23
  - @wso2is/admin.server-configurations.v1@2.32.4
  - @wso2is/admin.application-templates.v1@1.4.79
  - @wso2is/admin.authentication-flow-builder.v1@2.24.79
  - @wso2is/admin.connections.v1@2.30.15
  - @wso2is/admin.identity-providers.v1@2.26.79
  - @wso2is/admin.login-flow.ai.v1@2.26.79
  - @wso2is/admin.oidc-scopes.v1@2.25.79
  - @wso2is/admin.api-resources.v2@2.25.79
  - @wso2is/admin.branding.v1@2.27.52
  - @wso2is/admin.feature-gate.v1@1.4.79
  - @wso2is/admin.impersonation.v1@1.6.79
  - @wso2is/admin.secrets.v1@2.25.79
  - @wso2is/admin.template-core.v1@1.5.33
  - @wso2is/admin.userstores.v1@2.26.38
  - @wso2is/admin.wsfed-configuration.v1@2.25.79

## 2.30.78

### Patch Changes

- [#7236](https://github.com/wso2/identity-apps/pull/7236) [`e7d200f21f5a9d6113dba7959b07a0b96bc8d118`](https://github.com/wso2/identity-apps/commit/e7d200f21f5a9d6113dba7959b07a0b96bc8d118) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Fix some circular dependencies

- Updated dependencies [[`e7d200f21f5a9d6113dba7959b07a0b96bc8d118`](https://github.com/wso2/identity-apps/commit/e7d200f21f5a9d6113dba7959b07a0b96bc8d118)]:
  - @wso2is/admin.roles.v2@2.27.22
  - @wso2is/admin.users.v1@2.29.37
  - @wso2is/admin.core.v1@2.35.16
  - @wso2is/forms@2.3.10
  - @wso2is/admin.application-templates.v1@1.4.78
  - @wso2is/admin.authentication-flow-builder.v1@2.24.78
  - @wso2is/admin.connections.v1@2.30.14
  - @wso2is/admin.console-settings.v1@2.25.78
  - @wso2is/admin.extensions.v1@2.36.3
  - @wso2is/admin.identity-providers.v1@2.26.78
  - @wso2is/admin.login-flow.ai.v1@2.26.78
  - @wso2is/admin.oidc-scopes.v1@2.25.78
  - @wso2is/admin.organizations.v1@2.26.78
  - @wso2is/admin.claims.v1@2.26.37
  - @wso2is/admin.server-configurations.v1@2.32.3
  - @wso2is/admin.api-resources.v2@2.25.78
  - @wso2is/admin.branding.v1@2.27.51
  - @wso2is/admin.feature-gate.v1@1.4.78
  - @wso2is/admin.impersonation.v1@1.6.78
  - @wso2is/admin.secrets.v1@2.25.78
  - @wso2is/admin.template-core.v1@1.5.32
  - @wso2is/admin.userstores.v1@2.26.37
  - @wso2is/admin.wsfed-configuration.v1@2.25.78
  - @wso2is/admin.authorization.v1@2.25.31

## 2.30.77

### Patch Changes

- Updated dependencies [[`cbe2f57e1804353fda6f7c3d49a09cfddb3bea69`](https://github.com/wso2/identity-apps/commit/cbe2f57e1804353fda6f7c3d49a09cfddb3bea69)]:
  - @wso2is/admin.roles.v2@2.27.21
  - @wso2is/admin.connections.v1@2.30.13
  - @wso2is/admin.console-settings.v1@2.25.77
  - @wso2is/admin.core.v1@2.35.15
  - @wso2is/admin.extensions.v1@2.36.2
  - @wso2is/admin.identity-providers.v1@2.26.77
  - @wso2is/admin.organizations.v1@2.26.77
  - @wso2is/admin.users.v1@2.29.36
  - @wso2is/admin.application-templates.v1@1.4.77
  - @wso2is/admin.authentication-flow-builder.v1@2.24.77
  - @wso2is/admin.login-flow.ai.v1@2.26.77
  - @wso2is/admin.oidc-scopes.v1@2.25.77
  - @wso2is/admin.api-resources.v2@2.25.77
  - @wso2is/admin.branding.v1@2.27.50
  - @wso2is/admin.claims.v1@2.26.36
  - @wso2is/admin.feature-gate.v1@1.4.77
  - @wso2is/admin.impersonation.v1@1.6.77
  - @wso2is/admin.secrets.v1@2.25.77
  - @wso2is/admin.server-configurations.v1@2.32.2
  - @wso2is/admin.template-core.v1@1.5.31
  - @wso2is/admin.userstores.v1@2.26.36
  - @wso2is/admin.wsfed-configuration.v1@2.25.77

## 2.30.76

### Patch Changes

- [#7235](https://github.com/wso2/identity-apps/pull/7235) [`c2568dbe95e01427899dbb6c71c6e04d8941e308`](https://github.com/wso2/identity-apps/commit/c2568dbe95e01427899dbb6c71c6e04d8941e308) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Move common i18n extensions in console app to i18n module

- Updated dependencies [[`c2568dbe95e01427899dbb6c71c6e04d8941e308`](https://github.com/wso2/identity-apps/commit/c2568dbe95e01427899dbb6c71c6e04d8941e308)]:
  - @wso2is/admin.server-configurations.v1@2.32.1
  - @wso2is/admin.api-resources.v2@2.25.76
  - @wso2is/admin.login-flow.ai.v1@2.26.76
  - @wso2is/admin.organizations.v1@2.26.76
  - @wso2is/admin.extensions.v1@2.36.1
  - @wso2is/admin.claims.v1@2.26.35
  - @wso2is/admin.roles.v2@2.27.20
  - @wso2is/admin.users.v1@2.29.35
  - @wso2is/admin.core.v1@2.35.14
  - @wso2is/i18n@2.14.6
  - @wso2is/admin.authentication-flow-builder.v1@2.24.76
  - @wso2is/admin.branding.v1@2.27.49
  - @wso2is/admin.console-settings.v1@2.25.76
  - @wso2is/admin.identity-providers.v1@2.26.76
  - @wso2is/admin.impersonation.v1@1.6.76
  - @wso2is/admin.userstores.v1@2.26.35
  - @wso2is/admin.connections.v1@2.30.12
  - @wso2is/admin.feature-gate.v1@1.4.76
  - @wso2is/admin.application-templates.v1@1.4.76
  - @wso2is/admin.oidc-scopes.v1@2.25.76
  - @wso2is/admin.secrets.v1@2.25.76
  - @wso2is/admin.template-core.v1@1.5.30
  - @wso2is/admin.wsfed-configuration.v1@2.25.76
  - @wso2is/admin.authorization.v1@2.25.30
  - @wso2is/react-components@2.8.17
  - @wso2is/form@2.6.10

## 2.30.75

### Patch Changes

- Updated dependencies [[`721be7bcde74a5db48fd4ee981e336e37d35ab00`](https://github.com/wso2/identity-apps/commit/721be7bcde74a5db48fd4ee981e336e37d35ab00), [`c01fab399c1832cfe7551229f608a8ff1020b7e8`](https://github.com/wso2/identity-apps/commit/c01fab399c1832cfe7551229f608a8ff1020b7e8)]:
  - @wso2is/admin.server-configurations.v1@2.32.0
  - @wso2is/admin.extensions.v1@2.36.0
  - @wso2is/admin.roles.v2@2.27.19
  - @wso2is/core@2.5.5
  - @wso2is/i18n@2.14.5
  - @wso2is/admin.authentication-flow-builder.v1@2.24.75
  - @wso2is/admin.branding.v1@2.27.48
  - @wso2is/admin.claims.v1@2.26.34
  - @wso2is/admin.console-settings.v1@2.25.75
  - @wso2is/admin.core.v1@2.35.13
  - @wso2is/admin.identity-providers.v1@2.26.75
  - @wso2is/admin.impersonation.v1@1.6.75
  - @wso2is/admin.users.v1@2.29.34
  - @wso2is/admin.connections.v1@2.30.11
  - @wso2is/admin.organizations.v1@2.26.75
  - @wso2is/admin.userstores.v1@2.26.34
  - @wso2is/admin.api-resources.v2@2.25.75
  - @wso2is/admin.authorization.v1@2.25.29
  - @wso2is/admin.feature-gate.v1@1.4.75
  - @wso2is/admin.login-flow.ai.v1@2.26.75
  - @wso2is/admin.oidc-scopes.v1@2.25.75
  - @wso2is/admin.secrets.v1@2.25.75
  - @wso2is/admin.template-core.v1@1.5.29
  - @wso2is/admin.wsfed-configuration.v1@2.25.75
  - @wso2is/access-control@3.3.9
  - @wso2is/form@2.6.9
  - @wso2is/forms@2.3.9
  - @wso2is/react-components@2.8.16
  - @wso2is/admin.application-templates.v1@1.4.75

## 2.30.74

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.authorization.v1@2.25.28
  - @wso2is/admin.branding.v1@2.27.47
  - @wso2is/admin.claims.v1@2.26.33
  - @wso2is/admin.connections.v1@2.30.10
  - @wso2is/admin.console-settings.v1@2.25.74
  - @wso2is/admin.extensions.v1@2.35.33
  - @wso2is/admin.identity-providers.v1@2.26.74
  - @wso2is/admin.impersonation.v1@1.6.74
  - @wso2is/admin.login-flow.ai.v1@2.26.74
  - @wso2is/admin.oidc-scopes.v1@2.25.74
  - @wso2is/admin.organizations.v1@2.26.74
  - @wso2is/admin.roles.v2@2.27.18
  - @wso2is/admin.secrets.v1@2.25.74
  - @wso2is/admin.server-configurations.v1@2.31.12
  - @wso2is/admin.users.v1@2.29.33
  - @wso2is/admin.userstores.v1@2.26.33
  - @wso2is/admin.wsfed-configuration.v1@2.25.74
  - @wso2is/react-components@2.8.15
  - @wso2is/admin.core.v1@2.35.12
  - @wso2is/admin.authentication-flow-builder.v1@2.24.74
  - @wso2is/admin.api-resources.v2@2.25.74
  - @wso2is/admin.feature-gate.v1@1.4.74
  - @wso2is/form@2.6.8
  - @wso2is/admin.application-templates.v1@1.4.74
  - @wso2is/admin.template-core.v1@1.5.28

## 2.30.73

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.extensions.v1@2.35.32
  - @wso2is/admin.authentication-flow-builder.v1@2.24.73
  - @wso2is/admin.branding.v1@2.27.46
  - @wso2is/admin.claims.v1@2.26.32
  - @wso2is/admin.connections.v1@2.30.9
  - @wso2is/admin.console-settings.v1@2.25.73
  - @wso2is/admin.core.v1@2.35.11
  - @wso2is/admin.identity-providers.v1@2.26.73
  - @wso2is/admin.organizations.v1@2.26.73
  - @wso2is/admin.roles.v2@2.27.17
  - @wso2is/admin.server-configurations.v1@2.31.11
  - @wso2is/admin.users.v1@2.29.32
  - @wso2is/admin.userstores.v1@2.26.32
  - @wso2is/admin.application-templates.v1@1.4.73
  - @wso2is/admin.login-flow.ai.v1@2.26.73
  - @wso2is/admin.oidc-scopes.v1@2.25.73
  - @wso2is/admin.api-resources.v2@2.25.73
  - @wso2is/admin.feature-gate.v1@1.4.73
  - @wso2is/admin.impersonation.v1@1.6.73
  - @wso2is/admin.secrets.v1@2.25.73
  - @wso2is/admin.template-core.v1@1.5.27
  - @wso2is/admin.wsfed-configuration.v1@2.25.73

## 2.30.72

### Patch Changes

- [#7239](https://github.com/wso2/identity-apps/pull/7239) [`398c39ec452d460994a3a0a6425115678538e49b`](https://github.com/wso2/identity-apps/commit/398c39ec452d460994a3a0a6425115678538e49b) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Add the option to modify the primary user store domain name in console and myaccount apps

- Updated dependencies [[`398c39ec452d460994a3a0a6425115678538e49b`](https://github.com/wso2/identity-apps/commit/398c39ec452d460994a3a0a6425115678538e49b)]:
  - @wso2is/admin.console-settings.v1@2.25.72
  - @wso2is/admin.organizations.v1@2.26.72
  - @wso2is/admin.connections.v1@2.30.8
  - @wso2is/admin.extensions.v1@2.35.31
  - @wso2is/admin.claims.v1@2.26.31
  - @wso2is/react-components@2.8.14
  - @wso2is/admin.roles.v2@2.27.16
  - @wso2is/admin.users.v1@2.29.31
  - @wso2is/admin.core.v1@2.35.10
  - @wso2is/core@2.5.4
  - @wso2is/admin.api-resources.v2@2.25.72
  - @wso2is/admin.authentication-flow-builder.v1@2.24.72
  - @wso2is/admin.branding.v1@2.27.45
  - @wso2is/admin.feature-gate.v1@1.4.72
  - @wso2is/admin.identity-providers.v1@2.26.72
  - @wso2is/admin.login-flow.ai.v1@2.26.72
  - @wso2is/admin.server-configurations.v1@2.31.10
  - @wso2is/admin.application-templates.v1@1.4.72
  - @wso2is/admin.oidc-scopes.v1@2.25.72
  - @wso2is/admin.userstores.v1@2.26.31
  - @wso2is/admin.authorization.v1@2.25.27
  - @wso2is/admin.impersonation.v1@1.6.72
  - @wso2is/admin.secrets.v1@2.25.72
  - @wso2is/admin.wsfed-configuration.v1@2.25.72
  - @wso2is/form@2.6.7
  - @wso2is/admin.template-core.v1@1.5.26
  - @wso2is/access-control@3.3.8
  - @wso2is/forms@2.3.8
  - @wso2is/i18n@2.14.4

## 2.30.71

### Patch Changes

- Updated dependencies [[`a7a437f20784d7b7423a195f5f9fe0682bc28235`](https://github.com/wso2/identity-apps/commit/a7a437f20784d7b7423a195f5f9fe0682bc28235)]:
  - @wso2is/admin.console-settings.v1@2.25.71
  - @wso2is/admin.users.v1@2.29.30
  - @wso2is/admin.core.v1@2.35.9
  - @wso2is/admin.connections.v1@2.30.7
  - @wso2is/admin.claims.v1@2.26.30
  - @wso2is/admin.extensions.v1@2.35.30
  - @wso2is/admin.organizations.v1@2.26.71
  - @wso2is/admin.roles.v2@2.27.15
  - @wso2is/admin.server-configurations.v1@2.31.9
  - @wso2is/admin.api-resources.v2@2.25.71
  - @wso2is/admin.application-templates.v1@1.4.71
  - @wso2is/admin.authentication-flow-builder.v1@2.24.71
  - @wso2is/admin.branding.v1@2.27.44
  - @wso2is/admin.feature-gate.v1@1.4.71
  - @wso2is/admin.identity-providers.v1@2.26.71
  - @wso2is/admin.impersonation.v1@1.6.71
  - @wso2is/admin.login-flow.ai.v1@2.26.71
  - @wso2is/admin.oidc-scopes.v1@2.25.71
  - @wso2is/admin.secrets.v1@2.25.71
  - @wso2is/admin.template-core.v1@1.5.25
  - @wso2is/admin.userstores.v1@2.26.30
  - @wso2is/admin.wsfed-configuration.v1@2.25.71

## 2.30.70

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.claims.v1@2.26.29
  - @wso2is/admin.core.v1@2.35.8
  - @wso2is/admin.extensions.v1@2.35.29
  - @wso2is/admin.server-configurations.v1@2.31.8
  - @wso2is/admin.users.v1@2.29.29
  - @wso2is/admin.connections.v1@2.30.6
  - @wso2is/admin.identity-providers.v1@2.26.70
  - @wso2is/admin.login-flow.ai.v1@2.26.70
  - @wso2is/admin.oidc-scopes.v1@2.25.70
  - @wso2is/admin.api-resources.v2@2.25.70
  - @wso2is/admin.application-templates.v1@1.4.70
  - @wso2is/admin.authentication-flow-builder.v1@2.24.70
  - @wso2is/admin.branding.v1@2.27.43
  - @wso2is/admin.console-settings.v1@2.25.70
  - @wso2is/admin.feature-gate.v1@1.4.70
  - @wso2is/admin.impersonation.v1@1.6.70
  - @wso2is/admin.organizations.v1@2.26.70
  - @wso2is/admin.roles.v2@2.27.14
  - @wso2is/admin.secrets.v1@2.25.70
  - @wso2is/admin.template-core.v1@1.5.24
  - @wso2is/admin.userstores.v1@2.26.29
  - @wso2is/admin.wsfed-configuration.v1@2.25.70

## 2.30.69

### Patch Changes

- Updated dependencies [[`224842029dc99ae8b90344a146a5bbd1d4fb5c35`](https://github.com/wso2/identity-apps/commit/224842029dc99ae8b90344a146a5bbd1d4fb5c35)]:
  - @wso2is/admin.core.v1@2.35.7
  - @wso2is/admin.api-resources.v2@2.25.69
  - @wso2is/admin.application-templates.v1@1.4.69
  - @wso2is/admin.authentication-flow-builder.v1@2.24.69
  - @wso2is/admin.branding.v1@2.27.42
  - @wso2is/admin.claims.v1@2.26.28
  - @wso2is/admin.connections.v1@2.30.5
  - @wso2is/admin.console-settings.v1@2.25.69
  - @wso2is/admin.extensions.v1@2.35.28
  - @wso2is/admin.feature-gate.v1@1.4.69
  - @wso2is/admin.identity-providers.v1@2.26.69
  - @wso2is/admin.impersonation.v1@1.6.69
  - @wso2is/admin.login-flow.ai.v1@2.26.69
  - @wso2is/admin.oidc-scopes.v1@2.25.69
  - @wso2is/admin.organizations.v1@2.26.69
  - @wso2is/admin.roles.v2@2.27.13
  - @wso2is/admin.secrets.v1@2.25.69
  - @wso2is/admin.server-configurations.v1@2.31.7
  - @wso2is/admin.template-core.v1@1.5.23
  - @wso2is/admin.users.v1@2.29.28
  - @wso2is/admin.userstores.v1@2.26.28
  - @wso2is/admin.wsfed-configuration.v1@2.25.69

## 2.30.68

### Patch Changes

- [#7258](https://github.com/wso2/identity-apps/pull/7258) [`403d351f2cb978fc4e2c02d49160af509a50a112`](https://github.com/wso2/identity-apps/commit/403d351f2cb978fc4e2c02d49160af509a50a112) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Revert pnpm version back to v8.7.4

- Updated dependencies [[`403d351f2cb978fc4e2c02d49160af509a50a112`](https://github.com/wso2/identity-apps/commit/403d351f2cb978fc4e2c02d49160af509a50a112)]:
  - @wso2is/admin.authentication-flow-builder.v1@2.24.68
  - @wso2is/admin.application-templates.v1@1.4.68
  - @wso2is/admin.server-configurations.v1@2.31.6
  - @wso2is/admin.wsfed-configuration.v1@2.25.68
  - @wso2is/admin.identity-providers.v1@2.26.68
  - @wso2is/admin.console-settings.v1@2.25.68
  - @wso2is/admin.api-resources.v2@2.25.68
  - @wso2is/admin.authorization.v1@2.25.26
  - @wso2is/admin.impersonation.v1@1.6.68
  - @wso2is/admin.login-flow.ai.v1@2.26.68
  - @wso2is/admin.organizations.v1@2.26.68
  - @wso2is/admin.template-core.v1@1.5.22
  - @wso2is/admin.feature-gate.v1@1.4.68
  - @wso2is/admin.connections.v1@2.30.4
  - @wso2is/admin.oidc-scopes.v1@2.25.68
  - @wso2is/admin.extensions.v1@2.35.27
  - @wso2is/admin.userstores.v1@2.26.27
  - @wso2is/admin.branding.v1@2.27.41
  - @wso2is/admin.secrets.v1@2.25.68
  - @wso2is/admin.claims.v1@2.26.27
  - @wso2is/admin.roles.v2@2.27.12
  - @wso2is/admin.users.v1@2.29.27
  - @wso2is/admin.core.v1@2.35.6

## 2.30.67

### Patch Changes

- [#7234](https://github.com/wso2/identity-apps/pull/7234) [`bbb1d924701c0538df5248a581147062581d98eb`](https://github.com/wso2/identity-apps/commit/bbb1d924701c0538df5248a581147062581d98eb) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Hide m2m applications in application selection modal in IDP quickstart

- Updated dependencies []:
  - @wso2is/admin.application-templates.v1@1.4.67
  - @wso2is/admin.authentication-flow-builder.v1@2.24.67
  - @wso2is/admin.connections.v1@2.30.3
  - @wso2is/admin.console-settings.v1@2.25.67
  - @wso2is/admin.core.v1@2.35.5
  - @wso2is/admin.extensions.v1@2.35.26
  - @wso2is/admin.identity-providers.v1@2.26.67
  - @wso2is/admin.login-flow.ai.v1@2.26.67
  - @wso2is/admin.oidc-scopes.v1@2.25.67
  - @wso2is/admin.organizations.v1@2.26.67
  - @wso2is/admin.roles.v2@2.27.11
  - @wso2is/admin.api-resources.v2@2.25.67
  - @wso2is/admin.branding.v1@2.27.40
  - @wso2is/admin.claims.v1@2.26.26
  - @wso2is/admin.feature-gate.v1@1.4.67
  - @wso2is/admin.impersonation.v1@1.6.67
  - @wso2is/admin.secrets.v1@2.25.67
  - @wso2is/admin.server-configurations.v1@2.31.5
  - @wso2is/admin.template-core.v1@1.5.21
  - @wso2is/admin.users.v1@2.29.26
  - @wso2is/admin.userstores.v1@2.26.26
  - @wso2is/admin.wsfed-configuration.v1@2.25.67

## 2.30.66

### Patch Changes

- [#7238](https://github.com/wso2/identity-apps/pull/7238) [`56322497c76af2999e4945502296bf2257f14c10`](https://github.com/wso2/identity-apps/commit/56322497c76af2999e4945502296bf2257f14c10) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Move React version to pnpm catalog

- Updated dependencies [[`56322497c76af2999e4945502296bf2257f14c10`](https://github.com/wso2/identity-apps/commit/56322497c76af2999e4945502296bf2257f14c10)]:
  - @wso2is/admin.authentication-flow-builder.v1@2.24.66
  - @wso2is/admin.application-templates.v1@1.4.66
  - @wso2is/admin.server-configurations.v1@2.31.4
  - @wso2is/admin.wsfed-configuration.v1@2.25.66
  - @wso2is/admin.identity-providers.v1@2.26.66
  - @wso2is/admin.console-settings.v1@2.25.66
  - @wso2is/admin.api-resources.v2@2.25.66
  - @wso2is/admin.authorization.v1@2.25.25
  - @wso2is/admin.impersonation.v1@1.6.66
  - @wso2is/admin.login-flow.ai.v1@2.26.66
  - @wso2is/admin.organizations.v1@2.26.66
  - @wso2is/admin.template-core.v1@1.5.20
  - @wso2is/admin.feature-gate.v1@1.4.66
  - @wso2is/admin.connections.v1@2.30.2
  - @wso2is/admin.oidc-scopes.v1@2.25.66
  - @wso2is/admin.extensions.v1@2.35.25
  - @wso2is/admin.userstores.v1@2.26.25
  - @wso2is/admin.branding.v1@2.27.39
  - @wso2is/admin.secrets.v1@2.25.66
  - @wso2is/admin.claims.v1@2.26.25
  - @wso2is/admin.roles.v2@2.27.10
  - @wso2is/admin.users.v1@2.29.25
  - @wso2is/admin.core.v1@2.35.4

## 2.30.65

### Patch Changes

- Updated dependencies [[`97aae1b9168c49e72cd544ded82d53c8fa16fff0`](https://github.com/wso2/identity-apps/commit/97aae1b9168c49e72cd544ded82d53c8fa16fff0)]:
  - @wso2is/admin.users.v1@2.29.24
  - @wso2is/core@2.5.3
  - @wso2is/admin.claims.v1@2.26.24
  - @wso2is/admin.console-settings.v1@2.25.65
  - @wso2is/admin.core.v1@2.35.3
  - @wso2is/admin.extensions.v1@2.35.24
  - @wso2is/admin.organizations.v1@2.26.65
  - @wso2is/admin.roles.v2@2.27.9
  - @wso2is/admin.server-configurations.v1@2.31.3
  - @wso2is/admin.api-resources.v2@2.25.65
  - @wso2is/admin.authentication-flow-builder.v1@2.24.65
  - @wso2is/admin.authorization.v1@2.25.24
  - @wso2is/admin.branding.v1@2.27.38
  - @wso2is/admin.connections.v1@2.30.1
  - @wso2is/admin.feature-gate.v1@1.4.65
  - @wso2is/admin.identity-providers.v1@2.26.65
  - @wso2is/admin.impersonation.v1@1.6.65
  - @wso2is/admin.login-flow.ai.v1@2.26.65
  - @wso2is/admin.oidc-scopes.v1@2.25.65
  - @wso2is/admin.secrets.v1@2.25.65
  - @wso2is/admin.template-core.v1@1.5.19
  - @wso2is/admin.userstores.v1@2.26.24
  - @wso2is/admin.wsfed-configuration.v1@2.25.65
  - @wso2is/access-control@3.3.7
  - @wso2is/form@2.6.6
  - @wso2is/forms@2.3.7
  - @wso2is/i18n@2.14.3
  - @wso2is/react-components@2.8.13
  - @wso2is/admin.application-templates.v1@1.4.65

## 2.30.64

### Patch Changes

- Updated dependencies [[`d4b2298353d0184ac77d5be3b0a7676a8e94e004`](https://github.com/wso2/identity-apps/commit/d4b2298353d0184ac77d5be3b0a7676a8e94e004), [`f0da57190bcbe263e54df65ca04087fb832b70d6`](https://github.com/wso2/identity-apps/commit/f0da57190bcbe263e54df65ca04087fb832b70d6), [`f0da57190bcbe263e54df65ca04087fb832b70d6`](https://github.com/wso2/identity-apps/commit/f0da57190bcbe263e54df65ca04087fb832b70d6), [`f0da57190bcbe263e54df65ca04087fb832b70d6`](https://github.com/wso2/identity-apps/commit/f0da57190bcbe263e54df65ca04087fb832b70d6)]:
  - @wso2is/admin.api-resources.v2@2.25.64
  - @wso2is/admin.core.v1@2.35.2
  - @wso2is/admin.connections.v1@2.30.0
  - @wso2is/admin.extensions.v1@2.35.23
  - @wso2is/i18n@2.14.2
  - @wso2is/admin.roles.v2@2.27.8
  - @wso2is/admin.application-templates.v1@1.4.64
  - @wso2is/admin.authentication-flow-builder.v1@2.24.64
  - @wso2is/admin.branding.v1@2.27.37
  - @wso2is/admin.claims.v1@2.26.23
  - @wso2is/admin.console-settings.v1@2.25.64
  - @wso2is/admin.feature-gate.v1@1.4.64
  - @wso2is/admin.identity-providers.v1@2.26.64
  - @wso2is/admin.impersonation.v1@1.6.64
  - @wso2is/admin.login-flow.ai.v1@2.26.64
  - @wso2is/admin.oidc-scopes.v1@2.25.64
  - @wso2is/admin.organizations.v1@2.26.64
  - @wso2is/admin.secrets.v1@2.25.64
  - @wso2is/admin.server-configurations.v1@2.31.2
  - @wso2is/admin.template-core.v1@1.5.18
  - @wso2is/admin.users.v1@2.29.23
  - @wso2is/admin.userstores.v1@2.26.23
  - @wso2is/admin.wsfed-configuration.v1@2.25.64
  - @wso2is/admin.authorization.v1@2.25.23
  - @wso2is/react-components@2.8.12
  - @wso2is/form@2.6.5

## 2.30.63

### Patch Changes

- [#7237](https://github.com/wso2/identity-apps/pull/7237) [`a51ab954bbebb4f2dc44a43c287934824f89c81f`](https://github.com/wso2/identity-apps/commit/a51ab954bbebb4f2dc44a43c287934824f89c81f) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Handle application templates provider based on available scopes

- Updated dependencies [[`a51ab954bbebb4f2dc44a43c287934824f89c81f`](https://github.com/wso2/identity-apps/commit/a51ab954bbebb4f2dc44a43c287934824f89c81f)]:
  - @wso2is/admin.application-templates.v1@1.4.63
  - @wso2is/admin.template-core.v1@1.5.17
  - @wso2is/admin.connections.v1@2.29.2
  - @wso2is/admin.core.v1@2.35.1
  - @wso2is/admin.authentication-flow-builder.v1@2.24.63
  - @wso2is/admin.console-settings.v1@2.25.63
  - @wso2is/admin.extensions.v1@2.35.22
  - @wso2is/admin.identity-providers.v1@2.26.63
  - @wso2is/admin.login-flow.ai.v1@2.26.63
  - @wso2is/admin.oidc-scopes.v1@2.25.63
  - @wso2is/admin.organizations.v1@2.26.63
  - @wso2is/admin.roles.v2@2.27.7
  - @wso2is/admin.api-resources.v2@2.25.63
  - @wso2is/admin.branding.v1@2.27.36
  - @wso2is/admin.claims.v1@2.26.22
  - @wso2is/admin.feature-gate.v1@1.4.63
  - @wso2is/admin.impersonation.v1@1.6.63
  - @wso2is/admin.secrets.v1@2.25.63
  - @wso2is/admin.server-configurations.v1@2.31.1
  - @wso2is/admin.users.v1@2.29.22
  - @wso2is/admin.userstores.v1@2.26.22
  - @wso2is/admin.wsfed-configuration.v1@2.25.63

## 2.30.62

### Patch Changes

- Updated dependencies [[`8110b4503bc622997af4942727afa5ef65245689`](https://github.com/wso2/identity-apps/commit/8110b4503bc622997af4942727afa5ef65245689), [`0057877859bdf3d91475cf3d1865382a88a1e9e7`](https://github.com/wso2/identity-apps/commit/0057877859bdf3d91475cf3d1865382a88a1e9e7)]:
  - @wso2is/admin.server-configurations.v1@2.31.0
  - @wso2is/admin.core.v1@2.35.0
  - @wso2is/i18n@2.14.1
  - @wso2is/core@2.5.2
  - @wso2is/admin.authentication-flow-builder.v1@2.24.62
  - @wso2is/admin.branding.v1@2.27.35
  - @wso2is/admin.claims.v1@2.26.21
  - @wso2is/admin.console-settings.v1@2.25.62
  - @wso2is/admin.extensions.v1@2.35.21
  - @wso2is/admin.identity-providers.v1@2.26.62
  - @wso2is/admin.impersonation.v1@1.6.62
  - @wso2is/admin.roles.v2@2.27.6
  - @wso2is/admin.users.v1@2.29.21
  - @wso2is/admin.api-resources.v2@2.25.62
  - @wso2is/admin.application-templates.v1@1.4.62
  - @wso2is/admin.connections.v1@2.29.1
  - @wso2is/admin.feature-gate.v1@1.4.62
  - @wso2is/admin.login-flow.ai.v1@2.26.62
  - @wso2is/admin.oidc-scopes.v1@2.25.62
  - @wso2is/admin.organizations.v1@2.26.62
  - @wso2is/admin.secrets.v1@2.25.62
  - @wso2is/admin.template-core.v1@1.5.16
  - @wso2is/admin.userstores.v1@2.26.21
  - @wso2is/admin.wsfed-configuration.v1@2.25.62
  - @wso2is/admin.authorization.v1@2.25.22
  - @wso2is/access-control@3.3.6
  - @wso2is/form@2.6.4
  - @wso2is/forms@2.3.6
  - @wso2is/react-components@2.8.11

## 2.30.61

### Patch Changes

- Updated dependencies [[`2840ab6f606b818ad0a1b0427dd88bfce4be986f`](https://github.com/wso2/identity-apps/commit/2840ab6f606b818ad0a1b0427dd88bfce4be986f)]:
  - @wso2is/admin.connections.v1@2.29.0
  - @wso2is/i18n@2.14.0
  - @wso2is/admin.authentication-flow-builder.v1@2.24.61
  - @wso2is/admin.core.v1@2.34.61
  - @wso2is/admin.extensions.v1@2.35.20
  - @wso2is/admin.identity-providers.v1@2.26.61
  - @wso2is/admin.organizations.v1@2.26.61
  - @wso2is/admin.roles.v2@2.27.5
  - @wso2is/admin.authorization.v1@2.25.21
  - @wso2is/admin.branding.v1@2.27.34
  - @wso2is/admin.claims.v1@2.26.20
  - @wso2is/admin.console-settings.v1@2.25.61
  - @wso2is/admin.impersonation.v1@1.6.61
  - @wso2is/admin.login-flow.ai.v1@2.26.61
  - @wso2is/admin.oidc-scopes.v1@2.25.61
  - @wso2is/admin.secrets.v1@2.25.61
  - @wso2is/admin.server-configurations.v1@2.30.15
  - @wso2is/admin.users.v1@2.29.20
  - @wso2is/admin.userstores.v1@2.26.20
  - @wso2is/admin.wsfed-configuration.v1@2.25.61
  - @wso2is/admin.application-templates.v1@1.4.61
  - @wso2is/admin.api-resources.v2@2.25.61
  - @wso2is/admin.feature-gate.v1@1.4.61
  - @wso2is/admin.template-core.v1@1.5.15

## 2.30.60

### Patch Changes

- Updated dependencies [[`be2156b4bfb88d225caef6f8b99242e30c1ed0c9`](https://github.com/wso2/identity-apps/commit/be2156b4bfb88d225caef6f8b99242e30c1ed0c9), [`1eb537e110aa1eec0e791667ae25fe44a4d42424`](https://github.com/wso2/identity-apps/commit/1eb537e110aa1eec0e791667ae25fe44a4d42424)]:
  - @wso2is/admin.users.v1@2.29.19
  - @wso2is/admin.claims.v1@2.26.19
  - @wso2is/admin.console-settings.v1@2.25.60
  - @wso2is/admin.core.v1@2.34.60
  - @wso2is/admin.extensions.v1@2.35.19
  - @wso2is/admin.organizations.v1@2.26.60
  - @wso2is/admin.roles.v2@2.27.4
  - @wso2is/admin.server-configurations.v1@2.30.14
  - @wso2is/admin.connections.v1@2.28.60
  - @wso2is/admin.identity-providers.v1@2.26.60
  - @wso2is/admin.login-flow.ai.v1@2.26.60
  - @wso2is/admin.oidc-scopes.v1@2.25.60
  - @wso2is/admin.application-templates.v1@1.4.60
  - @wso2is/admin.authentication-flow-builder.v1@2.24.60
  - @wso2is/admin.api-resources.v2@2.25.60
  - @wso2is/admin.branding.v1@2.27.33
  - @wso2is/admin.feature-gate.v1@1.4.60
  - @wso2is/admin.impersonation.v1@1.6.60
  - @wso2is/admin.secrets.v1@2.25.60
  - @wso2is/admin.template-core.v1@1.5.14
  - @wso2is/admin.userstores.v1@2.26.19
  - @wso2is/admin.wsfed-configuration.v1@2.25.60

## 2.30.59

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.34.59
  - @wso2is/admin.api-resources.v2@2.25.59
  - @wso2is/admin.application-templates.v1@1.4.59
  - @wso2is/admin.authentication-flow-builder.v1@2.24.59
  - @wso2is/admin.branding.v1@2.27.32
  - @wso2is/admin.claims.v1@2.26.18
  - @wso2is/admin.connections.v1@2.28.59
  - @wso2is/admin.console-settings.v1@2.25.59
  - @wso2is/admin.extensions.v1@2.35.18
  - @wso2is/admin.feature-gate.v1@1.4.59
  - @wso2is/admin.identity-providers.v1@2.26.59
  - @wso2is/admin.impersonation.v1@1.6.59
  - @wso2is/admin.login-flow.ai.v1@2.26.59
  - @wso2is/admin.oidc-scopes.v1@2.25.59
  - @wso2is/admin.organizations.v1@2.26.59
  - @wso2is/admin.roles.v2@2.27.3
  - @wso2is/admin.secrets.v1@2.25.59
  - @wso2is/admin.server-configurations.v1@2.30.13
  - @wso2is/admin.template-core.v1@1.5.13
  - @wso2is/admin.users.v1@2.29.18
  - @wso2is/admin.userstores.v1@2.26.18
  - @wso2is/admin.wsfed-configuration.v1@2.25.59

## 2.30.58

### Patch Changes

- [#7212](https://github.com/wso2/identity-apps/pull/7212) [`6fea1c70794e309ab2318ae5830eb09fbf3bac31`](https://github.com/wso2/identity-apps/commit/6fea1c70794e309ab2318ae5830eb09fbf3bac31) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Fix import from applications feature

- Updated dependencies []:
  - @wso2is/admin.application-templates.v1@1.4.58
  - @wso2is/admin.authentication-flow-builder.v1@2.24.58
  - @wso2is/admin.connections.v1@2.28.58
  - @wso2is/admin.console-settings.v1@2.25.58
  - @wso2is/admin.core.v1@2.34.58
  - @wso2is/admin.extensions.v1@2.35.17
  - @wso2is/admin.identity-providers.v1@2.26.58
  - @wso2is/admin.login-flow.ai.v1@2.26.58
  - @wso2is/admin.oidc-scopes.v1@2.25.58
  - @wso2is/admin.organizations.v1@2.26.58
  - @wso2is/admin.roles.v2@2.27.2
  - @wso2is/admin.api-resources.v2@2.25.58
  - @wso2is/admin.branding.v1@2.27.31
  - @wso2is/admin.claims.v1@2.26.17
  - @wso2is/admin.feature-gate.v1@1.4.58
  - @wso2is/admin.impersonation.v1@1.6.58
  - @wso2is/admin.secrets.v1@2.25.58
  - @wso2is/admin.server-configurations.v1@2.30.12
  - @wso2is/admin.template-core.v1@1.5.12
  - @wso2is/admin.users.v1@2.29.17
  - @wso2is/admin.userstores.v1@2.26.17
  - @wso2is/admin.wsfed-configuration.v1@2.25.58

## 2.30.57

### Patch Changes

- [#7204](https://github.com/wso2/identity-apps/pull/7204) [`48167e5ce0601e49097deea7c4d7808cf7bbd064`](https://github.com/wso2/identity-apps/commit/48167e5ce0601e49097deea7c4d7808cf7bbd064) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Remove index files in admin.applications.v1 module

- Updated dependencies [[`48167e5ce0601e49097deea7c4d7808cf7bbd064`](https://github.com/wso2/identity-apps/commit/48167e5ce0601e49097deea7c4d7808cf7bbd064)]:
  - @wso2is/admin.authentication-flow-builder.v1@2.24.57
  - @wso2is/admin.application-templates.v1@1.4.57
  - @wso2is/admin.identity-providers.v1@2.26.57
  - @wso2is/admin.console-settings.v1@2.25.57
  - @wso2is/admin.login-flow.ai.v1@2.26.57
  - @wso2is/admin.organizations.v1@2.26.57
  - @wso2is/admin.connections.v1@2.28.57
  - @wso2is/admin.oidc-scopes.v1@2.25.57
  - @wso2is/admin.extensions.v1@2.35.16
  - @wso2is/admin.branding.v1@2.27.30
  - @wso2is/admin.roles.v2@2.27.1
  - @wso2is/admin.core.v1@2.34.57
  - @wso2is/admin.server-configurations.v1@2.30.11
  - @wso2is/admin.users.v1@2.29.16
  - @wso2is/admin.feature-gate.v1@1.4.57
  - @wso2is/admin.claims.v1@2.26.16
  - @wso2is/admin.userstores.v1@2.26.16
  - @wso2is/admin.api-resources.v2@2.25.57
  - @wso2is/admin.impersonation.v1@1.6.57
  - @wso2is/admin.secrets.v1@2.25.57
  - @wso2is/admin.template-core.v1@1.5.11
  - @wso2is/admin.wsfed-configuration.v1@2.25.57

## 2.30.56

### Patch Changes

- Updated dependencies [[`5c34ab228052f828724ef129eeaeef6e6042c708`](https://github.com/wso2/identity-apps/commit/5c34ab228052f828724ef129eeaeef6e6042c708)]:
  - @wso2is/admin.roles.v2@2.27.0
  - @wso2is/admin.console-settings.v1@2.25.56
  - @wso2is/admin.connections.v1@2.28.56
  - @wso2is/admin.core.v1@2.34.56
  - @wso2is/admin.extensions.v1@2.35.15
  - @wso2is/admin.identity-providers.v1@2.26.56
  - @wso2is/admin.organizations.v1@2.26.56
  - @wso2is/admin.users.v1@2.29.15
  - @wso2is/admin.claims.v1@2.26.15
  - @wso2is/admin.server-configurations.v1@2.30.10
  - @wso2is/admin.application-templates.v1@1.4.56
  - @wso2is/admin.authentication-flow-builder.v1@2.24.56
  - @wso2is/admin.login-flow.ai.v1@2.26.56
  - @wso2is/admin.oidc-scopes.v1@2.25.56
  - @wso2is/admin.api-resources.v2@2.25.56
  - @wso2is/admin.branding.v1@2.27.29
  - @wso2is/admin.feature-gate.v1@1.4.56
  - @wso2is/admin.impersonation.v1@1.6.56
  - @wso2is/admin.secrets.v1@2.25.56
  - @wso2is/admin.template-core.v1@1.5.10
  - @wso2is/admin.userstores.v1@2.26.15
  - @wso2is/admin.wsfed-configuration.v1@2.25.56

## 2.30.55

### Patch Changes

- Updated dependencies [[`1d03b454bd2dcd03ea3c9af5fb78a7320e7b47aa`](https://github.com/wso2/identity-apps/commit/1d03b454bd2dcd03ea3c9af5fb78a7320e7b47aa)]:
  - @wso2is/admin.claims.v1@2.26.14
  - @wso2is/admin.core.v1@2.34.55
  - @wso2is/forms@2.3.5
  - @wso2is/core@2.5.1
  - @wso2is/i18n@2.13.4
  - @wso2is/admin.connections.v1@2.28.55
  - @wso2is/admin.extensions.v1@2.35.14
  - @wso2is/admin.identity-providers.v1@2.26.55
  - @wso2is/admin.login-flow.ai.v1@2.26.55
  - @wso2is/admin.oidc-scopes.v1@2.25.55
  - @wso2is/admin.users.v1@2.29.14
  - @wso2is/admin.api-resources.v2@2.25.55
  - @wso2is/admin.application-templates.v1@1.4.55
  - @wso2is/admin.authentication-flow-builder.v1@2.24.55
  - @wso2is/admin.branding.v1@2.27.28
  - @wso2is/admin.console-settings.v1@2.25.55
  - @wso2is/admin.feature-gate.v1@1.4.55
  - @wso2is/admin.impersonation.v1@1.6.55
  - @wso2is/admin.organizations.v1@2.26.55
  - @wso2is/admin.roles.v2@2.26.55
  - @wso2is/admin.secrets.v1@2.25.55
  - @wso2is/admin.server-configurations.v1@2.30.9
  - @wso2is/admin.template-core.v1@1.5.9
  - @wso2is/admin.userstores.v1@2.26.14
  - @wso2is/admin.wsfed-configuration.v1@2.25.55
  - @wso2is/admin.authorization.v1@2.25.20
  - @wso2is/access-control@3.3.5
  - @wso2is/form@2.6.3
  - @wso2is/react-components@2.8.10

## 2.30.54

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.authorization.v1@2.25.19
  - @wso2is/admin.branding.v1@2.27.27
  - @wso2is/admin.claims.v1@2.26.13
  - @wso2is/admin.connections.v1@2.28.54
  - @wso2is/admin.console-settings.v1@2.25.54
  - @wso2is/admin.extensions.v1@2.35.13
  - @wso2is/admin.identity-providers.v1@2.26.54
  - @wso2is/admin.impersonation.v1@1.6.54
  - @wso2is/admin.login-flow.ai.v1@2.26.54
  - @wso2is/admin.oidc-scopes.v1@2.25.54
  - @wso2is/admin.organizations.v1@2.26.54
  - @wso2is/admin.roles.v2@2.26.54
  - @wso2is/admin.secrets.v1@2.25.54
  - @wso2is/admin.server-configurations.v1@2.30.8
  - @wso2is/admin.users.v1@2.29.13
  - @wso2is/admin.userstores.v1@2.26.13
  - @wso2is/admin.wsfed-configuration.v1@2.25.54
  - @wso2is/react-components@2.8.9
  - @wso2is/admin.core.v1@2.34.54
  - @wso2is/admin.authentication-flow-builder.v1@2.24.54
  - @wso2is/admin.feature-gate.v1@1.4.54
  - @wso2is/admin.api-resources.v2@2.25.54
  - @wso2is/form@2.6.2
  - @wso2is/admin.application-templates.v1@1.4.54
  - @wso2is/admin.template-core.v1@1.5.8

## 2.30.53

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.34.53
  - @wso2is/admin.extensions.v1@2.35.12
  - @wso2is/admin.api-resources.v2@2.25.53
  - @wso2is/admin.application-templates.v1@1.4.53
  - @wso2is/admin.authentication-flow-builder.v1@2.24.53
  - @wso2is/admin.branding.v1@2.27.26
  - @wso2is/admin.claims.v1@2.26.12
  - @wso2is/admin.connections.v1@2.28.53
  - @wso2is/admin.console-settings.v1@2.25.53
  - @wso2is/admin.feature-gate.v1@1.4.53
  - @wso2is/admin.identity-providers.v1@2.26.53
  - @wso2is/admin.impersonation.v1@1.6.53
  - @wso2is/admin.login-flow.ai.v1@2.26.53
  - @wso2is/admin.oidc-scopes.v1@2.25.53
  - @wso2is/admin.organizations.v1@2.26.53
  - @wso2is/admin.roles.v2@2.26.53
  - @wso2is/admin.secrets.v1@2.25.53
  - @wso2is/admin.server-configurations.v1@2.30.7
  - @wso2is/admin.template-core.v1@1.5.7
  - @wso2is/admin.users.v1@2.29.12
  - @wso2is/admin.userstores.v1@2.26.12
  - @wso2is/admin.wsfed-configuration.v1@2.25.53

## 2.30.52

### Patch Changes

- Updated dependencies [[`269041cfba8a89c687d7bbdc561de0b173956fc4`](https://github.com/wso2/identity-apps/commit/269041cfba8a89c687d7bbdc561de0b173956fc4)]:
  - @wso2is/admin.roles.v2@2.26.52
  - @wso2is/admin.connections.v1@2.28.52
  - @wso2is/admin.console-settings.v1@2.25.52
  - @wso2is/admin.core.v1@2.34.52
  - @wso2is/admin.extensions.v1@2.35.11
  - @wso2is/admin.identity-providers.v1@2.26.52
  - @wso2is/admin.organizations.v1@2.26.52
  - @wso2is/admin.users.v1@2.29.11
  - @wso2is/admin.application-templates.v1@1.4.52
  - @wso2is/admin.authentication-flow-builder.v1@2.24.52
  - @wso2is/admin.login-flow.ai.v1@2.26.52
  - @wso2is/admin.oidc-scopes.v1@2.25.52
  - @wso2is/admin.api-resources.v2@2.25.52
  - @wso2is/admin.branding.v1@2.27.25
  - @wso2is/admin.claims.v1@2.26.11
  - @wso2is/admin.feature-gate.v1@1.4.52
  - @wso2is/admin.impersonation.v1@1.6.52
  - @wso2is/admin.secrets.v1@2.25.52
  - @wso2is/admin.server-configurations.v1@2.30.6
  - @wso2is/admin.template-core.v1@1.5.6
  - @wso2is/admin.userstores.v1@2.26.11
  - @wso2is/admin.wsfed-configuration.v1@2.25.52

## 2.30.51

### Patch Changes

- [#7189](https://github.com/wso2/identity-apps/pull/7189) [`956a9dbf30991edcc51a3cabdd599069217d5199`](https://github.com/wso2/identity-apps/commit/956a9dbf30991edcc51a3cabdd599069217d5199) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Enable destination URL and artifact resolution URL for all tenants

- Updated dependencies []:
  - @wso2is/admin.application-templates.v1@1.4.51
  - @wso2is/admin.authentication-flow-builder.v1@2.24.51
  - @wso2is/admin.connections.v1@2.28.51
  - @wso2is/admin.console-settings.v1@2.25.51
  - @wso2is/admin.core.v1@2.34.51
  - @wso2is/admin.extensions.v1@2.35.10
  - @wso2is/admin.identity-providers.v1@2.26.51
  - @wso2is/admin.login-flow.ai.v1@2.26.51
  - @wso2is/admin.oidc-scopes.v1@2.25.51
  - @wso2is/admin.organizations.v1@2.26.51
  - @wso2is/admin.roles.v2@2.26.51
  - @wso2is/admin.api-resources.v2@2.25.51
  - @wso2is/admin.branding.v1@2.27.24
  - @wso2is/admin.claims.v1@2.26.10
  - @wso2is/admin.feature-gate.v1@1.4.51
  - @wso2is/admin.impersonation.v1@1.6.51
  - @wso2is/admin.secrets.v1@2.25.51
  - @wso2is/admin.server-configurations.v1@2.30.5
  - @wso2is/admin.template-core.v1@1.5.5
  - @wso2is/admin.users.v1@2.29.10
  - @wso2is/admin.userstores.v1@2.26.10
  - @wso2is/admin.wsfed-configuration.v1@2.25.51

## 2.30.50

### Patch Changes

- Updated dependencies [[`77cc845a75b627b86b1b3049c8b5949eec3747f1`](https://github.com/wso2/identity-apps/commit/77cc845a75b627b86b1b3049c8b5949eec3747f1), [`d4e7a710eb2d2cd00d052c1990663e9a91df44a1`](https://github.com/wso2/identity-apps/commit/d4e7a710eb2d2cd00d052c1990663e9a91df44a1)]:
  - @wso2is/admin.console-settings.v1@2.25.50
  - @wso2is/admin.connections.v1@2.28.50
  - @wso2is/admin.core.v1@2.34.50
  - @wso2is/admin.application-templates.v1@1.4.50
  - @wso2is/admin.authentication-flow-builder.v1@2.24.50
  - @wso2is/admin.extensions.v1@2.35.9
  - @wso2is/admin.identity-providers.v1@2.26.50
  - @wso2is/admin.login-flow.ai.v1@2.26.50
  - @wso2is/admin.oidc-scopes.v1@2.25.50
  - @wso2is/admin.organizations.v1@2.26.50
  - @wso2is/admin.roles.v2@2.26.50
  - @wso2is/admin.api-resources.v2@2.25.50
  - @wso2is/admin.branding.v1@2.27.23
  - @wso2is/admin.claims.v1@2.26.9
  - @wso2is/admin.feature-gate.v1@1.4.50
  - @wso2is/admin.impersonation.v1@1.6.50
  - @wso2is/admin.secrets.v1@2.25.50
  - @wso2is/admin.server-configurations.v1@2.30.4
  - @wso2is/admin.template-core.v1@1.5.4
  - @wso2is/admin.users.v1@2.29.9
  - @wso2is/admin.userstores.v1@2.26.9
  - @wso2is/admin.wsfed-configuration.v1@2.25.50

## 2.30.49

### Patch Changes

- Updated dependencies [[`ffd11318ba4fa76ecb54bd0228466c2f0ad3cd7c`](https://github.com/wso2/identity-apps/commit/ffd11318ba4fa76ecb54bd0228466c2f0ad3cd7c)]:
  - @wso2is/i18n@2.13.3
  - @wso2is/admin.extensions.v1@2.35.8
  - @wso2is/admin.roles.v2@2.26.49
  - @wso2is/admin.userstores.v1@2.26.8
  - @wso2is/admin.authorization.v1@2.25.18
  - @wso2is/admin.branding.v1@2.27.22
  - @wso2is/admin.claims.v1@2.26.8
  - @wso2is/admin.connections.v1@2.28.49
  - @wso2is/admin.console-settings.v1@2.25.49
  - @wso2is/admin.core.v1@2.34.49
  - @wso2is/admin.identity-providers.v1@2.26.49
  - @wso2is/admin.impersonation.v1@1.6.49
  - @wso2is/admin.login-flow.ai.v1@2.26.49
  - @wso2is/admin.oidc-scopes.v1@2.25.49
  - @wso2is/admin.organizations.v1@2.26.49
  - @wso2is/admin.secrets.v1@2.25.49
  - @wso2is/admin.server-configurations.v1@2.30.3
  - @wso2is/admin.users.v1@2.29.8
  - @wso2is/admin.wsfed-configuration.v1@2.25.49
  - @wso2is/admin.authentication-flow-builder.v1@2.24.49
  - @wso2is/admin.application-templates.v1@1.4.49
  - @wso2is/admin.api-resources.v2@2.25.49
  - @wso2is/admin.feature-gate.v1@1.4.49
  - @wso2is/admin.template-core.v1@1.5.3

## 2.30.48

### Patch Changes

- [#7176](https://github.com/wso2/identity-apps/pull/7176) [`a75ccae55bfeba78e1c44dc4b83d8566f9c19ef4`](https://github.com/wso2/identity-apps/commit/a75ccae55bfeba78e1c44dc4b83d8566f9c19ef4) Thanks [@dasuni-30](https://github.com/dasuni-30)! - Fix access token attributes update issue

- Updated dependencies []:
  - @wso2is/admin.application-templates.v1@1.4.48
  - @wso2is/admin.authentication-flow-builder.v1@2.24.48
  - @wso2is/admin.connections.v1@2.28.48
  - @wso2is/admin.console-settings.v1@2.25.48
  - @wso2is/admin.core.v1@2.34.48
  - @wso2is/admin.extensions.v1@2.35.7
  - @wso2is/admin.identity-providers.v1@2.26.48
  - @wso2is/admin.login-flow.ai.v1@2.26.48
  - @wso2is/admin.oidc-scopes.v1@2.25.48
  - @wso2is/admin.organizations.v1@2.26.48
  - @wso2is/admin.roles.v2@2.26.48
  - @wso2is/admin.api-resources.v2@2.25.48
  - @wso2is/admin.branding.v1@2.27.21
  - @wso2is/admin.claims.v1@2.26.7
  - @wso2is/admin.feature-gate.v1@1.4.48
  - @wso2is/admin.impersonation.v1@1.6.48
  - @wso2is/admin.secrets.v1@2.25.48
  - @wso2is/admin.server-configurations.v1@2.30.2
  - @wso2is/admin.template-core.v1@1.5.2
  - @wso2is/admin.users.v1@2.29.7
  - @wso2is/admin.userstores.v1@2.26.7
  - @wso2is/admin.wsfed-configuration.v1@2.25.48

## 2.30.47

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.connections.v1@2.28.47
  - @wso2is/admin.core.v1@2.34.47
  - @wso2is/admin.authentication-flow-builder.v1@2.24.47
  - @wso2is/admin.extensions.v1@2.35.6
  - @wso2is/admin.identity-providers.v1@2.26.47
  - @wso2is/admin.organizations.v1@2.26.47
  - @wso2is/admin.roles.v2@2.26.47
  - @wso2is/admin.api-resources.v2@2.25.47
  - @wso2is/admin.application-templates.v1@1.4.47
  - @wso2is/admin.branding.v1@2.27.20
  - @wso2is/admin.claims.v1@2.26.6
  - @wso2is/admin.console-settings.v1@2.25.47
  - @wso2is/admin.feature-gate.v1@1.4.47
  - @wso2is/admin.impersonation.v1@1.6.47
  - @wso2is/admin.login-flow.ai.v1@2.26.47
  - @wso2is/admin.oidc-scopes.v1@2.25.47
  - @wso2is/admin.secrets.v1@2.25.47
  - @wso2is/admin.server-configurations.v1@2.30.1
  - @wso2is/admin.template-core.v1@1.5.1
  - @wso2is/admin.users.v1@2.29.6
  - @wso2is/admin.userstores.v1@2.26.6
  - @wso2is/admin.wsfed-configuration.v1@2.25.47

## 2.30.46

### Patch Changes

- [#7164](https://github.com/wso2/identity-apps/pull/7164) [`423eb1ccefc05e0a3d314f49707256af715c6501`](https://github.com/wso2/identity-apps/commit/423eb1ccefc05e0a3d314f49707256af715c6501) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Onboard Slack and Zoom SSO templates

- Updated dependencies [[`615188993e920b2df3321bad91e7659f9db5b79f`](https://github.com/wso2/identity-apps/commit/615188993e920b2df3321bad91e7659f9db5b79f), [`6ca0f80dbe76cf9b51e7bb3d3773dd14b254546a`](https://github.com/wso2/identity-apps/commit/6ca0f80dbe76cf9b51e7bb3d3773dd14b254546a), [`423eb1ccefc05e0a3d314f49707256af715c6501`](https://github.com/wso2/identity-apps/commit/423eb1ccefc05e0a3d314f49707256af715c6501)]:
  - @wso2is/i18n@2.13.2
  - @wso2is/admin.server-configurations.v1@2.30.0
  - @wso2is/admin.template-core.v1@1.5.0
  - @wso2is/form@2.6.1
  - @wso2is/admin.core.v1@2.34.46
  - @wso2is/admin.authorization.v1@2.25.17
  - @wso2is/admin.branding.v1@2.27.19
  - @wso2is/admin.claims.v1@2.26.5
  - @wso2is/admin.connections.v1@2.28.46
  - @wso2is/admin.console-settings.v1@2.25.46
  - @wso2is/admin.extensions.v1@2.35.5
  - @wso2is/admin.identity-providers.v1@2.26.46
  - @wso2is/admin.impersonation.v1@1.6.46
  - @wso2is/admin.login-flow.ai.v1@2.26.46
  - @wso2is/admin.oidc-scopes.v1@2.25.46
  - @wso2is/admin.organizations.v1@2.26.46
  - @wso2is/admin.roles.v2@2.26.46
  - @wso2is/admin.secrets.v1@2.25.46
  - @wso2is/admin.users.v1@2.29.5
  - @wso2is/admin.userstores.v1@2.26.5
  - @wso2is/admin.wsfed-configuration.v1@2.25.46
  - @wso2is/admin.authentication-flow-builder.v1@2.24.46
  - @wso2is/admin.application-templates.v1@1.4.46
  - @wso2is/admin.api-resources.v2@2.25.46
  - @wso2is/admin.feature-gate.v1@1.4.46

## 2.30.45

### Patch Changes

- Updated dependencies [[`bbbd626d1d1687e74ac4dc44a11f2aa74c3d8d99`](https://github.com/wso2/identity-apps/commit/bbbd626d1d1687e74ac4dc44a11f2aa74c3d8d99)]:
  - @wso2is/admin.branding.v1@2.27.18
  - @wso2is/admin.core.v1@2.34.45
  - @wso2is/admin.application-templates.v1@1.4.45
  - @wso2is/admin.authentication-flow-builder.v1@2.24.45
  - @wso2is/admin.connections.v1@2.28.45
  - @wso2is/admin.console-settings.v1@2.25.45
  - @wso2is/admin.extensions.v1@2.35.4
  - @wso2is/admin.identity-providers.v1@2.26.45
  - @wso2is/admin.login-flow.ai.v1@2.26.45
  - @wso2is/admin.oidc-scopes.v1@2.25.45
  - @wso2is/admin.organizations.v1@2.26.45
  - @wso2is/admin.roles.v2@2.26.45
  - @wso2is/admin.api-resources.v2@2.25.45
  - @wso2is/admin.claims.v1@2.26.4
  - @wso2is/admin.feature-gate.v1@1.4.45
  - @wso2is/admin.impersonation.v1@1.6.45
  - @wso2is/admin.secrets.v1@2.25.45
  - @wso2is/admin.server-configurations.v1@2.29.18
  - @wso2is/admin.template-core.v1@1.4.45
  - @wso2is/admin.users.v1@2.29.4
  - @wso2is/admin.userstores.v1@2.26.4
  - @wso2is/admin.wsfed-configuration.v1@2.25.45

## 2.30.44

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.extensions.v1@2.35.3
  - @wso2is/admin.roles.v2@2.26.44
  - @wso2is/admin.userstores.v1@2.26.3
  - @wso2is/admin.console-settings.v1@2.25.44
  - @wso2is/admin.core.v1@2.34.44
  - @wso2is/admin.authentication-flow-builder.v1@2.24.44
  - @wso2is/admin.branding.v1@2.27.17
  - @wso2is/admin.claims.v1@2.26.3
  - @wso2is/admin.connections.v1@2.28.44
  - @wso2is/admin.identity-providers.v1@2.26.44
  - @wso2is/admin.organizations.v1@2.26.44
  - @wso2is/admin.server-configurations.v1@2.29.17
  - @wso2is/admin.users.v1@2.29.3
  - @wso2is/admin.api-resources.v2@2.25.44
  - @wso2is/admin.application-templates.v1@1.4.44
  - @wso2is/admin.feature-gate.v1@1.4.44
  - @wso2is/admin.impersonation.v1@1.6.44
  - @wso2is/admin.login-flow.ai.v1@2.26.44
  - @wso2is/admin.oidc-scopes.v1@2.25.44
  - @wso2is/admin.secrets.v1@2.25.44
  - @wso2is/admin.template-core.v1@1.4.44
  - @wso2is/admin.wsfed-configuration.v1@2.25.44

## 2.30.43

### Patch Changes

- Updated dependencies [[`eb2b27a9d56bec6e126f908339f151cab80e0ad5`](https://github.com/wso2/identity-apps/commit/eb2b27a9d56bec6e126f908339f151cab80e0ad5)]:
  - @wso2is/i18n@2.13.1
  - @wso2is/admin.core.v1@2.34.43
  - @wso2is/admin.authorization.v1@2.25.16
  - @wso2is/admin.branding.v1@2.27.16
  - @wso2is/admin.claims.v1@2.26.2
  - @wso2is/admin.connections.v1@2.28.43
  - @wso2is/admin.console-settings.v1@2.25.43
  - @wso2is/admin.extensions.v1@2.35.2
  - @wso2is/admin.identity-providers.v1@2.26.43
  - @wso2is/admin.impersonation.v1@1.6.43
  - @wso2is/admin.login-flow.ai.v1@2.26.43
  - @wso2is/admin.oidc-scopes.v1@2.25.43
  - @wso2is/admin.organizations.v1@2.26.43
  - @wso2is/admin.roles.v2@2.26.43
  - @wso2is/admin.secrets.v1@2.25.43
  - @wso2is/admin.server-configurations.v1@2.29.16
  - @wso2is/admin.users.v1@2.29.2
  - @wso2is/admin.userstores.v1@2.26.2
  - @wso2is/admin.wsfed-configuration.v1@2.25.43
  - @wso2is/admin.api-resources.v2@2.25.43
  - @wso2is/admin.application-templates.v1@1.4.43
  - @wso2is/admin.authentication-flow-builder.v1@2.24.43
  - @wso2is/admin.feature-gate.v1@1.4.43
  - @wso2is/admin.template-core.v1@1.4.43

## 2.30.42

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.extensions.v1@2.35.1
  - @wso2is/admin.roles.v2@2.26.42
  - @wso2is/admin.userstores.v1@2.26.1
  - @wso2is/admin.console-settings.v1@2.25.42
  - @wso2is/admin.core.v1@2.34.42
  - @wso2is/admin.authentication-flow-builder.v1@2.24.42
  - @wso2is/admin.branding.v1@2.27.15
  - @wso2is/admin.claims.v1@2.26.1
  - @wso2is/admin.connections.v1@2.28.42
  - @wso2is/admin.identity-providers.v1@2.26.42
  - @wso2is/admin.organizations.v1@2.26.42
  - @wso2is/admin.server-configurations.v1@2.29.15
  - @wso2is/admin.users.v1@2.29.1
  - @wso2is/admin.api-resources.v2@2.25.42
  - @wso2is/admin.application-templates.v1@1.4.42
  - @wso2is/admin.feature-gate.v1@1.4.42
  - @wso2is/admin.impersonation.v1@1.6.42
  - @wso2is/admin.login-flow.ai.v1@2.26.42
  - @wso2is/admin.oidc-scopes.v1@2.25.42
  - @wso2is/admin.secrets.v1@2.25.42
  - @wso2is/admin.template-core.v1@1.4.42
  - @wso2is/admin.wsfed-configuration.v1@2.25.42

## 2.30.41

### Patch Changes

- Updated dependencies [[`9bc415558bc0d26e345b2167799852bccddfb897`](https://github.com/wso2/identity-apps/commit/9bc415558bc0d26e345b2167799852bccddfb897), [`9bc415558bc0d26e345b2167799852bccddfb897`](https://github.com/wso2/identity-apps/commit/9bc415558bc0d26e345b2167799852bccddfb897), [`9bc415558bc0d26e345b2167799852bccddfb897`](https://github.com/wso2/identity-apps/commit/9bc415558bc0d26e345b2167799852bccddfb897)]:
  - @wso2is/admin.extensions.v1@2.35.0
  - @wso2is/admin.userstores.v1@2.26.0
  - @wso2is/admin.claims.v1@2.26.0
  - @wso2is/admin.users.v1@2.29.0
  - @wso2is/core@2.5.0
  - @wso2is/admin.core.v1@2.34.41
  - @wso2is/form@2.6.0
  - @wso2is/i18n@2.13.0
  - @wso2is/admin.roles.v2@2.26.41
  - @wso2is/admin.authentication-flow-builder.v1@2.24.41
  - @wso2is/admin.branding.v1@2.27.14
  - @wso2is/admin.connections.v1@2.28.41
  - @wso2is/admin.console-settings.v1@2.25.41
  - @wso2is/admin.identity-providers.v1@2.26.41
  - @wso2is/admin.organizations.v1@2.26.41
  - @wso2is/admin.server-configurations.v1@2.29.14
  - @wso2is/admin.login-flow.ai.v1@2.26.41
  - @wso2is/admin.oidc-scopes.v1@2.25.41
  - @wso2is/admin.api-resources.v2@2.25.41
  - @wso2is/admin.authorization.v1@2.25.15
  - @wso2is/admin.feature-gate.v1@1.4.41
  - @wso2is/admin.impersonation.v1@1.6.41
  - @wso2is/admin.secrets.v1@2.25.41
  - @wso2is/admin.template-core.v1@1.4.41
  - @wso2is/admin.wsfed-configuration.v1@2.25.41
  - @wso2is/access-control@3.3.4
  - @wso2is/forms@2.3.4
  - @wso2is/react-components@2.8.8
  - @wso2is/admin.application-templates.v1@1.4.41

## 2.30.40

### Patch Changes

- Updated dependencies [[`e8b1eeda4bfa7ed346ac35b14b504623cd8e349d`](https://github.com/wso2/identity-apps/commit/e8b1eeda4bfa7ed346ac35b14b504623cd8e349d)]:
  - @wso2is/admin.console-settings.v1@2.25.40
  - @wso2is/admin.connections.v1@2.28.40
  - @wso2is/admin.core.v1@2.34.40
  - @wso2is/admin.application-templates.v1@1.4.40
  - @wso2is/admin.authentication-flow-builder.v1@2.24.40
  - @wso2is/admin.extensions.v1@2.34.40
  - @wso2is/admin.identity-providers.v1@2.26.40
  - @wso2is/admin.login-flow.ai.v1@2.26.40
  - @wso2is/admin.oidc-scopes.v1@2.25.40
  - @wso2is/admin.organizations.v1@2.26.40
  - @wso2is/admin.roles.v2@2.26.40
  - @wso2is/admin.api-resources.v2@2.25.40
  - @wso2is/admin.branding.v1@2.27.13
  - @wso2is/admin.claims.v1@2.25.40
  - @wso2is/admin.feature-gate.v1@1.4.40
  - @wso2is/admin.impersonation.v1@1.6.40
  - @wso2is/admin.secrets.v1@2.25.40
  - @wso2is/admin.server-configurations.v1@2.29.13
  - @wso2is/admin.template-core.v1@1.4.40
  - @wso2is/admin.users.v1@2.28.9
  - @wso2is/admin.userstores.v1@2.25.40
  - @wso2is/admin.wsfed-configuration.v1@2.25.40

## 2.30.39

### Patch Changes

- Updated dependencies [[`8e5bc6d6bb48eecb43169b369a1740b1f65c5918`](https://github.com/wso2/identity-apps/commit/8e5bc6d6bb48eecb43169b369a1740b1f65c5918)]:
  - @wso2is/admin.connections.v1@2.28.39
  - @wso2is/admin.authentication-flow-builder.v1@2.24.39
  - @wso2is/admin.core.v1@2.34.39
  - @wso2is/admin.extensions.v1@2.34.39
  - @wso2is/admin.identity-providers.v1@2.26.39
  - @wso2is/admin.organizations.v1@2.26.39
  - @wso2is/admin.roles.v2@2.26.39
  - @wso2is/admin.application-templates.v1@1.4.39
  - @wso2is/admin.console-settings.v1@2.25.39
  - @wso2is/admin.login-flow.ai.v1@2.26.39
  - @wso2is/admin.oidc-scopes.v1@2.25.39
  - @wso2is/admin.api-resources.v2@2.25.39
  - @wso2is/admin.branding.v1@2.27.12
  - @wso2is/admin.claims.v1@2.25.39
  - @wso2is/admin.feature-gate.v1@1.4.39
  - @wso2is/admin.impersonation.v1@1.6.39
  - @wso2is/admin.secrets.v1@2.25.39
  - @wso2is/admin.server-configurations.v1@2.29.12
  - @wso2is/admin.template-core.v1@1.4.39
  - @wso2is/admin.users.v1@2.28.8
  - @wso2is/admin.userstores.v1@2.25.39
  - @wso2is/admin.wsfed-configuration.v1@2.25.39

## 2.30.38

### Patch Changes

- Updated dependencies [[`5b3ac28de86c1e3a82ed21051d8590fcb86ca6af`](https://github.com/wso2/identity-apps/commit/5b3ac28de86c1e3a82ed21051d8590fcb86ca6af), [`21a3569af8546401645c85f8f07f06a59ceac8a5`](https://github.com/wso2/identity-apps/commit/21a3569af8546401645c85f8f07f06a59ceac8a5), [`996eb0f85c0b24e6193e18a316f607a8c82f8406`](https://github.com/wso2/identity-apps/commit/996eb0f85c0b24e6193e18a316f607a8c82f8406)]:
  - @wso2is/admin.connections.v1@2.28.38
  - @wso2is/i18n@2.12.4
  - @wso2is/admin.authentication-flow-builder.v1@2.24.38
  - @wso2is/admin.core.v1@2.34.38
  - @wso2is/admin.extensions.v1@2.34.38
  - @wso2is/admin.identity-providers.v1@2.26.38
  - @wso2is/admin.organizations.v1@2.26.38
  - @wso2is/admin.roles.v2@2.26.38
  - @wso2is/admin.authorization.v1@2.25.14
  - @wso2is/admin.branding.v1@2.27.11
  - @wso2is/admin.claims.v1@2.25.38
  - @wso2is/admin.console-settings.v1@2.25.38
  - @wso2is/admin.impersonation.v1@1.6.38
  - @wso2is/admin.login-flow.ai.v1@2.26.38
  - @wso2is/admin.oidc-scopes.v1@2.25.38
  - @wso2is/admin.secrets.v1@2.25.38
  - @wso2is/admin.server-configurations.v1@2.29.11
  - @wso2is/admin.users.v1@2.28.7
  - @wso2is/admin.userstores.v1@2.25.38
  - @wso2is/admin.wsfed-configuration.v1@2.25.38
  - @wso2is/admin.application-templates.v1@1.4.38
  - @wso2is/admin.api-resources.v2@2.25.38
  - @wso2is/admin.feature-gate.v1@1.4.38
  - @wso2is/admin.template-core.v1@1.4.38

## 2.30.37

### Patch Changes

- Updated dependencies [[`849c07f68757a6f4aaccac19fe0387317a14c143`](https://github.com/wso2/identity-apps/commit/849c07f68757a6f4aaccac19fe0387317a14c143)]:
  - @wso2is/admin.users.v1@2.28.6
  - @wso2is/admin.claims.v1@2.25.37
  - @wso2is/admin.console-settings.v1@2.25.37
  - @wso2is/admin.core.v1@2.34.37
  - @wso2is/admin.extensions.v1@2.34.37
  - @wso2is/admin.organizations.v1@2.26.37
  - @wso2is/admin.roles.v2@2.26.37
  - @wso2is/admin.server-configurations.v1@2.29.10
  - @wso2is/admin.application-templates.v1@1.4.37
  - @wso2is/admin.authentication-flow-builder.v1@2.24.37
  - @wso2is/admin.connections.v1@2.28.37
  - @wso2is/admin.identity-providers.v1@2.26.37
  - @wso2is/admin.login-flow.ai.v1@2.26.37
  - @wso2is/admin.oidc-scopes.v1@2.25.37
  - @wso2is/admin.api-resources.v2@2.25.37
  - @wso2is/admin.branding.v1@2.27.10
  - @wso2is/admin.feature-gate.v1@1.4.37
  - @wso2is/admin.impersonation.v1@1.6.37
  - @wso2is/admin.secrets.v1@2.25.37
  - @wso2is/admin.template-core.v1@1.4.37
  - @wso2is/admin.userstores.v1@2.25.37
  - @wso2is/admin.wsfed-configuration.v1@2.25.37

## 2.30.36

### Patch Changes

- Updated dependencies [[`b049fa7a9c9dbecb70a3390ebc5cd02f0dfa5234`](https://github.com/wso2/identity-apps/commit/b049fa7a9c9dbecb70a3390ebc5cd02f0dfa5234)]:
  - @wso2is/admin.claims.v1@2.25.36
  - @wso2is/admin.users.v1@2.28.5
  - @wso2is/admin.connections.v1@2.28.36
  - @wso2is/admin.core.v1@2.34.36
  - @wso2is/admin.extensions.v1@2.34.36
  - @wso2is/admin.identity-providers.v1@2.26.36
  - @wso2is/admin.login-flow.ai.v1@2.26.36
  - @wso2is/admin.oidc-scopes.v1@2.25.36
  - @wso2is/admin.console-settings.v1@2.25.36
  - @wso2is/admin.organizations.v1@2.26.36
  - @wso2is/admin.roles.v2@2.26.36
  - @wso2is/admin.server-configurations.v1@2.29.9
  - @wso2is/admin.application-templates.v1@1.4.36
  - @wso2is/admin.authentication-flow-builder.v1@2.24.36
  - @wso2is/admin.api-resources.v2@2.25.36
  - @wso2is/admin.branding.v1@2.27.9
  - @wso2is/admin.feature-gate.v1@1.4.36
  - @wso2is/admin.impersonation.v1@1.6.36
  - @wso2is/admin.secrets.v1@2.25.36
  - @wso2is/admin.template-core.v1@1.4.36
  - @wso2is/admin.userstores.v1@2.25.36
  - @wso2is/admin.wsfed-configuration.v1@2.25.36

## 2.30.35

### Patch Changes

- Updated dependencies [[`1e0439099500238ef3e6eae0ecfe94ab91ae7c51`](https://github.com/wso2/identity-apps/commit/1e0439099500238ef3e6eae0ecfe94ab91ae7c51), [`02993f2768c985dd22ec77f39f52a7df3ec628ee`](https://github.com/wso2/identity-apps/commit/02993f2768c985dd22ec77f39f52a7df3ec628ee)]:
  - @wso2is/admin.console-settings.v1@2.25.35
  - @wso2is/admin.extensions.v1@2.34.35
  - @wso2is/admin.roles.v2@2.26.35
  - @wso2is/admin.core.v1@2.34.35
  - @wso2is/admin.userstores.v1@2.25.35
  - @wso2is/admin.connections.v1@2.28.35
  - @wso2is/admin.authentication-flow-builder.v1@2.24.35
  - @wso2is/admin.branding.v1@2.27.8
  - @wso2is/admin.claims.v1@2.25.35
  - @wso2is/admin.identity-providers.v1@2.26.35
  - @wso2is/admin.organizations.v1@2.26.35
  - @wso2is/admin.server-configurations.v1@2.29.8
  - @wso2is/admin.users.v1@2.28.4
  - @wso2is/admin.api-resources.v2@2.25.35
  - @wso2is/admin.application-templates.v1@1.4.35
  - @wso2is/admin.feature-gate.v1@1.4.35
  - @wso2is/admin.impersonation.v1@1.6.35
  - @wso2is/admin.login-flow.ai.v1@2.26.35
  - @wso2is/admin.oidc-scopes.v1@2.25.35
  - @wso2is/admin.secrets.v1@2.25.35
  - @wso2is/admin.template-core.v1@1.4.35
  - @wso2is/admin.wsfed-configuration.v1@2.25.35

## 2.30.34

### Patch Changes

- Updated dependencies [[`0f19b9b0d7b307526d6be48950fe113d61b93d78`](https://github.com/wso2/identity-apps/commit/0f19b9b0d7b307526d6be48950fe113d61b93d78)]:
  - @wso2is/admin.users.v1@2.28.3
  - @wso2is/admin.claims.v1@2.25.34
  - @wso2is/admin.console-settings.v1@2.25.34
  - @wso2is/admin.core.v1@2.34.34
  - @wso2is/admin.extensions.v1@2.34.34
  - @wso2is/admin.organizations.v1@2.26.34
  - @wso2is/admin.roles.v2@2.26.34
  - @wso2is/admin.server-configurations.v1@2.29.7
  - @wso2is/admin.application-templates.v1@1.4.34
  - @wso2is/admin.authentication-flow-builder.v1@2.24.34
  - @wso2is/admin.connections.v1@2.28.34
  - @wso2is/admin.identity-providers.v1@2.26.34
  - @wso2is/admin.login-flow.ai.v1@2.26.34
  - @wso2is/admin.oidc-scopes.v1@2.25.34
  - @wso2is/admin.api-resources.v2@2.25.34
  - @wso2is/admin.branding.v1@2.27.7
  - @wso2is/admin.feature-gate.v1@1.4.34
  - @wso2is/admin.impersonation.v1@1.6.34
  - @wso2is/admin.secrets.v1@2.25.34
  - @wso2is/admin.template-core.v1@1.4.34
  - @wso2is/admin.userstores.v1@2.25.34
  - @wso2is/admin.wsfed-configuration.v1@2.25.34

## 2.30.33

### Patch Changes

- Updated dependencies [[`cb5cbc1494f3193a8111f80081d4b86cac9ee6fb`](https://github.com/wso2/identity-apps/commit/cb5cbc1494f3193a8111f80081d4b86cac9ee6fb)]:
  - @wso2is/admin.claims.v1@2.25.33
  - @wso2is/admin.connections.v1@2.28.33
  - @wso2is/admin.core.v1@2.34.33
  - @wso2is/admin.extensions.v1@2.34.33
  - @wso2is/admin.identity-providers.v1@2.26.33
  - @wso2is/admin.login-flow.ai.v1@2.26.33
  - @wso2is/admin.oidc-scopes.v1@2.25.33
  - @wso2is/admin.users.v1@2.28.2
  - @wso2is/admin.application-templates.v1@1.4.33
  - @wso2is/admin.authentication-flow-builder.v1@2.24.33
  - @wso2is/admin.console-settings.v1@2.25.33
  - @wso2is/admin.organizations.v1@2.26.33
  - @wso2is/admin.roles.v2@2.26.33
  - @wso2is/admin.api-resources.v2@2.25.33
  - @wso2is/admin.branding.v1@2.27.6
  - @wso2is/admin.feature-gate.v1@1.4.33
  - @wso2is/admin.impersonation.v1@1.6.33
  - @wso2is/admin.secrets.v1@2.25.33
  - @wso2is/admin.server-configurations.v1@2.29.6
  - @wso2is/admin.template-core.v1@1.4.33
  - @wso2is/admin.userstores.v1@2.25.33
  - @wso2is/admin.wsfed-configuration.v1@2.25.33

## 2.30.32

### Patch Changes

- Updated dependencies [[`34f1c785d309fdce41218aa9fbcb8f36595d39ba`](https://github.com/wso2/identity-apps/commit/34f1c785d309fdce41218aa9fbcb8f36595d39ba)]:
  - @wso2is/admin.claims.v1@2.25.32
  - @wso2is/admin.connections.v1@2.28.32
  - @wso2is/admin.core.v1@2.34.32
  - @wso2is/admin.extensions.v1@2.34.32
  - @wso2is/admin.identity-providers.v1@2.26.32
  - @wso2is/admin.login-flow.ai.v1@2.26.32
  - @wso2is/admin.oidc-scopes.v1@2.25.32
  - @wso2is/admin.users.v1@2.28.1
  - @wso2is/admin.application-templates.v1@1.4.32
  - @wso2is/admin.authentication-flow-builder.v1@2.24.32
  - @wso2is/admin.console-settings.v1@2.25.32
  - @wso2is/admin.organizations.v1@2.26.32
  - @wso2is/admin.roles.v2@2.26.32
  - @wso2is/admin.api-resources.v2@2.25.32
  - @wso2is/admin.branding.v1@2.27.5
  - @wso2is/admin.feature-gate.v1@1.4.32
  - @wso2is/admin.impersonation.v1@1.6.32
  - @wso2is/admin.secrets.v1@2.25.32
  - @wso2is/admin.server-configurations.v1@2.29.5
  - @wso2is/admin.template-core.v1@1.4.32
  - @wso2is/admin.userstores.v1@2.25.32
  - @wso2is/admin.wsfed-configuration.v1@2.25.32

## 2.30.31

### Patch Changes

- Updated dependencies [[`ce35db51c7bbf9fc894b71ecffd52d20413a4dd9`](https://github.com/wso2/identity-apps/commit/ce35db51c7bbf9fc894b71ecffd52d20413a4dd9), [`b7923d6f9ecdc70e314c14a328db8c551621eecb`](https://github.com/wso2/identity-apps/commit/b7923d6f9ecdc70e314c14a328db8c551621eecb), [`8294398b57416fd6648c1af9fecee230c198ac28`](https://github.com/wso2/identity-apps/commit/8294398b57416fd6648c1af9fecee230c198ac28), [`4def165b624e0f2533d8ad158158b4909c24913a`](https://github.com/wso2/identity-apps/commit/4def165b624e0f2533d8ad158158b4909c24913a)]:
  - @wso2is/admin.users.v1@2.28.0
  - @wso2is/admin.core.v1@2.34.31
  - @wso2is/admin.server-configurations.v1@2.29.4
  - @wso2is/i18n@2.12.3
  - @wso2is/core@2.4.3
  - @wso2is/admin.claims.v1@2.25.31
  - @wso2is/admin.extensions.v1@2.34.31
  - @wso2is/admin.console-settings.v1@2.25.31
  - @wso2is/admin.organizations.v1@2.26.31
  - @wso2is/admin.roles.v2@2.26.31
  - @wso2is/admin.api-resources.v2@2.25.31
  - @wso2is/admin.application-templates.v1@1.4.31
  - @wso2is/admin.authentication-flow-builder.v1@2.24.31
  - @wso2is/admin.branding.v1@2.27.4
  - @wso2is/admin.connections.v1@2.28.31
  - @wso2is/admin.feature-gate.v1@1.4.31
  - @wso2is/admin.identity-providers.v1@2.26.31
  - @wso2is/admin.impersonation.v1@1.6.31
  - @wso2is/admin.login-flow.ai.v1@2.26.31
  - @wso2is/admin.oidc-scopes.v1@2.25.31
  - @wso2is/admin.secrets.v1@2.25.31
  - @wso2is/admin.template-core.v1@1.4.31
  - @wso2is/admin.userstores.v1@2.25.31
  - @wso2is/admin.wsfed-configuration.v1@2.25.31
  - @wso2is/admin.authorization.v1@2.25.13
  - @wso2is/access-control@3.3.3
  - @wso2is/form@2.5.7
  - @wso2is/forms@2.3.3
  - @wso2is/react-components@2.8.7

## 2.30.30

### Patch Changes

- Updated dependencies [[`798fa126edf561e196e82cf007992b0d335327c8`](https://github.com/wso2/identity-apps/commit/798fa126edf561e196e82cf007992b0d335327c8)]:
  - @wso2is/admin.userstores.v1@2.25.30
  - @wso2is/admin.claims.v1@2.25.30
  - @wso2is/admin.connections.v1@2.28.30
  - @wso2is/admin.console-settings.v1@2.25.30
  - @wso2is/admin.core.v1@2.34.30
  - @wso2is/admin.extensions.v1@2.34.30
  - @wso2is/admin.identity-providers.v1@2.26.30
  - @wso2is/admin.organizations.v1@2.26.30
  - @wso2is/admin.roles.v2@2.26.30
  - @wso2is/admin.users.v1@2.27.30
  - @wso2is/admin.login-flow.ai.v1@2.26.30
  - @wso2is/admin.oidc-scopes.v1@2.25.30
  - @wso2is/admin.application-templates.v1@1.4.30
  - @wso2is/admin.authentication-flow-builder.v1@2.24.30
  - @wso2is/admin.api-resources.v2@2.25.30
  - @wso2is/admin.branding.v1@2.27.3
  - @wso2is/admin.feature-gate.v1@1.4.30
  - @wso2is/admin.impersonation.v1@1.6.30
  - @wso2is/admin.secrets.v1@2.25.30
  - @wso2is/admin.server-configurations.v1@2.29.3
  - @wso2is/admin.template-core.v1@1.4.30
  - @wso2is/admin.wsfed-configuration.v1@2.25.30

## 2.30.29

### Patch Changes

- Updated dependencies [[`10f5bf644f973552f3c3d155fda410b6e071f147`](https://github.com/wso2/identity-apps/commit/10f5bf644f973552f3c3d155fda410b6e071f147)]:
  - @wso2is/admin.extensions.v1@2.34.29
  - @wso2is/admin.claims.v1@2.25.29
  - @wso2is/core@2.4.2
  - @wso2is/admin.authentication-flow-builder.v1@2.24.29
  - @wso2is/admin.branding.v1@2.27.2
  - @wso2is/admin.connections.v1@2.28.29
  - @wso2is/admin.console-settings.v1@2.25.29
  - @wso2is/admin.core.v1@2.34.29
  - @wso2is/admin.identity-providers.v1@2.26.29
  - @wso2is/admin.organizations.v1@2.26.29
  - @wso2is/admin.roles.v2@2.26.29
  - @wso2is/admin.server-configurations.v1@2.29.2
  - @wso2is/admin.users.v1@2.27.29
  - @wso2is/admin.userstores.v1@2.25.29
  - @wso2is/admin.login-flow.ai.v1@2.26.29
  - @wso2is/admin.oidc-scopes.v1@2.25.29
  - @wso2is/admin.api-resources.v2@2.25.29
  - @wso2is/admin.authorization.v1@2.25.12
  - @wso2is/admin.feature-gate.v1@1.4.29
  - @wso2is/admin.impersonation.v1@1.6.29
  - @wso2is/admin.secrets.v1@2.25.29
  - @wso2is/admin.template-core.v1@1.4.29
  - @wso2is/admin.wsfed-configuration.v1@2.25.29
  - @wso2is/access-control@3.3.2
  - @wso2is/form@2.5.6
  - @wso2is/forms@2.3.2
  - @wso2is/i18n@2.12.2
  - @wso2is/react-components@2.8.6
  - @wso2is/admin.application-templates.v1@1.4.29

## 2.30.28

### Patch Changes

- Updated dependencies [[`8773370130811defa922868d08c4f1ac1e006eda`](https://github.com/wso2/identity-apps/commit/8773370130811defa922868d08c4f1ac1e006eda)]:
  - @wso2is/admin.claims.v1@2.25.28
  - @wso2is/i18n@2.12.1
  - @wso2is/admin.core.v1@2.34.28
  - @wso2is/admin.extensions.v1@2.34.28
  - @wso2is/admin.organizations.v1@2.26.28
  - @wso2is/admin.users.v1@2.27.28
  - @wso2is/admin.connections.v1@2.28.28
  - @wso2is/admin.identity-providers.v1@2.26.28
  - @wso2is/admin.login-flow.ai.v1@2.26.28
  - @wso2is/admin.oidc-scopes.v1@2.25.28
  - @wso2is/admin.authorization.v1@2.25.11
  - @wso2is/admin.branding.v1@2.27.1
  - @wso2is/admin.console-settings.v1@2.25.28
  - @wso2is/admin.impersonation.v1@1.6.28
  - @wso2is/admin.roles.v2@2.26.28
  - @wso2is/admin.secrets.v1@2.25.28
  - @wso2is/admin.server-configurations.v1@2.29.1
  - @wso2is/admin.userstores.v1@2.25.28
  - @wso2is/admin.wsfed-configuration.v1@2.25.28
  - @wso2is/admin.api-resources.v2@2.25.28
  - @wso2is/admin.application-templates.v1@1.4.28
  - @wso2is/admin.authentication-flow-builder.v1@2.24.28
  - @wso2is/admin.feature-gate.v1@1.4.28
  - @wso2is/admin.template-core.v1@1.4.28

## 2.30.27

### Patch Changes

- Updated dependencies [[`825c12b034fa8db01857a10b3fb9ff36314bce1a`](https://github.com/wso2/identity-apps/commit/825c12b034fa8db01857a10b3fb9ff36314bce1a), [`7c573064160ca9f7a3845891ff1ce5b8ccfb6700`](https://github.com/wso2/identity-apps/commit/7c573064160ca9f7a3845891ff1ce5b8ccfb6700)]:
  - @wso2is/admin.branding.v1@2.27.0
  - @wso2is/i18n@2.12.0
  - @wso2is/admin.server-configurations.v1@2.29.0
  - @wso2is/admin.core.v1@2.34.27
  - @wso2is/admin.authorization.v1@2.25.10
  - @wso2is/admin.claims.v1@2.25.27
  - @wso2is/admin.connections.v1@2.28.27
  - @wso2is/admin.console-settings.v1@2.25.27
  - @wso2is/admin.extensions.v1@2.34.27
  - @wso2is/admin.identity-providers.v1@2.26.27
  - @wso2is/admin.impersonation.v1@1.6.27
  - @wso2is/admin.login-flow.ai.v1@2.26.27
  - @wso2is/admin.oidc-scopes.v1@2.25.27
  - @wso2is/admin.organizations.v1@2.26.27
  - @wso2is/admin.roles.v2@2.26.27
  - @wso2is/admin.secrets.v1@2.25.27
  - @wso2is/admin.users.v1@2.27.27
  - @wso2is/admin.userstores.v1@2.25.27
  - @wso2is/admin.wsfed-configuration.v1@2.25.27
  - @wso2is/admin.authentication-flow-builder.v1@2.24.27
  - @wso2is/admin.application-templates.v1@1.4.27
  - @wso2is/admin.api-resources.v2@2.25.27
  - @wso2is/admin.feature-gate.v1@1.4.27
  - @wso2is/admin.template-core.v1@1.4.27

## 2.30.26

### Patch Changes

- Updated dependencies [[`3fb654d08acfd029039afd1a07190d10e347b25d`](https://github.com/wso2/identity-apps/commit/3fb654d08acfd029039afd1a07190d10e347b25d), [`cdd3bfb5452ec094b8ab5f2bffc70015ed9d4453`](https://github.com/wso2/identity-apps/commit/cdd3bfb5452ec094b8ab5f2bffc70015ed9d4453), [`7e2588d91b8c20927219c6e6fa36daf87a18a0f6`](https://github.com/wso2/identity-apps/commit/7e2588d91b8c20927219c6e6fa36daf87a18a0f6)]:
  - @wso2is/admin.users.v1@2.27.26
  - @wso2is/admin.organizations.v1@2.26.26
  - @wso2is/i18n@2.11.0
  - @wso2is/admin.claims.v1@2.25.26
  - @wso2is/admin.console-settings.v1@2.25.26
  - @wso2is/admin.core.v1@2.34.26
  - @wso2is/admin.extensions.v1@2.34.26
  - @wso2is/admin.roles.v2@2.26.26
  - @wso2is/admin.server-configurations.v1@2.28.26
  - @wso2is/admin.authorization.v1@2.25.9
  - @wso2is/admin.branding.v1@2.26.26
  - @wso2is/admin.connections.v1@2.28.26
  - @wso2is/admin.identity-providers.v1@2.26.26
  - @wso2is/admin.impersonation.v1@1.6.26
  - @wso2is/admin.login-flow.ai.v1@2.26.26
  - @wso2is/admin.oidc-scopes.v1@2.25.26
  - @wso2is/admin.secrets.v1@2.25.26
  - @wso2is/admin.userstores.v1@2.25.26
  - @wso2is/admin.wsfed-configuration.v1@2.25.26
  - @wso2is/react-components@2.8.5
  - @wso2is/admin.authentication-flow-builder.v1@2.24.26
  - @wso2is/admin.feature-gate.v1@1.4.26
  - @wso2is/admin.application-templates.v1@1.4.26
  - @wso2is/admin.api-resources.v2@2.25.26
  - @wso2is/admin.template-core.v1@1.4.26
  - @wso2is/form@2.5.5

## 2.30.25

### Patch Changes

- Updated dependencies [[`b1d9ceb84cd80876dbe86f8c7730d18af274a1a5`](https://github.com/wso2/identity-apps/commit/b1d9ceb84cd80876dbe86f8c7730d18af274a1a5)]:
  - @wso2is/admin.template-core.v1@1.4.25
  - @wso2is/admin.application-templates.v1@1.4.25
  - @wso2is/admin.connections.v1@2.28.25
  - @wso2is/admin.core.v1@2.34.25
  - @wso2is/admin.authentication-flow-builder.v1@2.24.25
  - @wso2is/admin.console-settings.v1@2.25.25
  - @wso2is/admin.extensions.v1@2.34.25
  - @wso2is/admin.identity-providers.v1@2.26.25
  - @wso2is/admin.login-flow.ai.v1@2.26.25
  - @wso2is/admin.oidc-scopes.v1@2.25.25
  - @wso2is/admin.organizations.v1@2.26.25
  - @wso2is/admin.roles.v2@2.26.25
  - @wso2is/admin.api-resources.v2@2.25.25
  - @wso2is/admin.branding.v1@2.26.25
  - @wso2is/admin.claims.v1@2.25.25
  - @wso2is/admin.feature-gate.v1@1.4.25
  - @wso2is/admin.impersonation.v1@1.6.25
  - @wso2is/admin.secrets.v1@2.25.25
  - @wso2is/admin.server-configurations.v1@2.28.25
  - @wso2is/admin.users.v1@2.27.25
  - @wso2is/admin.userstores.v1@2.25.25
  - @wso2is/admin.wsfed-configuration.v1@2.25.25

## 2.30.24

### Patch Changes

- Updated dependencies [[`7ae5f3a133de1f6f82a50a8e93f5bd9ec3079e70`](https://github.com/wso2/identity-apps/commit/7ae5f3a133de1f6f82a50a8e93f5bd9ec3079e70)]:
  - @wso2is/admin.users.v1@2.27.24
  - @wso2is/admin.claims.v1@2.25.24
  - @wso2is/admin.console-settings.v1@2.25.24
  - @wso2is/admin.core.v1@2.34.24
  - @wso2is/admin.extensions.v1@2.34.24
  - @wso2is/admin.organizations.v1@2.26.24
  - @wso2is/admin.roles.v2@2.26.24
  - @wso2is/admin.server-configurations.v1@2.28.24
  - @wso2is/admin.authorization.v1@2.25.8
  - @wso2is/admin.branding.v1@2.26.24
  - @wso2is/admin.connections.v1@2.28.24
  - @wso2is/admin.identity-providers.v1@2.26.24
  - @wso2is/admin.impersonation.v1@1.6.24
  - @wso2is/admin.login-flow.ai.v1@2.26.24
  - @wso2is/admin.oidc-scopes.v1@2.25.24
  - @wso2is/admin.secrets.v1@2.25.24
  - @wso2is/admin.userstores.v1@2.25.24
  - @wso2is/admin.wsfed-configuration.v1@2.25.24
  - @wso2is/react-components@2.8.4
  - @wso2is/admin.application-templates.v1@1.4.24
  - @wso2is/admin.authentication-flow-builder.v1@2.24.24
  - @wso2is/admin.api-resources.v2@2.25.24
  - @wso2is/admin.feature-gate.v1@1.4.24
  - @wso2is/admin.template-core.v1@1.4.24
  - @wso2is/form@2.5.4

## 2.30.23

### Patch Changes

- [#6993](https://github.com/wso2/identity-apps/pull/6993) [`33dbbd9f8461a6a2001aa8a8189a48d24991e87b`](https://github.com/wso2/identity-apps/commit/33dbbd9f8461a6a2001aa8a8189a48d24991e87b) Thanks [@mpmadhavig](https://github.com/mpmadhavig)! - Add Access Token Attributes

- Updated dependencies [[`33dbbd9f8461a6a2001aa8a8189a48d24991e87b`](https://github.com/wso2/identity-apps/commit/33dbbd9f8461a6a2001aa8a8189a48d24991e87b)]:
  - @wso2is/i18n@2.10.6
  - @wso2is/admin.application-templates.v1@1.4.23
  - @wso2is/admin.authentication-flow-builder.v1@2.24.23
  - @wso2is/admin.connections.v1@2.28.23
  - @wso2is/admin.console-settings.v1@2.25.23
  - @wso2is/admin.core.v1@2.34.23
  - @wso2is/admin.extensions.v1@2.34.23
  - @wso2is/admin.identity-providers.v1@2.26.23
  - @wso2is/admin.login-flow.ai.v1@2.26.23
  - @wso2is/admin.oidc-scopes.v1@2.25.23
  - @wso2is/admin.organizations.v1@2.26.23
  - @wso2is/admin.roles.v2@2.26.23
  - @wso2is/admin.authorization.v1@2.25.7
  - @wso2is/admin.branding.v1@2.26.23
  - @wso2is/admin.claims.v1@2.25.23
  - @wso2is/admin.impersonation.v1@1.6.23
  - @wso2is/admin.secrets.v1@2.25.23
  - @wso2is/admin.server-configurations.v1@2.28.23
  - @wso2is/admin.users.v1@2.27.23
  - @wso2is/admin.userstores.v1@2.25.23
  - @wso2is/admin.wsfed-configuration.v1@2.25.23
  - @wso2is/react-components@2.8.3
  - @wso2is/admin.api-resources.v2@2.25.23
  - @wso2is/admin.feature-gate.v1@1.4.23
  - @wso2is/admin.template-core.v1@1.4.23
  - @wso2is/form@2.5.3

## 2.30.22

### Patch Changes

- Updated dependencies [[`5abc80550e535bcace8a4d2338d89bcf9c72e7a6`](https://github.com/wso2/identity-apps/commit/5abc80550e535bcace8a4d2338d89bcf9c72e7a6), [`34709e98e3fcc87c0659d49f6a202c190a649cfd`](https://github.com/wso2/identity-apps/commit/34709e98e3fcc87c0659d49f6a202c190a649cfd), [`1a5c99118ee5089c24930ef20968fb00315a7a6e`](https://github.com/wso2/identity-apps/commit/1a5c99118ee5089c24930ef20968fb00315a7a6e), [`a1ee2568f3fedfb81a6b24b7cd57022e44e8074c`](https://github.com/wso2/identity-apps/commit/a1ee2568f3fedfb81a6b24b7cd57022e44e8074c)]:
  - @wso2is/admin.roles.v2@2.26.22
  - @wso2is/admin.console-settings.v1@2.25.22
  - @wso2is/admin.core.v1@2.34.22
  - @wso2is/admin.template-core.v1@1.4.22
  - @wso2is/admin.connections.v1@2.28.22
  - @wso2is/admin.extensions.v1@2.34.22
  - @wso2is/admin.identity-providers.v1@2.26.22
  - @wso2is/admin.organizations.v1@2.26.22
  - @wso2is/admin.users.v1@2.27.22
  - @wso2is/admin.api-resources.v2@2.25.22
  - @wso2is/admin.application-templates.v1@1.4.22
  - @wso2is/admin.authentication-flow-builder.v1@2.24.22
  - @wso2is/admin.branding.v1@2.26.22
  - @wso2is/admin.claims.v1@2.25.22
  - @wso2is/admin.feature-gate.v1@1.4.22
  - @wso2is/admin.impersonation.v1@1.6.22
  - @wso2is/admin.login-flow.ai.v1@2.26.22
  - @wso2is/admin.oidc-scopes.v1@2.25.22
  - @wso2is/admin.secrets.v1@2.25.22
  - @wso2is/admin.server-configurations.v1@2.28.22
  - @wso2is/admin.userstores.v1@2.25.22
  - @wso2is/admin.wsfed-configuration.v1@2.25.22

## 2.30.21

### Patch Changes

- Updated dependencies [[`4b477833d0178b12ceba5c8623505c33c288b3c6`](https://github.com/wso2/identity-apps/commit/4b477833d0178b12ceba5c8623505c33c288b3c6)]:
  - @wso2is/core@2.4.1
  - @wso2is/i18n@2.10.5
  - @wso2is/admin.api-resources.v2@2.25.21
  - @wso2is/admin.authentication-flow-builder.v1@2.24.21
  - @wso2is/admin.authorization.v1@2.25.6
  - @wso2is/admin.branding.v1@2.26.21
  - @wso2is/admin.claims.v1@2.25.21
  - @wso2is/admin.connections.v1@2.28.21
  - @wso2is/admin.console-settings.v1@2.25.21
  - @wso2is/admin.core.v1@2.34.21
  - @wso2is/admin.extensions.v1@2.34.21
  - @wso2is/admin.feature-gate.v1@1.4.21
  - @wso2is/admin.identity-providers.v1@2.26.21
  - @wso2is/admin.impersonation.v1@1.6.21
  - @wso2is/admin.login-flow.ai.v1@2.26.21
  - @wso2is/admin.oidc-scopes.v1@2.25.21
  - @wso2is/admin.organizations.v1@2.26.21
  - @wso2is/admin.roles.v2@2.26.21
  - @wso2is/admin.secrets.v1@2.25.21
  - @wso2is/admin.server-configurations.v1@2.28.21
  - @wso2is/admin.template-core.v1@1.4.21
  - @wso2is/admin.users.v1@2.27.21
  - @wso2is/admin.userstores.v1@2.25.21
  - @wso2is/admin.wsfed-configuration.v1@2.25.21
  - @wso2is/access-control@3.3.1
  - @wso2is/form@2.5.2
  - @wso2is/forms@2.3.1
  - @wso2is/react-components@2.8.2
  - @wso2is/admin.application-templates.v1@1.4.21

## 2.30.20

### Patch Changes

- Updated dependencies [[`526596d57622f00f332376ee9a1414c166a7bfd2`](https://github.com/wso2/identity-apps/commit/526596d57622f00f332376ee9a1414c166a7bfd2)]:
  - @wso2is/admin.users.v1@2.27.20
  - @wso2is/i18n@2.10.4
  - @wso2is/admin.claims.v1@2.25.20
  - @wso2is/admin.console-settings.v1@2.25.20
  - @wso2is/admin.core.v1@2.34.20
  - @wso2is/admin.extensions.v1@2.34.20
  - @wso2is/admin.organizations.v1@2.26.20
  - @wso2is/admin.roles.v2@2.26.20
  - @wso2is/admin.server-configurations.v1@2.28.20
  - @wso2is/admin.authorization.v1@2.25.5
  - @wso2is/admin.branding.v1@2.26.20
  - @wso2is/admin.connections.v1@2.28.20
  - @wso2is/admin.identity-providers.v1@2.26.20
  - @wso2is/admin.impersonation.v1@1.6.20
  - @wso2is/admin.login-flow.ai.v1@2.26.20
  - @wso2is/admin.oidc-scopes.v1@2.25.20
  - @wso2is/admin.secrets.v1@2.25.20
  - @wso2is/admin.userstores.v1@2.25.20
  - @wso2is/admin.wsfed-configuration.v1@2.25.20
  - @wso2is/admin.application-templates.v1@1.4.20
  - @wso2is/admin.authentication-flow-builder.v1@2.24.20
  - @wso2is/admin.api-resources.v2@2.25.20
  - @wso2is/admin.feature-gate.v1@1.4.20
  - @wso2is/admin.template-core.v1@1.4.20

## 2.30.19

### Patch Changes

- [#7091](https://github.com/wso2/identity-apps/pull/7091) [`050facbeac627265737d11bcd18b5ac2f0c32d72`](https://github.com/wso2/identity-apps/commit/050facbeac627265737d11bcd18b5ac2f0c32d72) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Bump `@oxygen-ui/react` and `@oxygen-ui/react-icons` to v2.0.0

- Updated dependencies [[`050facbeac627265737d11bcd18b5ac2f0c32d72`](https://github.com/wso2/identity-apps/commit/050facbeac627265737d11bcd18b5ac2f0c32d72)]:
  - @wso2is/admin.authentication-flow-builder.v1@2.24.19
  - @wso2is/admin.server-configurations.v1@2.28.19
  - @wso2is/admin.wsfed-configuration.v1@2.25.19
  - @wso2is/admin.identity-providers.v1@2.26.19
  - @wso2is/admin.console-settings.v1@2.25.19
  - @wso2is/admin.api-resources.v2@2.25.19
  - @wso2is/admin.authorization.v1@2.25.4
  - @wso2is/admin.impersonation.v1@1.6.19
  - @wso2is/admin.login-flow.ai.v1@2.26.19
  - @wso2is/admin.organizations.v1@2.26.19
  - @wso2is/admin.feature-gate.v1@1.4.19
  - @wso2is/admin.connections.v1@2.28.19
  - @wso2is/admin.oidc-scopes.v1@2.25.19
  - @wso2is/admin.extensions.v1@2.34.19
  - @wso2is/admin.userstores.v1@2.25.19
  - @wso2is/admin.branding.v1@2.26.19
  - @wso2is/admin.secrets.v1@2.25.19
  - @wso2is/admin.claims.v1@2.25.19
  - @wso2is/react-components@2.8.1
  - @wso2is/admin.roles.v2@2.26.19
  - @wso2is/admin.users.v1@2.27.19
  - @wso2is/admin.core.v1@2.34.19
  - @wso2is/form@2.5.1
  - @wso2is/admin.application-templates.v1@1.4.19
  - @wso2is/admin.template-core.v1@1.4.19

## 2.30.18

### Patch Changes

- Updated dependencies [[`f182ffa423a8b95e46cef7220be8ef73639ddfbd`](https://github.com/wso2/identity-apps/commit/f182ffa423a8b95e46cef7220be8ef73639ddfbd)]:
  - @wso2is/admin.console-settings.v1@2.25.18
  - @wso2is/admin.connections.v1@2.28.18
  - @wso2is/admin.core.v1@2.34.18
  - @wso2is/admin.application-templates.v1@1.4.18
  - @wso2is/admin.authentication-flow-builder.v1@2.24.18
  - @wso2is/admin.extensions.v1@2.34.18
  - @wso2is/admin.identity-providers.v1@2.26.18
  - @wso2is/admin.login-flow.ai.v1@2.26.18
  - @wso2is/admin.oidc-scopes.v1@2.25.18
  - @wso2is/admin.organizations.v1@2.26.18
  - @wso2is/admin.roles.v2@2.26.18
  - @wso2is/admin.api-resources.v2@2.25.18
  - @wso2is/admin.branding.v1@2.26.18
  - @wso2is/admin.claims.v1@2.25.18
  - @wso2is/admin.feature-gate.v1@1.4.18
  - @wso2is/admin.impersonation.v1@1.6.18
  - @wso2is/admin.secrets.v1@2.25.18
  - @wso2is/admin.server-configurations.v1@2.28.18
  - @wso2is/admin.template-core.v1@1.4.18
  - @wso2is/admin.users.v1@2.27.18
  - @wso2is/admin.userstores.v1@2.25.18
  - @wso2is/admin.wsfed-configuration.v1@2.25.18

## 2.30.17

### Patch Changes

- [#7088](https://github.com/wso2/identity-apps/pull/7088) [`06fc3cf8bae8268b7b632ef06c9c2bb33d77d9e1`](https://github.com/wso2/identity-apps/commit/06fc3cf8bae8268b7b632ef06c9c2bb33d77d9e1) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Fix Access Token Type Not Updating Correctly

- Updated dependencies []:
  - @wso2is/admin.application-templates.v1@1.4.17
  - @wso2is/admin.authentication-flow-builder.v1@2.24.17
  - @wso2is/admin.connections.v1@2.28.17
  - @wso2is/admin.console-settings.v1@2.25.17
  - @wso2is/admin.core.v1@2.34.17
  - @wso2is/admin.extensions.v1@2.34.17
  - @wso2is/admin.identity-providers.v1@2.26.17
  - @wso2is/admin.login-flow.ai.v1@2.26.17
  - @wso2is/admin.oidc-scopes.v1@2.25.17
  - @wso2is/admin.organizations.v1@2.26.17
  - @wso2is/admin.roles.v2@2.26.17
  - @wso2is/admin.api-resources.v2@2.25.17
  - @wso2is/admin.branding.v1@2.26.17
  - @wso2is/admin.claims.v1@2.25.17
  - @wso2is/admin.feature-gate.v1@1.4.17
  - @wso2is/admin.impersonation.v1@1.6.17
  - @wso2is/admin.secrets.v1@2.25.17
  - @wso2is/admin.server-configurations.v1@2.28.17
  - @wso2is/admin.template-core.v1@1.4.17
  - @wso2is/admin.users.v1@2.27.17
  - @wso2is/admin.userstores.v1@2.25.17
  - @wso2is/admin.wsfed-configuration.v1@2.25.17

## 2.30.16

### Patch Changes

- Updated dependencies [[`014b835beeede9e29f7e30525a8cf13ce5a5301d`](https://github.com/wso2/identity-apps/commit/014b835beeede9e29f7e30525a8cf13ce5a5301d), [`b36f228f386ab8f9765d36f3fa7d7b4ff9c88c1c`](https://github.com/wso2/identity-apps/commit/b36f228f386ab8f9765d36f3fa7d7b4ff9c88c1c)]:
  - @wso2is/admin.login-flow.ai.v1@2.26.16
  - @wso2is/admin.console-settings.v1@2.25.16
  - @wso2is/admin.authentication-flow-builder.v1@2.24.16
  - @wso2is/admin.connections.v1@2.28.16
  - @wso2is/admin.core.v1@2.34.16
  - @wso2is/admin.application-templates.v1@1.4.16
  - @wso2is/admin.extensions.v1@2.34.16
  - @wso2is/admin.identity-providers.v1@2.26.16
  - @wso2is/admin.oidc-scopes.v1@2.25.16
  - @wso2is/admin.organizations.v1@2.26.16
  - @wso2is/admin.roles.v2@2.26.16
  - @wso2is/admin.api-resources.v2@2.25.16
  - @wso2is/admin.branding.v1@2.26.16
  - @wso2is/admin.claims.v1@2.25.16
  - @wso2is/admin.feature-gate.v1@1.4.16
  - @wso2is/admin.impersonation.v1@1.6.16
  - @wso2is/admin.secrets.v1@2.25.16
  - @wso2is/admin.server-configurations.v1@2.28.16
  - @wso2is/admin.template-core.v1@1.4.16
  - @wso2is/admin.users.v1@2.27.16
  - @wso2is/admin.userstores.v1@2.25.16
  - @wso2is/admin.wsfed-configuration.v1@2.25.16

## 2.30.15

### Patch Changes

- Updated dependencies [[`c3691192b4104c569bf9009a51030916fa2e72c8`](https://github.com/wso2/identity-apps/commit/c3691192b4104c569bf9009a51030916fa2e72c8)]:
  - @wso2is/admin.userstores.v1@2.25.15
  - @wso2is/admin.claims.v1@2.25.15
  - @wso2is/admin.connections.v1@2.28.15
  - @wso2is/admin.console-settings.v1@2.25.15
  - @wso2is/admin.core.v1@2.34.15
  - @wso2is/admin.extensions.v1@2.34.15
  - @wso2is/admin.identity-providers.v1@2.26.15
  - @wso2is/admin.organizations.v1@2.26.15
  - @wso2is/admin.roles.v2@2.26.15
  - @wso2is/admin.users.v1@2.27.15
  - @wso2is/admin.application-templates.v1@1.4.15
  - @wso2is/admin.authentication-flow-builder.v1@2.24.15
  - @wso2is/admin.login-flow.ai.v1@2.26.15
  - @wso2is/admin.oidc-scopes.v1@2.25.15
  - @wso2is/admin.api-resources.v2@2.25.15
  - @wso2is/admin.branding.v1@2.26.15
  - @wso2is/admin.feature-gate.v1@1.4.15
  - @wso2is/admin.impersonation.v1@1.6.15
  - @wso2is/admin.secrets.v1@2.25.15
  - @wso2is/admin.server-configurations.v1@2.28.15
  - @wso2is/admin.template-core.v1@1.4.15
  - @wso2is/admin.wsfed-configuration.v1@2.25.15

## 2.30.14

### Patch Changes

- [#7078](https://github.com/wso2/identity-apps/pull/7078) [`062fb7ee176b7a96a580fbd7171bf94db99c4d2e`](https://github.com/wso2/identity-apps/commit/062fb7ee176b7a96a580fbd7171bf94db99c4d2e) Thanks [@Sachin-Mamoru](https://github.com/Sachin-Mamoru)! - update secret management script editor placeholder

- Updated dependencies [[`062fb7ee176b7a96a580fbd7171bf94db99c4d2e`](https://github.com/wso2/identity-apps/commit/062fb7ee176b7a96a580fbd7171bf94db99c4d2e)]:
  - @wso2is/admin.authentication-flow-builder.v1@2.24.14
  - @wso2is/i18n@2.10.3
  - @wso2is/admin.application-templates.v1@1.4.14
  - @wso2is/admin.connections.v1@2.28.14
  - @wso2is/admin.console-settings.v1@2.25.14
  - @wso2is/admin.core.v1@2.34.14
  - @wso2is/admin.extensions.v1@2.34.14
  - @wso2is/admin.identity-providers.v1@2.26.14
  - @wso2is/admin.login-flow.ai.v1@2.26.14
  - @wso2is/admin.oidc-scopes.v1@2.25.14
  - @wso2is/admin.organizations.v1@2.26.14
  - @wso2is/admin.roles.v2@2.26.14
  - @wso2is/admin.authorization.v1@2.25.3
  - @wso2is/admin.branding.v1@2.26.14
  - @wso2is/admin.claims.v1@2.25.14
  - @wso2is/admin.impersonation.v1@1.6.14
  - @wso2is/admin.secrets.v1@2.25.14
  - @wso2is/admin.server-configurations.v1@2.28.14
  - @wso2is/admin.users.v1@2.27.14
  - @wso2is/admin.userstores.v1@2.25.14
  - @wso2is/admin.wsfed-configuration.v1@2.25.14
  - @wso2is/admin.api-resources.v2@2.25.14
  - @wso2is/admin.feature-gate.v1@1.4.14
  - @wso2is/admin.template-core.v1@1.4.14

## 2.30.13

### Patch Changes

- Updated dependencies [[`f9090c4fa6aa5f701aee3a23fc929fccdd4c5de8`](https://github.com/wso2/identity-apps/commit/f9090c4fa6aa5f701aee3a23fc929fccdd4c5de8)]:
  - @wso2is/admin.users.v1@2.27.13
  - @wso2is/admin.claims.v1@2.25.13
  - @wso2is/admin.console-settings.v1@2.25.13
  - @wso2is/admin.core.v1@2.34.13
  - @wso2is/admin.extensions.v1@2.34.13
  - @wso2is/admin.organizations.v1@2.26.13
  - @wso2is/admin.roles.v2@2.26.13
  - @wso2is/admin.server-configurations.v1@2.28.13
  - @wso2is/admin.application-templates.v1@1.4.13
  - @wso2is/admin.authentication-flow-builder.v1@2.24.13
  - @wso2is/admin.connections.v1@2.28.13
  - @wso2is/admin.identity-providers.v1@2.26.13
  - @wso2is/admin.login-flow.ai.v1@2.26.13
  - @wso2is/admin.oidc-scopes.v1@2.25.13
  - @wso2is/admin.api-resources.v2@2.25.13
  - @wso2is/admin.branding.v1@2.26.13
  - @wso2is/admin.feature-gate.v1@1.4.13
  - @wso2is/admin.impersonation.v1@1.6.13
  - @wso2is/admin.secrets.v1@2.25.13
  - @wso2is/admin.template-core.v1@1.4.13
  - @wso2is/admin.userstores.v1@2.25.13
  - @wso2is/admin.wsfed-configuration.v1@2.25.13

## 2.30.12

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.console-settings.v1@2.25.12
  - @wso2is/admin.core.v1@2.34.12
  - @wso2is/admin.connections.v1@2.28.12
  - @wso2is/admin.api-resources.v2@2.25.12
  - @wso2is/admin.application-templates.v1@1.4.12
  - @wso2is/admin.authentication-flow-builder.v1@2.24.12
  - @wso2is/admin.branding.v1@2.26.12
  - @wso2is/admin.claims.v1@2.25.12
  - @wso2is/admin.extensions.v1@2.34.12
  - @wso2is/admin.feature-gate.v1@1.4.12
  - @wso2is/admin.identity-providers.v1@2.26.12
  - @wso2is/admin.impersonation.v1@1.6.12
  - @wso2is/admin.login-flow.ai.v1@2.26.12
  - @wso2is/admin.oidc-scopes.v1@2.25.12
  - @wso2is/admin.organizations.v1@2.26.12
  - @wso2is/admin.roles.v2@2.26.12
  - @wso2is/admin.secrets.v1@2.25.12
  - @wso2is/admin.server-configurations.v1@2.28.12
  - @wso2is/admin.template-core.v1@1.4.12
  - @wso2is/admin.users.v1@2.27.12
  - @wso2is/admin.userstores.v1@2.25.12
  - @wso2is/admin.wsfed-configuration.v1@2.25.12

## 2.30.11

### Patch Changes

- Updated dependencies [[`07379763c3fb80e7c2264b6ebd61b341cf104ff8`](https://github.com/wso2/identity-apps/commit/07379763c3fb80e7c2264b6ebd61b341cf104ff8)]:
  - @wso2is/admin.extensions.v1@2.34.11
  - @wso2is/admin.userstores.v1@2.25.11
  - @wso2is/i18n@2.10.2
  - @wso2is/admin.roles.v2@2.26.11
  - @wso2is/admin.authentication-flow-builder.v1@2.24.11
  - @wso2is/admin.branding.v1@2.26.11
  - @wso2is/admin.claims.v1@2.25.11
  - @wso2is/admin.connections.v1@2.28.11
  - @wso2is/admin.console-settings.v1@2.25.11
  - @wso2is/admin.core.v1@2.34.11
  - @wso2is/admin.identity-providers.v1@2.26.11
  - @wso2is/admin.organizations.v1@2.26.11
  - @wso2is/admin.server-configurations.v1@2.28.11
  - @wso2is/admin.users.v1@2.27.11
  - @wso2is/admin.authorization.v1@2.25.2
  - @wso2is/admin.impersonation.v1@1.6.11
  - @wso2is/admin.login-flow.ai.v1@2.26.11
  - @wso2is/admin.oidc-scopes.v1@2.25.11
  - @wso2is/admin.secrets.v1@2.25.11
  - @wso2is/admin.wsfed-configuration.v1@2.25.11
  - @wso2is/admin.application-templates.v1@1.4.11
  - @wso2is/admin.api-resources.v2@2.25.11
  - @wso2is/admin.feature-gate.v1@1.4.11
  - @wso2is/admin.template-core.v1@1.4.11

## 2.30.10

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.34.10
  - @wso2is/admin.api-resources.v2@2.25.10
  - @wso2is/admin.application-templates.v1@1.4.10
  - @wso2is/admin.authentication-flow-builder.v1@2.24.10
  - @wso2is/admin.branding.v1@2.26.10
  - @wso2is/admin.claims.v1@2.25.10
  - @wso2is/admin.connections.v1@2.28.10
  - @wso2is/admin.console-settings.v1@2.25.10
  - @wso2is/admin.extensions.v1@2.34.10
  - @wso2is/admin.feature-gate.v1@1.4.10
  - @wso2is/admin.identity-providers.v1@2.26.10
  - @wso2is/admin.impersonation.v1@1.6.10
  - @wso2is/admin.login-flow.ai.v1@2.26.10
  - @wso2is/admin.oidc-scopes.v1@2.25.10
  - @wso2is/admin.organizations.v1@2.26.10
  - @wso2is/admin.roles.v2@2.26.10
  - @wso2is/admin.secrets.v1@2.25.10
  - @wso2is/admin.server-configurations.v1@2.28.10
  - @wso2is/admin.template-core.v1@1.4.10
  - @wso2is/admin.users.v1@2.27.10
  - @wso2is/admin.userstores.v1@2.25.10
  - @wso2is/admin.wsfed-configuration.v1@2.25.10

## 2.30.9

### Patch Changes

- Updated dependencies [[`13fc4b33bed8fe69e53268f82a7c95825a2956b1`](https://github.com/wso2/identity-apps/commit/13fc4b33bed8fe69e53268f82a7c95825a2956b1)]:
  - @wso2is/admin.core.v1@2.34.9
  - @wso2is/admin.api-resources.v2@2.25.9
  - @wso2is/admin.application-templates.v1@1.4.9
  - @wso2is/admin.authentication-flow-builder.v1@2.24.9
  - @wso2is/admin.branding.v1@2.26.9
  - @wso2is/admin.claims.v1@2.25.9
  - @wso2is/admin.connections.v1@2.28.9
  - @wso2is/admin.console-settings.v1@2.25.9
  - @wso2is/admin.extensions.v1@2.34.9
  - @wso2is/admin.feature-gate.v1@1.4.9
  - @wso2is/admin.identity-providers.v1@2.26.9
  - @wso2is/admin.impersonation.v1@1.6.9
  - @wso2is/admin.login-flow.ai.v1@2.26.9
  - @wso2is/admin.oidc-scopes.v1@2.25.9
  - @wso2is/admin.organizations.v1@2.26.9
  - @wso2is/admin.roles.v2@2.26.9
  - @wso2is/admin.secrets.v1@2.25.9
  - @wso2is/admin.server-configurations.v1@2.28.9
  - @wso2is/admin.template-core.v1@1.4.9
  - @wso2is/admin.users.v1@2.27.9
  - @wso2is/admin.userstores.v1@2.25.9
  - @wso2is/admin.wsfed-configuration.v1@2.25.9

## 2.30.8

### Patch Changes

- Updated dependencies [[`03244f11de49d43a6fc4f19ea646be442683d262`](https://github.com/wso2/identity-apps/commit/03244f11de49d43a6fc4f19ea646be442683d262)]:
  - @wso2is/admin.core.v1@2.34.8
  - @wso2is/admin.api-resources.v2@2.25.8
  - @wso2is/admin.application-templates.v1@1.4.8
  - @wso2is/admin.authentication-flow-builder.v1@2.24.8
  - @wso2is/admin.branding.v1@2.26.8
  - @wso2is/admin.claims.v1@2.25.8
  - @wso2is/admin.connections.v1@2.28.8
  - @wso2is/admin.console-settings.v1@2.25.8
  - @wso2is/admin.extensions.v1@2.34.8
  - @wso2is/admin.feature-gate.v1@1.4.8
  - @wso2is/admin.identity-providers.v1@2.26.8
  - @wso2is/admin.impersonation.v1@1.6.8
  - @wso2is/admin.login-flow.ai.v1@2.26.8
  - @wso2is/admin.oidc-scopes.v1@2.25.8
  - @wso2is/admin.organizations.v1@2.26.8
  - @wso2is/admin.roles.v2@2.26.8
  - @wso2is/admin.secrets.v1@2.25.8
  - @wso2is/admin.server-configurations.v1@2.28.8
  - @wso2is/admin.template-core.v1@1.4.8
  - @wso2is/admin.users.v1@2.27.8
  - @wso2is/admin.userstores.v1@2.25.8
  - @wso2is/admin.wsfed-configuration.v1@2.25.8

## 2.30.7

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.34.7
  - @wso2is/admin.api-resources.v2@2.25.7
  - @wso2is/admin.application-templates.v1@1.4.7
  - @wso2is/admin.authentication-flow-builder.v1@2.24.7
  - @wso2is/admin.branding.v1@2.26.7
  - @wso2is/admin.claims.v1@2.25.7
  - @wso2is/admin.connections.v1@2.28.7
  - @wso2is/admin.console-settings.v1@2.25.7
  - @wso2is/admin.extensions.v1@2.34.7
  - @wso2is/admin.feature-gate.v1@1.4.7
  - @wso2is/admin.identity-providers.v1@2.26.7
  - @wso2is/admin.impersonation.v1@1.6.7
  - @wso2is/admin.login-flow.ai.v1@2.26.7
  - @wso2is/admin.oidc-scopes.v1@2.25.7
  - @wso2is/admin.organizations.v1@2.26.7
  - @wso2is/admin.roles.v2@2.26.7
  - @wso2is/admin.secrets.v1@2.25.7
  - @wso2is/admin.server-configurations.v1@2.28.7
  - @wso2is/admin.template-core.v1@1.4.7
  - @wso2is/admin.users.v1@2.27.7
  - @wso2is/admin.userstores.v1@2.25.7
  - @wso2is/admin.wsfed-configuration.v1@2.25.7

## 2.30.6

### Patch Changes

- Updated dependencies [[`31c6df16967f67d183ee6105a2505cf79db71517`](https://github.com/wso2/identity-apps/commit/31c6df16967f67d183ee6105a2505cf79db71517), [`4af6a09361ab7f471fd16b6e3b2d7c25085817a4`](https://github.com/wso2/identity-apps/commit/4af6a09361ab7f471fd16b6e3b2d7c25085817a4)]:
  - @wso2is/admin.console-settings.v1@2.25.6
  - @wso2is/admin.roles.v2@2.26.6
  - @wso2is/admin.connections.v1@2.28.6
  - @wso2is/admin.core.v1@2.34.6
  - @wso2is/admin.extensions.v1@2.34.6
  - @wso2is/admin.identity-providers.v1@2.26.6
  - @wso2is/admin.organizations.v1@2.26.6
  - @wso2is/admin.users.v1@2.27.6
  - @wso2is/admin.application-templates.v1@1.4.6
  - @wso2is/admin.authentication-flow-builder.v1@2.24.6
  - @wso2is/admin.login-flow.ai.v1@2.26.6
  - @wso2is/admin.oidc-scopes.v1@2.25.6
  - @wso2is/admin.api-resources.v2@2.25.6
  - @wso2is/admin.branding.v1@2.26.6
  - @wso2is/admin.claims.v1@2.25.6
  - @wso2is/admin.feature-gate.v1@1.4.6
  - @wso2is/admin.impersonation.v1@1.6.6
  - @wso2is/admin.secrets.v1@2.25.6
  - @wso2is/admin.server-configurations.v1@2.28.6
  - @wso2is/admin.template-core.v1@1.4.6
  - @wso2is/admin.userstores.v1@2.25.6
  - @wso2is/admin.wsfed-configuration.v1@2.25.6

## 2.30.5

### Patch Changes

- Updated dependencies [[`9ab3d23b78e8a55588ed2b109b0bcc027a327155`](https://github.com/wso2/identity-apps/commit/9ab3d23b78e8a55588ed2b109b0bcc027a327155), [`75e78b2b96934dcc3b6bc63c84e9b5e56b04bd54`](https://github.com/wso2/identity-apps/commit/75e78b2b96934dcc3b6bc63c84e9b5e56b04bd54), [`6f29ab268c37a8626fd5f8fe31902cf1762c936f`](https://github.com/wso2/identity-apps/commit/6f29ab268c37a8626fd5f8fe31902cf1762c936f)]:
  - @wso2is/admin.branding.v1@2.26.5
  - @wso2is/admin.console-settings.v1@2.25.5
  - @wso2is/admin.roles.v2@2.26.5
  - @wso2is/admin.core.v1@2.34.5
  - @wso2is/admin.connections.v1@2.28.5
  - @wso2is/admin.extensions.v1@2.34.5
  - @wso2is/admin.identity-providers.v1@2.26.5
  - @wso2is/admin.organizations.v1@2.26.5
  - @wso2is/admin.users.v1@2.27.5
  - @wso2is/admin.application-templates.v1@1.4.5
  - @wso2is/admin.authentication-flow-builder.v1@2.24.5
  - @wso2is/admin.login-flow.ai.v1@2.26.5
  - @wso2is/admin.oidc-scopes.v1@2.25.5
  - @wso2is/admin.api-resources.v2@2.25.5
  - @wso2is/admin.claims.v1@2.25.5
  - @wso2is/admin.feature-gate.v1@1.4.5
  - @wso2is/admin.impersonation.v1@1.6.5
  - @wso2is/admin.secrets.v1@2.25.5
  - @wso2is/admin.server-configurations.v1@2.28.5
  - @wso2is/admin.template-core.v1@1.4.5
  - @wso2is/admin.userstores.v1@2.25.5
  - @wso2is/admin.wsfed-configuration.v1@2.25.5

## 2.30.4

### Patch Changes

- Updated dependencies [[`c37c2bbd59d3d517613c9a4fa9480a0afe862f46`](https://github.com/wso2/identity-apps/commit/c37c2bbd59d3d517613c9a4fa9480a0afe862f46)]:
  - @wso2is/admin.console-settings.v1@2.25.4
  - @wso2is/admin.connections.v1@2.28.4
  - @wso2is/admin.core.v1@2.34.4
  - @wso2is/admin.application-templates.v1@1.4.4
  - @wso2is/admin.authentication-flow-builder.v1@2.24.4
  - @wso2is/admin.extensions.v1@2.34.4
  - @wso2is/admin.identity-providers.v1@2.26.4
  - @wso2is/admin.login-flow.ai.v1@2.26.4
  - @wso2is/admin.oidc-scopes.v1@2.25.4
  - @wso2is/admin.organizations.v1@2.26.4
  - @wso2is/admin.roles.v2@2.26.4
  - @wso2is/admin.api-resources.v2@2.25.4
  - @wso2is/admin.branding.v1@2.26.4
  - @wso2is/admin.claims.v1@2.25.4
  - @wso2is/admin.feature-gate.v1@1.4.4
  - @wso2is/admin.impersonation.v1@1.6.4
  - @wso2is/admin.secrets.v1@2.25.4
  - @wso2is/admin.server-configurations.v1@2.28.4
  - @wso2is/admin.template-core.v1@1.4.4
  - @wso2is/admin.users.v1@2.27.4
  - @wso2is/admin.userstores.v1@2.25.4
  - @wso2is/admin.wsfed-configuration.v1@2.25.4

## 2.30.3

### Patch Changes

- Updated dependencies [[`890bc99c059bb05a70ab1fc27b069fea56600a62`](https://github.com/wso2/identity-apps/commit/890bc99c059bb05a70ab1fc27b069fea56600a62)]:
  - @wso2is/i18n@2.10.1
  - @wso2is/admin.authorization.v1@2.25.1
  - @wso2is/admin.branding.v1@2.26.3
  - @wso2is/admin.claims.v1@2.25.3
  - @wso2is/admin.connections.v1@2.28.3
  - @wso2is/admin.console-settings.v1@2.25.3
  - @wso2is/admin.core.v1@2.34.3
  - @wso2is/admin.extensions.v1@2.34.3
  - @wso2is/admin.identity-providers.v1@2.26.3
  - @wso2is/admin.impersonation.v1@1.6.3
  - @wso2is/admin.login-flow.ai.v1@2.26.3
  - @wso2is/admin.oidc-scopes.v1@2.25.3
  - @wso2is/admin.organizations.v1@2.26.3
  - @wso2is/admin.roles.v2@2.26.3
  - @wso2is/admin.secrets.v1@2.25.3
  - @wso2is/admin.server-configurations.v1@2.28.3
  - @wso2is/admin.users.v1@2.27.3
  - @wso2is/admin.userstores.v1@2.25.3
  - @wso2is/admin.wsfed-configuration.v1@2.25.3
  - @wso2is/admin.application-templates.v1@1.4.3
  - @wso2is/admin.authentication-flow-builder.v1@2.24.3
  - @wso2is/admin.api-resources.v2@2.25.3
  - @wso2is/admin.feature-gate.v1@1.4.3
  - @wso2is/admin.template-core.v1@1.4.3

## 2.30.2

### Patch Changes

- [#7033](https://github.com/wso2/identity-apps/pull/7033) [`f635157acbcfb453e467318400d7fdccb0a62e24`](https://github.com/wso2/identity-apps/commit/f635157acbcfb453e467318400d7fdccb0a62e24) Thanks [@JeethJJ](https://github.com/JeethJJ)! - Change default value for excludeSystemPortals

- Updated dependencies []:
  - @wso2is/admin.application-templates.v1@1.4.2
  - @wso2is/admin.authentication-flow-builder.v1@2.24.2
  - @wso2is/admin.connections.v1@2.28.2
  - @wso2is/admin.console-settings.v1@2.25.2
  - @wso2is/admin.core.v1@2.34.2
  - @wso2is/admin.extensions.v1@2.34.2
  - @wso2is/admin.identity-providers.v1@2.26.2
  - @wso2is/admin.login-flow.ai.v1@2.26.2
  - @wso2is/admin.oidc-scopes.v1@2.25.2
  - @wso2is/admin.organizations.v1@2.26.2
  - @wso2is/admin.roles.v2@2.26.2
  - @wso2is/admin.api-resources.v2@2.25.2
  - @wso2is/admin.branding.v1@2.26.2
  - @wso2is/admin.claims.v1@2.25.2
  - @wso2is/admin.feature-gate.v1@1.4.2
  - @wso2is/admin.impersonation.v1@1.6.2
  - @wso2is/admin.secrets.v1@2.25.2
  - @wso2is/admin.server-configurations.v1@2.28.2
  - @wso2is/admin.template-core.v1@1.4.2
  - @wso2is/admin.users.v1@2.27.2
  - @wso2is/admin.userstores.v1@2.25.2
  - @wso2is/admin.wsfed-configuration.v1@2.25.2

## 2.30.1

### Patch Changes

- Updated dependencies [[`60ebbf89887588e81579d4d5ee786dfb4ec6ea0e`](https://github.com/wso2/identity-apps/commit/60ebbf89887588e81579d4d5ee786dfb4ec6ea0e)]:
  - @wso2is/admin.core.v1@2.34.1
  - @wso2is/admin.extensions.v1@2.34.1
  - @wso2is/admin.api-resources.v2@2.25.1
  - @wso2is/admin.application-templates.v1@1.4.1
  - @wso2is/admin.authentication-flow-builder.v1@2.24.1
  - @wso2is/admin.branding.v1@2.26.1
  - @wso2is/admin.claims.v1@2.25.1
  - @wso2is/admin.connections.v1@2.28.1
  - @wso2is/admin.console-settings.v1@2.25.1
  - @wso2is/admin.feature-gate.v1@1.4.1
  - @wso2is/admin.identity-providers.v1@2.26.1
  - @wso2is/admin.impersonation.v1@1.6.1
  - @wso2is/admin.login-flow.ai.v1@2.26.1
  - @wso2is/admin.oidc-scopes.v1@2.25.1
  - @wso2is/admin.organizations.v1@2.26.1
  - @wso2is/admin.roles.v2@2.26.1
  - @wso2is/admin.secrets.v1@2.25.1
  - @wso2is/admin.server-configurations.v1@2.28.1
  - @wso2is/admin.template-core.v1@1.4.1
  - @wso2is/admin.users.v1@2.27.1
  - @wso2is/admin.userstores.v1@2.25.1
  - @wso2is/admin.wsfed-configuration.v1@2.25.1

## 2.30.0

### Minor Changes

- [#7022](https://github.com/wso2/identity-apps/pull/7022) [`8ee127818ea4c8aac46296a1c93b45806ee887c2`](https://github.com/wso2/identity-apps/commit/8ee127818ea4c8aac46296a1c93b45806ee887c2) Thanks [@brionmario](https://github.com/brionmario)! - - Update `@oxygen-ui` version to `v1.15.2`.
  - Remove unwanted padding in the Oxygen UI text field in the theme config.
  - Fix typo in tenants feature.

### Patch Changes

- Updated dependencies [[`8ee127818ea4c8aac46296a1c93b45806ee887c2`](https://github.com/wso2/identity-apps/commit/8ee127818ea4c8aac46296a1c93b45806ee887c2)]:
  - @wso2is/admin.authentication-flow-builder.v1@2.24.0
  - @wso2is/admin.application-templates.v1@1.4.0
  - @wso2is/admin.server-configurations.v1@2.28.0
  - @wso2is/admin.wsfed-configuration.v1@2.25.0
  - @wso2is/admin.identity-providers.v1@2.26.0
  - @wso2is/admin.console-settings.v1@2.25.0
  - @wso2is/admin.api-resources.v2@2.25.0
  - @wso2is/admin.authorization.v1@2.25.0
  - @wso2is/admin.impersonation.v1@1.6.0
  - @wso2is/admin.login-flow.ai.v1@2.26.0
  - @wso2is/admin.organizations.v1@2.26.0
  - @wso2is/admin.template-core.v1@1.4.0
  - @wso2is/admin.feature-gate.v1@1.4.0
  - @wso2is/admin.connections.v1@2.28.0
  - @wso2is/admin.oidc-scopes.v1@2.25.0
  - @wso2is/admin.extensions.v1@2.34.0
  - @wso2is/admin.userstores.v1@2.25.0
  - @wso2is/admin.branding.v1@2.26.0
  - @wso2is/admin.secrets.v1@2.25.0
  - @wso2is/admin.claims.v1@2.25.0
  - @wso2is/react-components@2.8.0
  - @wso2is/admin.roles.v2@2.26.0
  - @wso2is/admin.users.v1@2.27.0
  - @wso2is/admin.core.v1@2.34.0
  - @wso2is/access-control@3.3.0
  - @wso2is/validation@2.4.0
  - @wso2is/forms@2.3.0
  - @wso2is/core@2.4.0
  - @wso2is/form@2.5.0
  - @wso2is/i18n@2.10.0

## 2.29.2

### Patch Changes

- Updated dependencies [[`448960012a72a50ddf446e5e5b9061be67fb4881`](https://github.com/wso2/identity-apps/commit/448960012a72a50ddf446e5e5b9061be67fb4881), [`d65f0c52ae247af4bb49f602d8f5053648f2edbd`](https://github.com/wso2/identity-apps/commit/d65f0c52ae247af4bb49f602d8f5053648f2edbd)]:
  - @wso2is/admin.api-resources.v2@2.24.2
  - @wso2is/form@2.4.1
  - @wso2is/admin.core.v1@2.33.2
  - @wso2is/admin.extensions.v1@2.33.2
  - @wso2is/admin.roles.v2@2.25.2
  - @wso2is/admin.authorization.v1@2.24.2
  - @wso2is/admin.branding.v1@2.25.2
  - @wso2is/admin.claims.v1@2.24.2
  - @wso2is/admin.connections.v1@2.27.2
  - @wso2is/admin.console-settings.v1@2.24.2
  - @wso2is/admin.identity-providers.v1@2.25.2
  - @wso2is/admin.impersonation.v1@1.5.2
  - @wso2is/admin.login-flow.ai.v1@2.25.2
  - @wso2is/admin.oidc-scopes.v1@2.24.2
  - @wso2is/admin.organizations.v1@2.25.2
  - @wso2is/admin.secrets.v1@2.24.2
  - @wso2is/admin.server-configurations.v1@2.27.2
  - @wso2is/admin.users.v1@2.26.2
  - @wso2is/admin.userstores.v1@2.24.2
  - @wso2is/admin.wsfed-configuration.v1@2.24.2
  - @wso2is/admin.application-templates.v1@1.3.2
  - @wso2is/admin.authentication-flow-builder.v1@2.23.2
  - @wso2is/admin.feature-gate.v1@1.3.2
  - @wso2is/admin.template-core.v1@1.3.2

## 2.29.1

### Patch Changes

- Updated dependencies [[`35dce8701aa17f55ee3c4fd242da972d1a25f9ab`](https://github.com/wso2/identity-apps/commit/35dce8701aa17f55ee3c4fd242da972d1a25f9ab)]:
  - @wso2is/admin.console-settings.v1@2.24.1
  - @wso2is/admin.roles.v2@2.25.1
  - @wso2is/i18n@2.9.1
  - @wso2is/admin.connections.v1@2.27.1
  - @wso2is/admin.core.v1@2.33.1
  - @wso2is/admin.extensions.v1@2.33.1
  - @wso2is/admin.identity-providers.v1@2.25.1
  - @wso2is/admin.organizations.v1@2.25.1
  - @wso2is/admin.users.v1@2.26.1
  - @wso2is/admin.authorization.v1@2.24.1
  - @wso2is/admin.branding.v1@2.25.1
  - @wso2is/admin.claims.v1@2.24.1
  - @wso2is/admin.impersonation.v1@1.5.1
  - @wso2is/admin.login-flow.ai.v1@2.25.1
  - @wso2is/admin.oidc-scopes.v1@2.24.1
  - @wso2is/admin.secrets.v1@2.24.1
  - @wso2is/admin.server-configurations.v1@2.27.1
  - @wso2is/admin.userstores.v1@2.24.1
  - @wso2is/admin.wsfed-configuration.v1@2.24.1
  - @wso2is/admin.application-templates.v1@1.3.1
  - @wso2is/admin.authentication-flow-builder.v1@2.23.1
  - @wso2is/admin.api-resources.v2@2.24.1
  - @wso2is/admin.feature-gate.v1@1.3.1
  - @wso2is/admin.template-core.v1@1.3.1

## 2.29.0

### Minor Changes

- [#6962](https://github.com/wso2/identity-apps/pull/6962) [`d54b53ec37367ea29b822c29985c95fb75418f52`](https://github.com/wso2/identity-apps/commit/d54b53ec37367ea29b822c29985c95fb75418f52) Thanks [@brionmario](https://github.com/brionmario)! - Introduce Multi-Tenancy feature

### Patch Changes

- [#7019](https://github.com/wso2/identity-apps/pull/7019) [`9983d3bfdc700b345f9cf70047e497ba7f198e2c`](https://github.com/wso2/identity-apps/commit/9983d3bfdc700b345f9cf70047e497ba7f198e2c) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Increase access url field max length

- Updated dependencies [[`d54b53ec37367ea29b822c29985c95fb75418f52`](https://github.com/wso2/identity-apps/commit/d54b53ec37367ea29b822c29985c95fb75418f52), [`e264222a39f0f7fca07549db634a8ed20348ec53`](https://github.com/wso2/identity-apps/commit/e264222a39f0f7fca07549db634a8ed20348ec53)]:
  - @wso2is/admin.authentication-flow-builder.v1@2.23.0
  - @wso2is/admin.application-templates.v1@1.3.0
  - @wso2is/admin.server-configurations.v1@2.27.0
  - @wso2is/admin.wsfed-configuration.v1@2.24.0
  - @wso2is/admin.identity-providers.v1@2.25.0
  - @wso2is/admin.console-settings.v1@2.24.0
  - @wso2is/admin.api-resources.v2@2.24.0
  - @wso2is/admin.authorization.v1@2.24.0
  - @wso2is/admin.impersonation.v1@1.5.0
  - @wso2is/admin.login-flow.ai.v1@2.25.0
  - @wso2is/admin.organizations.v1@2.25.0
  - @wso2is/admin.template-core.v1@1.3.0
  - @wso2is/admin.feature-gate.v1@1.3.0
  - @wso2is/admin.connections.v1@2.27.0
  - @wso2is/admin.oidc-scopes.v1@2.24.0
  - @wso2is/admin.extensions.v1@2.33.0
  - @wso2is/admin.userstores.v1@2.24.0
  - @wso2is/admin.branding.v1@2.25.0
  - @wso2is/admin.secrets.v1@2.24.0
  - @wso2is/admin.claims.v1@2.24.0
  - @wso2is/react-components@2.7.0
  - @wso2is/admin.roles.v2@2.25.0
  - @wso2is/admin.users.v1@2.26.0
  - @wso2is/admin.core.v1@2.33.0
  - @wso2is/access-control@3.2.0
  - @wso2is/validation@2.3.0
  - @wso2is/forms@2.2.0
  - @wso2is/core@2.3.0
  - @wso2is/form@2.4.0
  - @wso2is/i18n@2.9.0

## 2.28.2

### Patch Changes

- Updated dependencies [[`ef0a8003626d2f4dcc78997425540f4120346cc9`](https://github.com/wso2/identity-apps/commit/ef0a8003626d2f4dcc78997425540f4120346cc9)]:
  - @wso2is/admin.server-configurations.v1@2.26.2
  - @wso2is/admin.authentication-flow-builder.v1@2.22.2
  - @wso2is/admin.branding.v1@2.24.2
  - @wso2is/admin.claims.v1@2.23.2
  - @wso2is/admin.console-settings.v1@2.23.2
  - @wso2is/admin.core.v1@2.32.3
  - @wso2is/admin.extensions.v1@2.32.2
  - @wso2is/admin.identity-providers.v1@2.24.2
  - @wso2is/admin.impersonation.v1@1.4.2
  - @wso2is/admin.roles.v2@2.24.2
  - @wso2is/admin.users.v1@2.25.2
  - @wso2is/admin.application-templates.v1@1.2.2
  - @wso2is/admin.connections.v1@2.26.2
  - @wso2is/admin.login-flow.ai.v1@2.24.2
  - @wso2is/admin.oidc-scopes.v1@2.23.2
  - @wso2is/admin.organizations.v1@2.24.2
  - @wso2is/admin.api-resources.v2@2.23.2
  - @wso2is/admin.feature-gate.v1@1.2.3
  - @wso2is/admin.secrets.v1@2.23.2
  - @wso2is/admin.template-core.v1@1.2.2
  - @wso2is/admin.userstores.v1@2.23.2
  - @wso2is/admin.wsfed-configuration.v1@2.23.2

## 2.28.1

### Patch Changes

- [#7017](https://github.com/wso2/identity-apps/pull/7017) [`9b8155b72a3eb77f9d1380bc0b3aad362af78843`](https://github.com/wso2/identity-apps/commit/9b8155b72a3eb77f9d1380bc0b3aad362af78843) Thanks [@JeethJJ](https://github.com/JeethJJ)! - Add excludeSystemPortals param to applications get request.

- Updated dependencies []:
  - @wso2is/admin.application-templates.v1@1.2.1
  - @wso2is/admin.authentication-flow-builder.v1@2.22.1
  - @wso2is/admin.connections.v1@2.26.1
  - @wso2is/admin.console-settings.v1@2.23.1
  - @wso2is/admin.core.v1@2.32.2
  - @wso2is/admin.extensions.v1@2.32.1
  - @wso2is/admin.identity-providers.v1@2.24.1
  - @wso2is/admin.login-flow.ai.v1@2.24.1
  - @wso2is/admin.oidc-scopes.v1@2.23.1
  - @wso2is/admin.organizations.v1@2.24.1
  - @wso2is/admin.roles.v2@2.24.1
  - @wso2is/admin.api-resources.v2@2.23.1
  - @wso2is/admin.branding.v1@2.24.1
  - @wso2is/admin.claims.v1@2.23.1
  - @wso2is/admin.feature-gate.v1@1.2.2
  - @wso2is/admin.impersonation.v1@1.4.1
  - @wso2is/admin.secrets.v1@2.23.1
  - @wso2is/admin.server-configurations.v1@2.26.1
  - @wso2is/admin.template-core.v1@1.2.1
  - @wso2is/admin.users.v1@2.25.1
  - @wso2is/admin.userstores.v1@2.23.1
  - @wso2is/admin.wsfed-configuration.v1@2.23.1

## 2.28.0

### Minor Changes

- [#7012](https://github.com/wso2/identity-apps/pull/7012) [`2bae555318c94d93b0e38304c2781e0b5cd8b5b1`](https://github.com/wso2/identity-apps/commit/2bae555318c94d93b0e38304c2781e0b5cd8b5b1) Thanks [@brionmario](https://github.com/brionmario)! - Bump `@oxygen-ui` to `v1.15.1`

### Patch Changes

- Updated dependencies [[`2bae555318c94d93b0e38304c2781e0b5cd8b5b1`](https://github.com/wso2/identity-apps/commit/2bae555318c94d93b0e38304c2781e0b5cd8b5b1)]:
  - @wso2is/admin.api-resources.v2@2.23.0
  - @wso2is/admin.application-templates.v1@1.2.0
  - @wso2is/admin.authentication-flow-builder.v1@2.22.0
  - @wso2is/admin.authorization.v1@2.23.0
  - @wso2is/admin.branding.v1@2.24.0
  - @wso2is/admin.claims.v1@2.23.0
  - @wso2is/admin.connections.v1@2.26.0
  - @wso2is/admin.console-settings.v1@2.23.0
  - @wso2is/admin.extensions.v1@2.32.0
  - @wso2is/admin.identity-providers.v1@2.24.0
  - @wso2is/admin.impersonation.v1@1.4.0
  - @wso2is/admin.login-flow.ai.v1@2.24.0
  - @wso2is/admin.oidc-scopes.v1@2.23.0
  - @wso2is/admin.organizations.v1@2.24.0
  - @wso2is/admin.roles.v2@2.24.0
  - @wso2is/admin.secrets.v1@2.23.0
  - @wso2is/admin.server-configurations.v1@2.26.0
  - @wso2is/admin.template-core.v1@1.2.0
  - @wso2is/admin.users.v1@2.25.0
  - @wso2is/admin.userstores.v1@2.23.0
  - @wso2is/admin.wsfed-configuration.v1@2.23.0
  - @wso2is/access-control@3.1.0
  - @wso2is/core@2.2.0
  - @wso2is/form@2.3.0
  - @wso2is/forms@2.1.0
  - @wso2is/i18n@2.8.0
  - @wso2is/react-components@2.6.0
  - @wso2is/validation@2.2.0
  - @wso2is/admin.core.v1@2.32.1
  - @wso2is/admin.feature-gate.v1@1.2.1

## 2.27.0

### Minor Changes

- [#6985](https://github.com/wso2/identity-apps/pull/6985) [`4fd710e435d292d59de289f4c71293a330a85267`](https://github.com/wso2/identity-apps/commit/4fd710e435d292d59de289f4c71293a330a85267) Thanks [@brionmario](https://github.com/brionmario)! - Bump `@oxygen-ui` version to `v15.x`

### Patch Changes

- [#7007](https://github.com/wso2/identity-apps/pull/7007) [`0bfc1223c714427976474a13fda3db0e5bd52daa`](https://github.com/wso2/identity-apps/commit/0bfc1223c714427976474a13fda3db0e5bd52daa) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Persist selected theme in conditional auth editor

- Updated dependencies [[`4fd710e435d292d59de289f4c71293a330a85267`](https://github.com/wso2/identity-apps/commit/4fd710e435d292d59de289f4c71293a330a85267), [`0bfc1223c714427976474a13fda3db0e5bd52daa`](https://github.com/wso2/identity-apps/commit/0bfc1223c714427976474a13fda3db0e5bd52daa)]:
  - @wso2is/admin.authentication-flow-builder.v1@2.21.0
  - @wso2is/admin.application-templates.v1@1.1.0
  - @wso2is/admin.server-configurations.v1@2.25.0
  - @wso2is/admin.wsfed-configuration.v1@2.22.0
  - @wso2is/admin.identity-providers.v1@2.23.0
  - @wso2is/admin.console-settings.v1@2.22.0
  - @wso2is/admin.api-resources.v2@2.22.0
  - @wso2is/admin.authorization.v1@2.22.0
  - @wso2is/admin.impersonation.v1@1.3.0
  - @wso2is/admin.login-flow.ai.v1@2.23.0
  - @wso2is/admin.organizations.v1@2.23.0
  - @wso2is/admin.template-core.v1@1.1.0
  - @wso2is/admin.feature-gate.v1@1.2.0
  - @wso2is/admin.connections.v1@2.25.0
  - @wso2is/admin.oidc-scopes.v1@2.22.0
  - @wso2is/admin.extensions.v1@2.31.0
  - @wso2is/admin.userstores.v1@2.22.0
  - @wso2is/admin.branding.v1@2.23.0
  - @wso2is/admin.secrets.v1@2.22.0
  - @wso2is/admin.claims.v1@2.22.0
  - @wso2is/react-components@2.5.0
  - @wso2is/admin.roles.v2@2.23.0
  - @wso2is/admin.users.v1@2.24.0
  - @wso2is/admin.core.v1@2.32.0
  - @wso2is/validation@2.1.0
  - @wso2is/form@2.2.0
  - @wso2is/i18n@2.7.0

## 2.26.32

### Patch Changes

- [#7006](https://github.com/wso2/identity-apps/pull/7006) [`f8efa54ea029a676aa6908369e6736a84ae97d5c`](https://github.com/wso2/identity-apps/commit/f8efa54ea029a676aa6908369e6736a84ae97d5c) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Add labels to settings icons in applications page

- Updated dependencies [[`e39d224904759b456c71a9ed7031afc4ba835732`](https://github.com/wso2/identity-apps/commit/e39d224904759b456c71a9ed7031afc4ba835732), [`50d00e621919e567d90ac8ce051715e06a2cf3db`](https://github.com/wso2/identity-apps/commit/50d00e621919e567d90ac8ce051715e06a2cf3db), [`f8efa54ea029a676aa6908369e6736a84ae97d5c`](https://github.com/wso2/identity-apps/commit/f8efa54ea029a676aa6908369e6736a84ae97d5c)]:
  - @wso2is/admin.users.v1@2.23.32
  - @wso2is/admin.branding.v1@2.22.32
  - @wso2is/i18n@2.6.2
  - @wso2is/admin.claims.v1@2.21.32
  - @wso2is/admin.console-settings.v1@2.21.32
  - @wso2is/admin.core.v1@2.31.13
  - @wso2is/admin.extensions.v1@2.30.32
  - @wso2is/admin.organizations.v1@2.22.32
  - @wso2is/admin.roles.v2@2.22.32
  - @wso2is/admin.server-configurations.v1@2.24.32
  - @wso2is/admin.application-templates.v1@1.0.84
  - @wso2is/admin.authentication-flow-builder.v1@2.20.196
  - @wso2is/admin.connections.v1@2.24.13
  - @wso2is/admin.identity-providers.v1@2.22.32
  - @wso2is/admin.login-flow.ai.v1@2.22.32
  - @wso2is/admin.oidc-scopes.v1@2.21.32
  - @wso2is/admin.authorization.v1@2.21.11
  - @wso2is/admin.impersonation.v1@1.2.32
  - @wso2is/admin.secrets.v1@2.21.32
  - @wso2is/admin.userstores.v1@2.21.32
  - @wso2is/admin.wsfed-configuration.v1@2.21.32
  - @wso2is/admin.api-resources.v2@2.21.32
  - @wso2is/admin.feature-gate.v1@1.1.32
  - @wso2is/admin.template-core.v1@1.0.84

## 2.26.31

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.console-settings.v1@2.21.31
  - @wso2is/admin.core.v1@2.31.12
  - @wso2is/admin.connections.v1@2.24.12
  - @wso2is/admin.api-resources.v2@2.21.31
  - @wso2is/admin.application-templates.v1@1.0.83
  - @wso2is/admin.authentication-flow-builder.v1@2.20.195
  - @wso2is/admin.branding.v1@2.22.31
  - @wso2is/admin.claims.v1@2.21.31
  - @wso2is/admin.extensions.v1@2.30.31
  - @wso2is/admin.feature-gate.v1@1.1.31
  - @wso2is/admin.identity-providers.v1@2.22.31
  - @wso2is/admin.impersonation.v1@1.2.31
  - @wso2is/admin.login-flow.ai.v1@2.22.31
  - @wso2is/admin.oidc-scopes.v1@2.21.31
  - @wso2is/admin.organizations.v1@2.22.31
  - @wso2is/admin.roles.v2@2.22.31
  - @wso2is/admin.secrets.v1@2.21.31
  - @wso2is/admin.server-configurations.v1@2.24.31
  - @wso2is/admin.template-core.v1@1.0.83
  - @wso2is/admin.users.v1@2.23.31
  - @wso2is/admin.userstores.v1@2.21.31
  - @wso2is/admin.wsfed-configuration.v1@2.21.31

## 2.26.30

### Patch Changes

- Updated dependencies [[`6ad72e63aa77557782f6c6d25fde402792e026cd`](https://github.com/wso2/identity-apps/commit/6ad72e63aa77557782f6c6d25fde402792e026cd)]:
  - @wso2is/admin.roles.v2@2.22.30
  - @wso2is/admin.connections.v1@2.24.11
  - @wso2is/admin.console-settings.v1@2.21.30
  - @wso2is/admin.core.v1@2.31.11
  - @wso2is/admin.extensions.v1@2.30.30
  - @wso2is/admin.identity-providers.v1@2.22.30
  - @wso2is/admin.organizations.v1@2.22.30
  - @wso2is/admin.users.v1@2.23.30
  - @wso2is/admin.application-templates.v1@1.0.82
  - @wso2is/admin.authentication-flow-builder.v1@2.20.194
  - @wso2is/admin.login-flow.ai.v1@2.22.30
  - @wso2is/admin.oidc-scopes.v1@2.21.30
  - @wso2is/admin.api-resources.v2@2.21.30
  - @wso2is/admin.branding.v1@2.22.30
  - @wso2is/admin.claims.v1@2.21.30
  - @wso2is/admin.feature-gate.v1@1.1.30
  - @wso2is/admin.impersonation.v1@1.2.30
  - @wso2is/admin.secrets.v1@2.21.30
  - @wso2is/admin.server-configurations.v1@2.24.30
  - @wso2is/admin.template-core.v1@1.0.82
  - @wso2is/admin.userstores.v1@2.21.30
  - @wso2is/admin.wsfed-configuration.v1@2.21.30

## 2.26.29

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.login-flow.ai.v1@2.22.29
  - @wso2is/admin.branding.v1@2.22.29
  - @wso2is/admin.authentication-flow-builder.v1@2.20.193
  - @wso2is/admin.console-settings.v1@2.21.29
  - @wso2is/admin.core.v1@2.31.10
  - @wso2is/admin.application-templates.v1@1.0.81
  - @wso2is/admin.connections.v1@2.24.10
  - @wso2is/admin.extensions.v1@2.30.29
  - @wso2is/admin.identity-providers.v1@2.22.29
  - @wso2is/admin.oidc-scopes.v1@2.21.29
  - @wso2is/admin.organizations.v1@2.22.29
  - @wso2is/admin.roles.v2@2.22.29
  - @wso2is/admin.api-resources.v2@2.21.29
  - @wso2is/admin.claims.v1@2.21.29
  - @wso2is/admin.feature-gate.v1@1.1.29
  - @wso2is/admin.impersonation.v1@1.2.29
  - @wso2is/admin.secrets.v1@2.21.29
  - @wso2is/admin.server-configurations.v1@2.24.29
  - @wso2is/admin.template-core.v1@1.0.81
  - @wso2is/admin.users.v1@2.23.29
  - @wso2is/admin.userstores.v1@2.21.29
  - @wso2is/admin.wsfed-configuration.v1@2.21.29

## 2.26.28

### Patch Changes

- [#6982](https://github.com/wso2/identity-apps/pull/6982) [`f1e54d9187ebecf488222f32aabc60c1c067ad52`](https://github.com/wso2/identity-apps/commit/f1e54d9187ebecf488222f32aabc60c1c067ad52) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Fix issue with adding callback URLs for traditional web apps

- Updated dependencies [[`f1e54d9187ebecf488222f32aabc60c1c067ad52`](https://github.com/wso2/identity-apps/commit/f1e54d9187ebecf488222f32aabc60c1c067ad52)]:
  - @wso2is/validation@2.0.10
  - @wso2is/admin.application-templates.v1@1.0.80
  - @wso2is/admin.authentication-flow-builder.v1@2.20.192
  - @wso2is/admin.connections.v1@2.24.9
  - @wso2is/admin.console-settings.v1@2.21.28
  - @wso2is/admin.core.v1@2.31.9
  - @wso2is/admin.extensions.v1@2.30.28
  - @wso2is/admin.identity-providers.v1@2.22.28
  - @wso2is/admin.login-flow.ai.v1@2.22.28
  - @wso2is/admin.oidc-scopes.v1@2.21.28
  - @wso2is/admin.organizations.v1@2.22.28
  - @wso2is/admin.roles.v2@2.22.28
  - @wso2is/admin.authorization.v1@2.21.10
  - @wso2is/admin.branding.v1@2.22.28
  - @wso2is/admin.claims.v1@2.21.28
  - @wso2is/admin.impersonation.v1@1.2.28
  - @wso2is/admin.secrets.v1@2.21.28
  - @wso2is/admin.server-configurations.v1@2.24.28
  - @wso2is/admin.users.v1@2.23.28
  - @wso2is/admin.userstores.v1@2.21.28
  - @wso2is/admin.wsfed-configuration.v1@2.21.28
  - @wso2is/form@2.1.19
  - @wso2is/admin.api-resources.v2@2.21.28
  - @wso2is/admin.feature-gate.v1@1.1.28
  - @wso2is/admin.template-core.v1@1.0.80

## 2.26.27

### Patch Changes

- [#6986](https://github.com/wso2/identity-apps/pull/6986) [`3c65c532e454e53dd4fe6f8136837fee2fd688d2`](https://github.com/wso2/identity-apps/commit/3c65c532e454e53dd4fe6f8136837fee2fd688d2) Thanks [@mpmadhavig](https://github.com/mpmadhavig)! - Fix NPE in connection->connected app->view app path.

- Updated dependencies [[`92d184102c4d1875a62d74e0125f49be898826d2`](https://github.com/wso2/identity-apps/commit/92d184102c4d1875a62d74e0125f49be898826d2)]:
  - @wso2is/admin.console-settings.v1@2.21.27
  - @wso2is/admin.application-templates.v1@1.0.79
  - @wso2is/admin.authentication-flow-builder.v1@2.20.191
  - @wso2is/admin.connections.v1@2.24.8
  - @wso2is/admin.core.v1@2.31.8
  - @wso2is/admin.extensions.v1@2.30.27
  - @wso2is/admin.identity-providers.v1@2.22.27
  - @wso2is/admin.login-flow.ai.v1@2.22.27
  - @wso2is/admin.oidc-scopes.v1@2.21.27
  - @wso2is/admin.organizations.v1@2.22.27
  - @wso2is/admin.roles.v2@2.22.27
  - @wso2is/admin.api-resources.v2@2.21.27
  - @wso2is/admin.branding.v1@2.22.27
  - @wso2is/admin.claims.v1@2.21.27
  - @wso2is/admin.feature-gate.v1@1.1.27
  - @wso2is/admin.impersonation.v1@1.2.27
  - @wso2is/admin.secrets.v1@2.21.27
  - @wso2is/admin.server-configurations.v1@2.24.27
  - @wso2is/admin.template-core.v1@1.0.79
  - @wso2is/admin.users.v1@2.23.27
  - @wso2is/admin.userstores.v1@2.21.27
  - @wso2is/admin.wsfed-configuration.v1@2.21.27

## 2.26.26

### Patch Changes

- Updated dependencies [[`34f651862a1c214de76032b9fb49b3823ab036bb`](https://github.com/wso2/identity-apps/commit/34f651862a1c214de76032b9fb49b3823ab036bb)]:
  - @wso2is/admin.branding.v1@2.22.26
  - @wso2is/admin.core.v1@2.31.7
  - @wso2is/admin.application-templates.v1@1.0.78
  - @wso2is/admin.authentication-flow-builder.v1@2.20.190
  - @wso2is/admin.connections.v1@2.24.7
  - @wso2is/admin.console-settings.v1@2.21.26
  - @wso2is/admin.extensions.v1@2.30.26
  - @wso2is/admin.identity-providers.v1@2.22.26
  - @wso2is/admin.login-flow.ai.v1@2.22.26
  - @wso2is/admin.oidc-scopes.v1@2.21.26
  - @wso2is/admin.organizations.v1@2.22.26
  - @wso2is/admin.roles.v2@2.22.26
  - @wso2is/admin.api-resources.v2@2.21.26
  - @wso2is/admin.claims.v1@2.21.26
  - @wso2is/admin.feature-gate.v1@1.1.26
  - @wso2is/admin.impersonation.v1@1.2.26
  - @wso2is/admin.secrets.v1@2.21.26
  - @wso2is/admin.server-configurations.v1@2.24.26
  - @wso2is/admin.template-core.v1@1.0.78
  - @wso2is/admin.users.v1@2.23.26
  - @wso2is/admin.userstores.v1@2.21.26
  - @wso2is/admin.wsfed-configuration.v1@2.21.26

## 2.26.25

### Patch Changes

- Updated dependencies [[`73b3507faaa0af812c3236ac5b4d2f7ad21b3832`](https://github.com/wso2/identity-apps/commit/73b3507faaa0af812c3236ac5b4d2f7ad21b3832)]:
  - @wso2is/admin.console-settings.v1@2.21.25
  - @wso2is/admin.roles.v2@2.22.25
  - @wso2is/admin.connections.v1@2.24.6
  - @wso2is/admin.core.v1@2.31.6
  - @wso2is/admin.extensions.v1@2.30.25
  - @wso2is/admin.identity-providers.v1@2.22.25
  - @wso2is/admin.organizations.v1@2.22.25
  - @wso2is/admin.users.v1@2.23.25
  - @wso2is/admin.application-templates.v1@1.0.77
  - @wso2is/admin.authentication-flow-builder.v1@2.20.189
  - @wso2is/admin.login-flow.ai.v1@2.22.25
  - @wso2is/admin.oidc-scopes.v1@2.21.25
  - @wso2is/admin.api-resources.v2@2.21.25
  - @wso2is/admin.branding.v1@2.22.25
  - @wso2is/admin.claims.v1@2.21.25
  - @wso2is/admin.feature-gate.v1@1.1.25
  - @wso2is/admin.impersonation.v1@1.2.25
  - @wso2is/admin.secrets.v1@2.21.25
  - @wso2is/admin.server-configurations.v1@2.24.25
  - @wso2is/admin.template-core.v1@1.0.77
  - @wso2is/admin.userstores.v1@2.21.25
  - @wso2is/admin.wsfed-configuration.v1@2.21.25

## 2.26.24

### Patch Changes

- Updated dependencies [[`bbe9190f74ec6d772e68dfc0103ecc538be3bce0`](https://github.com/wso2/identity-apps/commit/bbe9190f74ec6d772e68dfc0103ecc538be3bce0)]:
  - @wso2is/admin.branding.v1@2.22.24
  - @wso2is/admin.core.v1@2.31.5
  - @wso2is/admin.application-templates.v1@1.0.76
  - @wso2is/admin.authentication-flow-builder.v1@2.20.188
  - @wso2is/admin.connections.v1@2.24.5
  - @wso2is/admin.console-settings.v1@2.21.24
  - @wso2is/admin.extensions.v1@2.30.24
  - @wso2is/admin.identity-providers.v1@2.22.24
  - @wso2is/admin.login-flow.ai.v1@2.22.24
  - @wso2is/admin.oidc-scopes.v1@2.21.24
  - @wso2is/admin.organizations.v1@2.22.24
  - @wso2is/admin.roles.v2@2.22.24
  - @wso2is/admin.api-resources.v2@2.21.24
  - @wso2is/admin.claims.v1@2.21.24
  - @wso2is/admin.feature-gate.v1@1.1.24
  - @wso2is/admin.impersonation.v1@1.2.24
  - @wso2is/admin.secrets.v1@2.21.24
  - @wso2is/admin.server-configurations.v1@2.24.24
  - @wso2is/admin.template-core.v1@1.0.76
  - @wso2is/admin.users.v1@2.23.24
  - @wso2is/admin.userstores.v1@2.21.24
  - @wso2is/admin.wsfed-configuration.v1@2.21.24

## 2.26.23

### Patch Changes

- Updated dependencies [[`8f7beb2879212cca75f53f6df3ca2f02bba53d77`](https://github.com/wso2/identity-apps/commit/8f7beb2879212cca75f53f6df3ca2f02bba53d77)]:
  - @wso2is/admin.branding.v1@2.22.23
  - @wso2is/admin.core.v1@2.31.4
  - @wso2is/admin.application-templates.v1@1.0.75
  - @wso2is/admin.authentication-flow-builder.v1@2.20.187
  - @wso2is/admin.connections.v1@2.24.4
  - @wso2is/admin.console-settings.v1@2.21.23
  - @wso2is/admin.extensions.v1@2.30.23
  - @wso2is/admin.identity-providers.v1@2.22.23
  - @wso2is/admin.login-flow.ai.v1@2.22.23
  - @wso2is/admin.oidc-scopes.v1@2.21.23
  - @wso2is/admin.organizations.v1@2.22.23
  - @wso2is/admin.roles.v2@2.22.23
  - @wso2is/admin.api-resources.v2@2.21.23
  - @wso2is/admin.claims.v1@2.21.23
  - @wso2is/admin.feature-gate.v1@1.1.23
  - @wso2is/admin.impersonation.v1@1.2.23
  - @wso2is/admin.secrets.v1@2.21.23
  - @wso2is/admin.server-configurations.v1@2.24.23
  - @wso2is/admin.template-core.v1@1.0.75
  - @wso2is/admin.users.v1@2.23.23
  - @wso2is/admin.userstores.v1@2.21.23
  - @wso2is/admin.wsfed-configuration.v1@2.21.23

## 2.26.22

### Patch Changes

- [#6968](https://github.com/wso2/identity-apps/pull/6968) [`4a2604ab0ec989c2fcebd12583f8222643f78b61`](https://github.com/wso2/identity-apps/commit/4a2604ab0ec989c2fcebd12583f8222643f78b61) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Fix bug with AI login flow not reverting properly

- Updated dependencies [[`4a2604ab0ec989c2fcebd12583f8222643f78b61`](https://github.com/wso2/identity-apps/commit/4a2604ab0ec989c2fcebd12583f8222643f78b61)]:
  - @wso2is/admin.authentication-flow-builder.v1@2.20.186
  - @wso2is/admin.login-flow.ai.v1@2.22.22
  - @wso2is/admin.console-settings.v1@2.21.22
  - @wso2is/admin.application-templates.v1@1.0.74
  - @wso2is/admin.connections.v1@2.24.3
  - @wso2is/admin.core.v1@2.31.3
  - @wso2is/admin.extensions.v1@2.30.22
  - @wso2is/admin.identity-providers.v1@2.22.22
  - @wso2is/admin.oidc-scopes.v1@2.21.22
  - @wso2is/admin.organizations.v1@2.22.22
  - @wso2is/admin.roles.v2@2.22.22
  - @wso2is/admin.api-resources.v2@2.21.22
  - @wso2is/admin.branding.v1@2.22.22
  - @wso2is/admin.claims.v1@2.21.22
  - @wso2is/admin.feature-gate.v1@1.1.22
  - @wso2is/admin.impersonation.v1@1.2.22
  - @wso2is/admin.secrets.v1@2.21.22
  - @wso2is/admin.server-configurations.v1@2.24.22
  - @wso2is/admin.template-core.v1@1.0.74
  - @wso2is/admin.users.v1@2.23.22
  - @wso2is/admin.userstores.v1@2.21.22
  - @wso2is/admin.wsfed-configuration.v1@2.21.22

## 2.26.21

### Patch Changes

- [#6813](https://github.com/wso2/identity-apps/pull/6813) [`8cca5da311d6bd96d3492b21156b925f4580bc77`](https://github.com/wso2/identity-apps/commit/8cca5da311d6bd96d3492b21156b925f4580bc77) Thanks [@mpmadhavig](https://github.com/mpmadhavig)! - Add outdated app banner and labels.

- Updated dependencies [[`8cca5da311d6bd96d3492b21156b925f4580bc77`](https://github.com/wso2/identity-apps/commit/8cca5da311d6bd96d3492b21156b925f4580bc77)]:
  - @wso2is/admin.connections.v1@2.24.2
  - @wso2is/admin.extensions.v1@2.30.21
  - @wso2is/react-components@2.4.17
  - @wso2is/admin.core.v1@2.31.2
  - @wso2is/i18n@2.6.1
  - @wso2is/admin.application-templates.v1@1.0.73
  - @wso2is/admin.authentication-flow-builder.v1@2.20.185
  - @wso2is/admin.console-settings.v1@2.21.21
  - @wso2is/admin.identity-providers.v1@2.22.21
  - @wso2is/admin.login-flow.ai.v1@2.22.21
  - @wso2is/admin.oidc-scopes.v1@2.21.21
  - @wso2is/admin.organizations.v1@2.22.21
  - @wso2is/admin.roles.v2@2.22.21
  - @wso2is/admin.branding.v1@2.22.21
  - @wso2is/admin.claims.v1@2.21.21
  - @wso2is/admin.server-configurations.v1@2.24.21
  - @wso2is/admin.users.v1@2.23.21
  - @wso2is/admin.userstores.v1@2.21.21
  - @wso2is/admin.api-resources.v2@2.21.21
  - @wso2is/admin.authorization.v1@2.21.9
  - @wso2is/admin.impersonation.v1@1.2.21
  - @wso2is/admin.secrets.v1@2.21.21
  - @wso2is/admin.wsfed-configuration.v1@2.21.21
  - @wso2is/form@2.1.18
  - @wso2is/admin.feature-gate.v1@1.1.21
  - @wso2is/admin.template-core.v1@1.0.73

## 2.26.20

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.connections.v1@2.24.1
  - @wso2is/admin.core.v1@2.31.1
  - @wso2is/admin.authentication-flow-builder.v1@2.20.184
  - @wso2is/admin.extensions.v1@2.30.20
  - @wso2is/admin.identity-providers.v1@2.22.20
  - @wso2is/admin.organizations.v1@2.22.20
  - @wso2is/admin.roles.v2@2.22.20
  - @wso2is/admin.api-resources.v2@2.21.20
  - @wso2is/admin.application-templates.v1@1.0.72
  - @wso2is/admin.branding.v1@2.22.20
  - @wso2is/admin.claims.v1@2.21.20
  - @wso2is/admin.console-settings.v1@2.21.20
  - @wso2is/admin.feature-gate.v1@1.1.20
  - @wso2is/admin.impersonation.v1@1.2.20
  - @wso2is/admin.login-flow.ai.v1@2.22.20
  - @wso2is/admin.oidc-scopes.v1@2.21.20
  - @wso2is/admin.secrets.v1@2.21.20
  - @wso2is/admin.server-configurations.v1@2.24.20
  - @wso2is/admin.template-core.v1@1.0.72
  - @wso2is/admin.users.v1@2.23.20
  - @wso2is/admin.userstores.v1@2.21.20
  - @wso2is/admin.wsfed-configuration.v1@2.21.20

## 2.26.19

### Patch Changes

- Updated dependencies [[`ffab5ff5c160aa6d462919d22d24e169d3a146f9`](https://github.com/wso2/identity-apps/commit/ffab5ff5c160aa6d462919d22d24e169d3a146f9)]:
  - @wso2is/admin.connections.v1@2.24.0
  - @wso2is/admin.core.v1@2.31.0
  - @wso2is/i18n@2.6.0
  - @wso2is/admin.authentication-flow-builder.v1@2.20.183
  - @wso2is/admin.extensions.v1@2.30.19
  - @wso2is/admin.identity-providers.v1@2.22.19
  - @wso2is/admin.organizations.v1@2.22.19
  - @wso2is/admin.roles.v2@2.22.19
  - @wso2is/admin.api-resources.v2@2.21.19
  - @wso2is/admin.application-templates.v1@1.0.71
  - @wso2is/admin.branding.v1@2.22.19
  - @wso2is/admin.claims.v1@2.21.19
  - @wso2is/admin.console-settings.v1@2.21.19
  - @wso2is/admin.feature-gate.v1@1.1.19
  - @wso2is/admin.impersonation.v1@1.2.19
  - @wso2is/admin.login-flow.ai.v1@2.22.19
  - @wso2is/admin.oidc-scopes.v1@2.21.19
  - @wso2is/admin.secrets.v1@2.21.19
  - @wso2is/admin.server-configurations.v1@2.24.19
  - @wso2is/admin.template-core.v1@1.0.71
  - @wso2is/admin.users.v1@2.23.19
  - @wso2is/admin.userstores.v1@2.21.19
  - @wso2is/admin.wsfed-configuration.v1@2.21.19
  - @wso2is/admin.authorization.v1@2.21.8

## 2.26.18

### Patch Changes

- Updated dependencies [[`059caf916a569d07cbacbd94b38a6ad696932b73`](https://github.com/wso2/identity-apps/commit/059caf916a569d07cbacbd94b38a6ad696932b73)]:
  - @wso2is/admin.connections.v1@2.23.18
  - @wso2is/i18n@2.5.36
  - @wso2is/admin.authentication-flow-builder.v1@2.20.182
  - @wso2is/admin.core.v1@2.30.18
  - @wso2is/admin.extensions.v1@2.30.18
  - @wso2is/admin.identity-providers.v1@2.22.18
  - @wso2is/admin.organizations.v1@2.22.18
  - @wso2is/admin.roles.v2@2.22.18
  - @wso2is/admin.authorization.v1@2.21.7
  - @wso2is/admin.branding.v1@2.22.18
  - @wso2is/admin.claims.v1@2.21.18
  - @wso2is/admin.console-settings.v1@2.21.18
  - @wso2is/admin.impersonation.v1@1.2.18
  - @wso2is/admin.login-flow.ai.v1@2.22.18
  - @wso2is/admin.oidc-scopes.v1@2.21.18
  - @wso2is/admin.secrets.v1@2.21.18
  - @wso2is/admin.server-configurations.v1@2.24.18
  - @wso2is/admin.users.v1@2.23.18
  - @wso2is/admin.userstores.v1@2.21.18
  - @wso2is/admin.wsfed-configuration.v1@2.21.18
  - @wso2is/admin.application-templates.v1@1.0.70
  - @wso2is/admin.api-resources.v2@2.21.18
  - @wso2is/admin.feature-gate.v1@1.1.18
  - @wso2is/admin.template-core.v1@1.0.70

## 2.26.17

### Patch Changes

- Updated dependencies [[`10515cfe20de56f6ba91ee60c007b393cebc781f`](https://github.com/wso2/identity-apps/commit/10515cfe20de56f6ba91ee60c007b393cebc781f)]:
  - @wso2is/admin.roles.v2@2.22.17
  - @wso2is/admin.connections.v1@2.23.17
  - @wso2is/admin.console-settings.v1@2.21.17
  - @wso2is/admin.core.v1@2.30.17
  - @wso2is/admin.extensions.v1@2.30.17
  - @wso2is/admin.identity-providers.v1@2.22.17
  - @wso2is/admin.organizations.v1@2.22.17
  - @wso2is/admin.users.v1@2.23.17
  - @wso2is/admin.application-templates.v1@1.0.69
  - @wso2is/admin.authentication-flow-builder.v1@2.20.181
  - @wso2is/admin.login-flow.ai.v1@2.22.17
  - @wso2is/admin.oidc-scopes.v1@2.21.17
  - @wso2is/admin.api-resources.v2@2.21.17
  - @wso2is/admin.branding.v1@2.22.17
  - @wso2is/admin.claims.v1@2.21.17
  - @wso2is/admin.feature-gate.v1@1.1.17
  - @wso2is/admin.impersonation.v1@1.2.17
  - @wso2is/admin.secrets.v1@2.21.17
  - @wso2is/admin.server-configurations.v1@2.24.17
  - @wso2is/admin.template-core.v1@1.0.69
  - @wso2is/admin.userstores.v1@2.21.17
  - @wso2is/admin.wsfed-configuration.v1@2.21.17

## 2.26.16

### Patch Changes

- Updated dependencies [[`123e94c916cf90259f9674a8b94103b9a14f9fbf`](https://github.com/wso2/identity-apps/commit/123e94c916cf90259f9674a8b94103b9a14f9fbf)]:
  - @wso2is/admin.application-templates.v1@1.0.68
  - @wso2is/admin.core.v1@2.30.16
  - @wso2is/admin.authentication-flow-builder.v1@2.20.180
  - @wso2is/admin.connections.v1@2.23.16
  - @wso2is/admin.console-settings.v1@2.21.16
  - @wso2is/admin.extensions.v1@2.30.16
  - @wso2is/admin.identity-providers.v1@2.22.16
  - @wso2is/admin.login-flow.ai.v1@2.22.16
  - @wso2is/admin.oidc-scopes.v1@2.21.16
  - @wso2is/admin.organizations.v1@2.22.16
  - @wso2is/admin.roles.v2@2.22.16
  - @wso2is/admin.api-resources.v2@2.21.16
  - @wso2is/admin.branding.v1@2.22.16
  - @wso2is/admin.claims.v1@2.21.16
  - @wso2is/admin.feature-gate.v1@1.1.16
  - @wso2is/admin.impersonation.v1@1.2.16
  - @wso2is/admin.secrets.v1@2.21.16
  - @wso2is/admin.server-configurations.v1@2.24.16
  - @wso2is/admin.template-core.v1@1.0.68
  - @wso2is/admin.users.v1@2.23.16
  - @wso2is/admin.userstores.v1@2.21.16
  - @wso2is/admin.wsfed-configuration.v1@2.21.16

## 2.26.15

### Patch Changes

- [#6952](https://github.com/wso2/identity-apps/pull/6952) [`15b6ce4fde341d376d15bdfc03a436419d92ee6d`](https://github.com/wso2/identity-apps/commit/15b6ce4fde341d376d15bdfc03a436419d92ee6d) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Update oxygen ui version

- Updated dependencies [[`15b6ce4fde341d376d15bdfc03a436419d92ee6d`](https://github.com/wso2/identity-apps/commit/15b6ce4fde341d376d15bdfc03a436419d92ee6d)]:
  - @wso2is/admin.authentication-flow-builder.v1@2.20.179
  - @wso2is/admin.server-configurations.v1@2.24.15
  - @wso2is/admin.wsfed-configuration.v1@2.21.15
  - @wso2is/admin.identity-providers.v1@2.22.15
  - @wso2is/admin.console-settings.v1@2.21.15
  - @wso2is/admin.api-resources.v2@2.21.15
  - @wso2is/admin.authorization.v1@2.21.6
  - @wso2is/admin.impersonation.v1@1.2.15
  - @wso2is/admin.login-flow.ai.v1@2.22.15
  - @wso2is/admin.organizations.v1@2.22.15
  - @wso2is/admin.connections.v1@2.23.15
  - @wso2is/admin.oidc-scopes.v1@2.21.15
  - @wso2is/admin.extensions.v1@2.30.15
  - @wso2is/admin.userstores.v1@2.21.15
  - @wso2is/admin.branding.v1@2.22.15
  - @wso2is/admin.secrets.v1@2.21.15
  - @wso2is/admin.claims.v1@2.21.15
  - @wso2is/react-components@2.4.16
  - @wso2is/admin.roles.v2@2.22.15
  - @wso2is/admin.users.v1@2.23.15
  - @wso2is/admin.core.v1@2.30.15
  - @wso2is/admin.feature-gate.v1@1.1.15
  - @wso2is/admin.application-templates.v1@1.0.67
  - @wso2is/form@2.1.17
  - @wso2is/admin.template-core.v1@1.0.67

## 2.26.14

### Patch Changes

- [#6951](https://github.com/wso2/identity-apps/pull/6951) [`54a21cc331dd535c60e7e6c288a3572fd6f74bd9`](https://github.com/wso2/identity-apps/commit/54a21cc331dd535c60e7e6c288a3572fd6f74bd9) Thanks [@AnjanaSamindraPerera](https://github.com/AnjanaSamindraPerera)! - Add sso templated related configs

- Updated dependencies [[`54a21cc331dd535c60e7e6c288a3572fd6f74bd9`](https://github.com/wso2/identity-apps/commit/54a21cc331dd535c60e7e6c288a3572fd6f74bd9), [`b779f872225d927622df96259ad940850e370628`](https://github.com/wso2/identity-apps/commit/b779f872225d927622df96259ad940850e370628), [`0b0d605e26e4f897713db9c49d880920912fe663`](https://github.com/wso2/identity-apps/commit/0b0d605e26e4f897713db9c49d880920912fe663)]:
  - @wso2is/admin.application-templates.v1@1.0.66
  - @wso2is/admin.identity-providers.v1@2.22.14
  - @wso2is/admin.connections.v1@2.23.14
  - @wso2is/react-components@2.4.15
  - @wso2is/admin.core.v1@2.30.14
  - @wso2is/admin.authentication-flow-builder.v1@2.20.178
  - @wso2is/admin.console-settings.v1@2.21.14
  - @wso2is/admin.extensions.v1@2.30.14
  - @wso2is/admin.login-flow.ai.v1@2.22.14
  - @wso2is/admin.oidc-scopes.v1@2.21.14
  - @wso2is/admin.organizations.v1@2.22.14
  - @wso2is/admin.roles.v2@2.22.14
  - @wso2is/admin.server-configurations.v1@2.24.14
  - @wso2is/admin.users.v1@2.23.14
  - @wso2is/admin.api-resources.v2@2.21.14
  - @wso2is/admin.authorization.v1@2.21.5
  - @wso2is/admin.branding.v1@2.22.14
  - @wso2is/admin.claims.v1@2.21.14
  - @wso2is/admin.impersonation.v1@1.2.14
  - @wso2is/admin.secrets.v1@2.21.14
  - @wso2is/admin.userstores.v1@2.21.14
  - @wso2is/admin.wsfed-configuration.v1@2.21.14
  - @wso2is/form@2.1.16
  - @wso2is/admin.feature-gate.v1@1.1.14
  - @wso2is/admin.template-core.v1@1.0.66

## 2.26.13

### Patch Changes

- Updated dependencies [[`5c51848d9d9861e755224cd412982ff412ae30be`](https://github.com/wso2/identity-apps/commit/5c51848d9d9861e755224cd412982ff412ae30be)]:
  - @wso2is/admin.console-settings.v1@2.21.13
  - @wso2is/i18n@2.5.35
  - @wso2is/admin.connections.v1@2.23.13
  - @wso2is/admin.core.v1@2.30.13
  - @wso2is/admin.authorization.v1@2.21.4
  - @wso2is/admin.branding.v1@2.22.13
  - @wso2is/admin.claims.v1@2.21.13
  - @wso2is/admin.extensions.v1@2.30.13
  - @wso2is/admin.identity-providers.v1@2.22.13
  - @wso2is/admin.impersonation.v1@1.2.13
  - @wso2is/admin.login-flow.ai.v1@2.22.13
  - @wso2is/admin.oidc-scopes.v1@2.21.13
  - @wso2is/admin.organizations.v1@2.22.13
  - @wso2is/admin.roles.v2@2.22.13
  - @wso2is/admin.secrets.v1@2.21.13
  - @wso2is/admin.server-configurations.v1@2.24.13
  - @wso2is/admin.users.v1@2.23.13
  - @wso2is/admin.userstores.v1@2.21.13
  - @wso2is/admin.wsfed-configuration.v1@2.21.13
  - @wso2is/admin.application-templates.v1@1.0.65
  - @wso2is/admin.authentication-flow-builder.v1@2.20.177
  - @wso2is/admin.api-resources.v2@2.21.13
  - @wso2is/admin.feature-gate.v1@1.1.13
  - @wso2is/admin.template-core.v1@1.0.65

## 2.26.12

### Patch Changes

- Updated dependencies [[`53359b5a983183f2fba4fced08febe7ad8ff0d1e`](https://github.com/wso2/identity-apps/commit/53359b5a983183f2fba4fced08febe7ad8ff0d1e), [`5c77f2f0425b5861071d160da7f003e0bee052f4`](https://github.com/wso2/identity-apps/commit/5c77f2f0425b5861071d160da7f003e0bee052f4), [`711a03040914f2a76d81cb11a06c6c99d50d2cf7`](https://github.com/wso2/identity-apps/commit/711a03040914f2a76d81cb11a06c6c99d50d2cf7)]:
  - @wso2is/admin.users.v1@2.23.12
  - @wso2is/admin.roles.v2@2.22.12
  - @wso2is/admin.organizations.v1@2.22.12
  - @wso2is/admin.claims.v1@2.21.12
  - @wso2is/admin.console-settings.v1@2.21.12
  - @wso2is/admin.core.v1@2.30.12
  - @wso2is/admin.extensions.v1@2.30.12
  - @wso2is/admin.server-configurations.v1@2.24.12
  - @wso2is/admin.connections.v1@2.23.12
  - @wso2is/admin.identity-providers.v1@2.22.12
  - @wso2is/admin.authentication-flow-builder.v1@2.20.176
  - @wso2is/admin.branding.v1@2.22.12
  - @wso2is/admin.feature-gate.v1@1.1.12
  - @wso2is/admin.login-flow.ai.v1@2.22.12
  - @wso2is/admin.application-templates.v1@1.0.64
  - @wso2is/admin.oidc-scopes.v1@2.21.12
  - @wso2is/admin.api-resources.v2@2.21.12
  - @wso2is/admin.impersonation.v1@1.2.12
  - @wso2is/admin.secrets.v1@2.21.12
  - @wso2is/admin.template-core.v1@1.0.64
  - @wso2is/admin.userstores.v1@2.21.12
  - @wso2is/admin.wsfed-configuration.v1@2.21.12

## 2.26.11

### Patch Changes

- Updated dependencies [[`a4d2b3686c77e679bcd42432ecb92b4e1995f9df`](https://github.com/wso2/identity-apps/commit/a4d2b3686c77e679bcd42432ecb92b4e1995f9df)]:
  - @wso2is/i18n@2.5.34
  - @wso2is/admin.core.v1@2.30.11
  - @wso2is/admin.authorization.v1@2.21.3
  - @wso2is/admin.branding.v1@2.22.11
  - @wso2is/admin.claims.v1@2.21.11
  - @wso2is/admin.connections.v1@2.23.11
  - @wso2is/admin.console-settings.v1@2.21.11
  - @wso2is/admin.extensions.v1@2.30.11
  - @wso2is/admin.identity-providers.v1@2.22.11
  - @wso2is/admin.impersonation.v1@1.2.11
  - @wso2is/admin.login-flow.ai.v1@2.22.11
  - @wso2is/admin.oidc-scopes.v1@2.21.11
  - @wso2is/admin.organizations.v1@2.22.11
  - @wso2is/admin.roles.v2@2.22.11
  - @wso2is/admin.secrets.v1@2.21.11
  - @wso2is/admin.server-configurations.v1@2.24.11
  - @wso2is/admin.users.v1@2.23.11
  - @wso2is/admin.userstores.v1@2.21.11
  - @wso2is/admin.wsfed-configuration.v1@2.21.11
  - @wso2is/admin.api-resources.v2@2.21.11
  - @wso2is/admin.application-templates.v1@1.0.63
  - @wso2is/admin.authentication-flow-builder.v1@2.20.175
  - @wso2is/admin.feature-gate.v1@1.1.11
  - @wso2is/admin.template-core.v1@1.0.63

## 2.26.10

### Patch Changes

- Updated dependencies [[`ba749ecbf7ba9ff9ed06bbd3b7ff1db44222a162`](https://github.com/wso2/identity-apps/commit/ba749ecbf7ba9ff9ed06bbd3b7ff1db44222a162)]:
  - @wso2is/admin.extensions.v1@2.30.10
  - @wso2is/admin.authentication-flow-builder.v1@2.20.174
  - @wso2is/admin.branding.v1@2.22.10
  - @wso2is/admin.claims.v1@2.21.10
  - @wso2is/admin.connections.v1@2.23.10
  - @wso2is/admin.console-settings.v1@2.21.10
  - @wso2is/admin.core.v1@2.30.10
  - @wso2is/admin.identity-providers.v1@2.22.10
  - @wso2is/admin.organizations.v1@2.22.10
  - @wso2is/admin.roles.v2@2.22.10
  - @wso2is/admin.server-configurations.v1@2.24.10
  - @wso2is/admin.users.v1@2.23.10
  - @wso2is/admin.userstores.v1@2.21.10
  - @wso2is/admin.application-templates.v1@1.0.62
  - @wso2is/admin.login-flow.ai.v1@2.22.10
  - @wso2is/admin.oidc-scopes.v1@2.21.10
  - @wso2is/admin.api-resources.v2@2.21.10
  - @wso2is/admin.feature-gate.v1@1.1.10
  - @wso2is/admin.impersonation.v1@1.2.10
  - @wso2is/admin.secrets.v1@2.21.10
  - @wso2is/admin.template-core.v1@1.0.62
  - @wso2is/admin.wsfed-configuration.v1@2.21.10

## 2.26.9

### Patch Changes

- Updated dependencies [[`48c7aa311672c2461288c1551f1966bd7c38dda2`](https://github.com/wso2/identity-apps/commit/48c7aa311672c2461288c1551f1966bd7c38dda2)]:
  - @wso2is/admin.connections.v1@2.23.9
  - @wso2is/admin.authentication-flow-builder.v1@2.20.173
  - @wso2is/admin.core.v1@2.30.9
  - @wso2is/admin.extensions.v1@2.30.9
  - @wso2is/admin.identity-providers.v1@2.22.9
  - @wso2is/admin.organizations.v1@2.22.9
  - @wso2is/admin.roles.v2@2.22.9
  - @wso2is/admin.application-templates.v1@1.0.61
  - @wso2is/admin.console-settings.v1@2.21.9
  - @wso2is/admin.login-flow.ai.v1@2.22.9
  - @wso2is/admin.oidc-scopes.v1@2.21.9
  - @wso2is/admin.api-resources.v2@2.21.9
  - @wso2is/admin.branding.v1@2.22.9
  - @wso2is/admin.claims.v1@2.21.9
  - @wso2is/admin.feature-gate.v1@1.1.9
  - @wso2is/admin.impersonation.v1@1.2.9
  - @wso2is/admin.secrets.v1@2.21.9
  - @wso2is/admin.server-configurations.v1@2.24.9
  - @wso2is/admin.template-core.v1@1.0.61
  - @wso2is/admin.users.v1@2.23.9
  - @wso2is/admin.userstores.v1@2.21.9
  - @wso2is/admin.wsfed-configuration.v1@2.21.9

## 2.26.8

### Patch Changes

- Updated dependencies [[`0cb5bb93114cc1958cc896acd942297e0efa37bb`](https://github.com/wso2/identity-apps/commit/0cb5bb93114cc1958cc896acd942297e0efa37bb)]:
  - @wso2is/admin.connections.v1@2.23.8
  - @wso2is/admin.authentication-flow-builder.v1@2.20.172
  - @wso2is/admin.core.v1@2.30.8
  - @wso2is/admin.extensions.v1@2.30.8
  - @wso2is/admin.identity-providers.v1@2.22.8
  - @wso2is/admin.organizations.v1@2.22.8
  - @wso2is/admin.roles.v2@2.22.8
  - @wso2is/admin.application-templates.v1@1.0.60
  - @wso2is/admin.console-settings.v1@2.21.8
  - @wso2is/admin.login-flow.ai.v1@2.22.8
  - @wso2is/admin.oidc-scopes.v1@2.21.8
  - @wso2is/admin.api-resources.v2@2.21.8
  - @wso2is/admin.branding.v1@2.22.8
  - @wso2is/admin.claims.v1@2.21.8
  - @wso2is/admin.feature-gate.v1@1.1.8
  - @wso2is/admin.impersonation.v1@1.2.8
  - @wso2is/admin.secrets.v1@2.21.8
  - @wso2is/admin.server-configurations.v1@2.24.8
  - @wso2is/admin.template-core.v1@1.0.60
  - @wso2is/admin.users.v1@2.23.8
  - @wso2is/admin.userstores.v1@2.21.8
  - @wso2is/admin.wsfed-configuration.v1@2.21.8

## 2.26.7

### Patch Changes

- Updated dependencies [[`11e1c9a35285f492abd2aa5990efefd45a1c0f6e`](https://github.com/wso2/identity-apps/commit/11e1c9a35285f492abd2aa5990efefd45a1c0f6e)]:
  - @wso2is/i18n@2.5.33
  - @wso2is/admin.core.v1@2.30.7
  - @wso2is/admin.authorization.v1@2.21.2
  - @wso2is/admin.branding.v1@2.22.7
  - @wso2is/admin.claims.v1@2.21.7
  - @wso2is/admin.connections.v1@2.23.7
  - @wso2is/admin.console-settings.v1@2.21.7
  - @wso2is/admin.extensions.v1@2.30.7
  - @wso2is/admin.identity-providers.v1@2.22.7
  - @wso2is/admin.impersonation.v1@1.2.7
  - @wso2is/admin.login-flow.ai.v1@2.22.7
  - @wso2is/admin.oidc-scopes.v1@2.21.7
  - @wso2is/admin.organizations.v1@2.22.7
  - @wso2is/admin.roles.v2@2.22.7
  - @wso2is/admin.secrets.v1@2.21.7
  - @wso2is/admin.server-configurations.v1@2.24.7
  - @wso2is/admin.users.v1@2.23.7
  - @wso2is/admin.userstores.v1@2.21.7
  - @wso2is/admin.wsfed-configuration.v1@2.21.7
  - @wso2is/admin.api-resources.v2@2.21.7
  - @wso2is/admin.application-templates.v1@1.0.59
  - @wso2is/admin.authentication-flow-builder.v1@2.20.171
  - @wso2is/admin.feature-gate.v1@1.1.7
  - @wso2is/admin.template-core.v1@1.0.59

## 2.26.6

### Patch Changes

- Updated dependencies [[`06639c2d59fac47ac57a9c10a341af6c711dd461`](https://github.com/wso2/identity-apps/commit/06639c2d59fac47ac57a9c10a341af6c711dd461)]:
  - @wso2is/admin.connections.v1@2.23.6
  - @wso2is/admin.authentication-flow-builder.v1@2.20.170
  - @wso2is/admin.core.v1@2.30.6
  - @wso2is/admin.extensions.v1@2.30.6
  - @wso2is/admin.identity-providers.v1@2.22.6
  - @wso2is/admin.organizations.v1@2.22.6
  - @wso2is/admin.roles.v2@2.22.6
  - @wso2is/admin.application-templates.v1@1.0.58
  - @wso2is/admin.console-settings.v1@2.21.6
  - @wso2is/admin.login-flow.ai.v1@2.22.6
  - @wso2is/admin.oidc-scopes.v1@2.21.6
  - @wso2is/admin.api-resources.v2@2.21.6
  - @wso2is/admin.branding.v1@2.22.6
  - @wso2is/admin.claims.v1@2.21.6
  - @wso2is/admin.feature-gate.v1@1.1.6
  - @wso2is/admin.impersonation.v1@1.2.6
  - @wso2is/admin.secrets.v1@2.21.6
  - @wso2is/admin.server-configurations.v1@2.24.6
  - @wso2is/admin.template-core.v1@1.0.58
  - @wso2is/admin.users.v1@2.23.6
  - @wso2is/admin.userstores.v1@2.21.6
  - @wso2is/admin.wsfed-configuration.v1@2.21.6

## 2.26.5

### Patch Changes

- [#6923](https://github.com/wso2/identity-apps/pull/6923) [`aef4ba7159f6580745b180d3d996671a9db6a34e`](https://github.com/wso2/identity-apps/commit/aef4ba7159f6580745b180d3d996671a9db6a34e) Thanks [@asha15](https://github.com/asha15)! - Add onTriggerTabUpdate function

- Updated dependencies []:
  - @wso2is/admin.application-templates.v1@1.0.57
  - @wso2is/admin.authentication-flow-builder.v1@2.20.169
  - @wso2is/admin.connections.v1@2.23.5
  - @wso2is/admin.console-settings.v1@2.21.5
  - @wso2is/admin.core.v1@2.30.5
  - @wso2is/admin.extensions.v1@2.30.5
  - @wso2is/admin.identity-providers.v1@2.22.5
  - @wso2is/admin.login-flow.ai.v1@2.22.5
  - @wso2is/admin.oidc-scopes.v1@2.21.5
  - @wso2is/admin.organizations.v1@2.22.5
  - @wso2is/admin.roles.v2@2.22.5
  - @wso2is/admin.api-resources.v2@2.21.5
  - @wso2is/admin.branding.v1@2.22.5
  - @wso2is/admin.claims.v1@2.21.5
  - @wso2is/admin.feature-gate.v1@1.1.5
  - @wso2is/admin.impersonation.v1@1.2.5
  - @wso2is/admin.secrets.v1@2.21.5
  - @wso2is/admin.server-configurations.v1@2.24.5
  - @wso2is/admin.template-core.v1@1.0.57
  - @wso2is/admin.users.v1@2.23.5
  - @wso2is/admin.userstores.v1@2.21.5
  - @wso2is/admin.wsfed-configuration.v1@2.21.5

## 2.26.4

### Patch Changes

- [#6917](https://github.com/wso2/identity-apps/pull/6917) [`039cbfd7180e2b28035c2955197d38430f85ad0c`](https://github.com/wso2/identity-apps/commit/039cbfd7180e2b28035c2955197d38430f85ad0c) Thanks [@asha15](https://github.com/asha15)! - Hide application enable/disable element for sub-org Myaccount

- Updated dependencies []:
  - @wso2is/admin.application-templates.v1@1.0.56
  - @wso2is/admin.authentication-flow-builder.v1@2.20.168
  - @wso2is/admin.connections.v1@2.23.4
  - @wso2is/admin.console-settings.v1@2.21.4
  - @wso2is/admin.core.v1@2.30.4
  - @wso2is/admin.extensions.v1@2.30.4
  - @wso2is/admin.identity-providers.v1@2.22.4
  - @wso2is/admin.login-flow.ai.v1@2.22.4
  - @wso2is/admin.oidc-scopes.v1@2.21.4
  - @wso2is/admin.organizations.v1@2.22.4
  - @wso2is/admin.roles.v2@2.22.4
  - @wso2is/admin.api-resources.v2@2.21.4
  - @wso2is/admin.branding.v1@2.22.4
  - @wso2is/admin.claims.v1@2.21.4
  - @wso2is/admin.feature-gate.v1@1.1.4
  - @wso2is/admin.impersonation.v1@1.2.4
  - @wso2is/admin.secrets.v1@2.21.4
  - @wso2is/admin.server-configurations.v1@2.24.4
  - @wso2is/admin.template-core.v1@1.0.56
  - @wso2is/admin.users.v1@2.23.4
  - @wso2is/admin.userstores.v1@2.21.4
  - @wso2is/admin.wsfed-configuration.v1@2.21.4

## 2.26.3

### Patch Changes

- Updated dependencies [[`2310dde3b346c505cacf0189865c1c0959b65b7a`](https://github.com/wso2/identity-apps/commit/2310dde3b346c505cacf0189865c1c0959b65b7a)]:
  - @wso2is/admin.identity-providers.v1@2.22.3
  - @wso2is/admin.connections.v1@2.23.3
  - @wso2is/admin.extensions.v1@2.30.3
  - @wso2is/admin.core.v1@2.30.3
  - @wso2is/i18n@2.5.32
  - @wso2is/admin.authentication-flow-builder.v1@2.20.167
  - @wso2is/admin.console-settings.v1@2.21.3
  - @wso2is/admin.login-flow.ai.v1@2.22.3
  - @wso2is/admin.organizations.v1@2.22.3
  - @wso2is/admin.roles.v2@2.22.3
  - @wso2is/admin.server-configurations.v1@2.24.3
  - @wso2is/admin.users.v1@2.23.3
  - @wso2is/admin.branding.v1@2.22.3
  - @wso2is/admin.claims.v1@2.21.3
  - @wso2is/admin.userstores.v1@2.21.3
  - @wso2is/admin.api-resources.v2@2.21.3
  - @wso2is/admin.application-templates.v1@1.0.55
  - @wso2is/admin.feature-gate.v1@1.1.3
  - @wso2is/admin.impersonation.v1@1.2.3
  - @wso2is/admin.oidc-scopes.v1@2.21.3
  - @wso2is/admin.secrets.v1@2.21.3
  - @wso2is/admin.template-core.v1@1.0.55
  - @wso2is/admin.wsfed-configuration.v1@2.21.3
  - @wso2is/admin.authorization.v1@2.21.1

## 2.26.2

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.30.2
  - @wso2is/admin.api-resources.v2@2.21.2
  - @wso2is/admin.application-templates.v1@1.0.54
  - @wso2is/admin.authentication-flow-builder.v1@2.20.166
  - @wso2is/admin.branding.v1@2.22.2
  - @wso2is/admin.claims.v1@2.21.2
  - @wso2is/admin.connections.v1@2.23.2
  - @wso2is/admin.console-settings.v1@2.21.2
  - @wso2is/admin.extensions.v1@2.30.2
  - @wso2is/admin.feature-gate.v1@1.1.2
  - @wso2is/admin.identity-providers.v1@2.22.2
  - @wso2is/admin.impersonation.v1@1.2.2
  - @wso2is/admin.login-flow.ai.v1@2.22.2
  - @wso2is/admin.oidc-scopes.v1@2.21.2
  - @wso2is/admin.organizations.v1@2.22.2
  - @wso2is/admin.roles.v2@2.22.2
  - @wso2is/admin.secrets.v1@2.21.2
  - @wso2is/admin.server-configurations.v1@2.24.2
  - @wso2is/admin.template-core.v1@1.0.54
  - @wso2is/admin.users.v1@2.23.2
  - @wso2is/admin.userstores.v1@2.21.2
  - @wso2is/admin.wsfed-configuration.v1@2.21.2

## 2.26.1

### Patch Changes

- Updated dependencies [[`7d65f7651d111826f024b600f45297f767e298df`](https://github.com/wso2/identity-apps/commit/7d65f7651d111826f024b600f45297f767e298df)]:
  - @wso2is/admin.branding.v1@2.22.1
  - @wso2is/admin.core.v1@2.30.1
  - @wso2is/admin.application-templates.v1@1.0.53
  - @wso2is/admin.authentication-flow-builder.v1@2.20.165
  - @wso2is/admin.connections.v1@2.23.1
  - @wso2is/admin.console-settings.v1@2.21.1
  - @wso2is/admin.extensions.v1@2.30.1
  - @wso2is/admin.identity-providers.v1@2.22.1
  - @wso2is/admin.login-flow.ai.v1@2.22.1
  - @wso2is/admin.oidc-scopes.v1@2.21.1
  - @wso2is/admin.organizations.v1@2.22.1
  - @wso2is/admin.roles.v2@2.22.1
  - @wso2is/admin.api-resources.v2@2.21.1
  - @wso2is/admin.claims.v1@2.21.1
  - @wso2is/admin.feature-gate.v1@1.1.1
  - @wso2is/admin.impersonation.v1@1.2.1
  - @wso2is/admin.secrets.v1@2.21.1
  - @wso2is/admin.server-configurations.v1@2.24.1
  - @wso2is/admin.template-core.v1@1.0.53
  - @wso2is/admin.users.v1@2.23.1
  - @wso2is/admin.userstores.v1@2.21.1
  - @wso2is/admin.wsfed-configuration.v1@2.21.1

## 2.26.0

### Minor Changes

- [#6894](https://github.com/wso2/identity-apps/pull/6894) [`e7bf2ba65101f54e8b32cf75588ce1bf79bb0b07`](https://github.com/wso2/identity-apps/commit/e7bf2ba65101f54e8b32cf75588ce1bf79bb0b07) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Bump auth-react and auth-spa to latest versions

### Patch Changes

- Updated dependencies [[`e7bf2ba65101f54e8b32cf75588ce1bf79bb0b07`](https://github.com/wso2/identity-apps/commit/e7bf2ba65101f54e8b32cf75588ce1bf79bb0b07)]:
  - @wso2is/admin.server-configurations.v1@2.24.0
  - @wso2is/admin.wsfed-configuration.v1@2.21.0
  - @wso2is/admin.identity-providers.v1@2.22.0
  - @wso2is/admin.console-settings.v1@2.21.0
  - @wso2is/admin.api-resources.v2@2.21.0
  - @wso2is/admin.authorization.v1@2.21.0
  - @wso2is/admin.impersonation.v1@1.2.0
  - @wso2is/admin.login-flow.ai.v1@2.22.0
  - @wso2is/admin.organizations.v1@2.22.0
  - @wso2is/admin.feature-gate.v1@1.1.0
  - @wso2is/admin.connections.v1@2.23.0
  - @wso2is/admin.oidc-scopes.v1@2.21.0
  - @wso2is/admin.extensions.v1@2.30.0
  - @wso2is/admin.userstores.v1@2.21.0
  - @wso2is/admin.branding.v1@2.22.0
  - @wso2is/admin.secrets.v1@2.21.0
  - @wso2is/admin.claims.v1@2.21.0
  - @wso2is/admin.roles.v2@2.22.0
  - @wso2is/admin.users.v1@2.23.0
  - @wso2is/admin.core.v1@2.30.0
  - @wso2is/core@2.1.0
  - @wso2is/admin.authentication-flow-builder.v1@2.20.164
  - @wso2is/admin.application-templates.v1@1.0.52
  - @wso2is/admin.template-core.v1@1.0.52
  - @wso2is/access-control@3.0.24
  - @wso2is/form@2.1.15
  - @wso2is/forms@2.0.54
  - @wso2is/i18n@2.5.31
  - @wso2is/react-components@2.4.14

## 2.25.15

### Patch Changes

- [#6887](https://github.com/wso2/identity-apps/pull/6887) [`cf93bd5d1017bea864075ff2cd80247be3fb27ed`](https://github.com/wso2/identity-apps/commit/cf93bd5d1017bea864075ff2cd80247be3fb27ed) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Downgrade SDK to 5.1.0

- Updated dependencies [[`cf93bd5d1017bea864075ff2cd80247be3fb27ed`](https://github.com/wso2/identity-apps/commit/cf93bd5d1017bea864075ff2cd80247be3fb27ed)]:
  - @wso2is/admin.server-configurations.v1@2.23.13
  - @wso2is/admin.wsfed-configuration.v1@2.20.163
  - @wso2is/admin.identity-providers.v1@2.21.93
  - @wso2is/admin.console-settings.v1@2.20.163
  - @wso2is/admin.api-resources.v2@2.20.163
  - @wso2is/admin.authorization.v1@2.20.70
  - @wso2is/admin.impersonation.v1@1.1.105
  - @wso2is/admin.login-flow.ai.v1@2.21.19
  - @wso2is/admin.organizations.v1@2.21.56
  - @wso2is/admin.feature-gate.v1@1.0.19
  - @wso2is/admin.connections.v1@2.22.19
  - @wso2is/admin.oidc-scopes.v1@2.20.163
  - @wso2is/admin.extensions.v1@2.29.13
  - @wso2is/admin.userstores.v1@2.20.163
  - @wso2is/admin.branding.v1@2.21.19
  - @wso2is/admin.secrets.v1@2.20.163
  - @wso2is/admin.claims.v1@2.20.163
  - @wso2is/admin.roles.v2@2.21.30
  - @wso2is/admin.users.v1@2.22.19
  - @wso2is/admin.core.v1@2.29.15
  - @wso2is/core@2.0.63
  - @wso2is/admin.authentication-flow-builder.v1@2.20.163
  - @wso2is/admin.application-templates.v1@1.0.51
  - @wso2is/admin.template-core.v1@1.0.51
  - @wso2is/access-control@3.0.23
  - @wso2is/form@2.1.14
  - @wso2is/forms@2.0.53
  - @wso2is/i18n@2.5.30
  - @wso2is/react-components@2.4.13

## 2.25.14

### Patch Changes

- [#6881](https://github.com/wso2/identity-apps/pull/6881) [`92abc34d6d2586d12b9daa1da208d48451c3c269`](https://github.com/wso2/identity-apps/commit/92abc34d6d2586d12b9daa1da208d48451c3c269) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Bump auth-react and auth-spa to latest version

- Updated dependencies [[`92abc34d6d2586d12b9daa1da208d48451c3c269`](https://github.com/wso2/identity-apps/commit/92abc34d6d2586d12b9daa1da208d48451c3c269)]:
  - @wso2is/admin.server-configurations.v1@2.23.12
  - @wso2is/admin.wsfed-configuration.v1@2.20.162
  - @wso2is/admin.identity-providers.v1@2.21.92
  - @wso2is/admin.console-settings.v1@2.20.162
  - @wso2is/admin.api-resources.v2@2.20.162
  - @wso2is/admin.authorization.v1@2.20.69
  - @wso2is/admin.impersonation.v1@1.1.104
  - @wso2is/admin.login-flow.ai.v1@2.21.18
  - @wso2is/admin.organizations.v1@2.21.55
  - @wso2is/admin.feature-gate.v1@1.0.18
  - @wso2is/admin.connections.v1@2.22.18
  - @wso2is/admin.oidc-scopes.v1@2.20.162
  - @wso2is/admin.extensions.v1@2.29.12
  - @wso2is/admin.userstores.v1@2.20.162
  - @wso2is/admin.branding.v1@2.21.18
  - @wso2is/admin.secrets.v1@2.20.162
  - @wso2is/admin.claims.v1@2.20.162
  - @wso2is/admin.roles.v2@2.21.29
  - @wso2is/admin.users.v1@2.22.18
  - @wso2is/admin.core.v1@2.29.14
  - @wso2is/core@2.0.62
  - @wso2is/admin.authentication-flow-builder.v1@2.20.162
  - @wso2is/admin.application-templates.v1@1.0.50
  - @wso2is/admin.template-core.v1@1.0.50
  - @wso2is/access-control@3.0.22
  - @wso2is/form@2.1.13
  - @wso2is/forms@2.0.52
  - @wso2is/i18n@2.5.29
  - @wso2is/react-components@2.4.12

## 2.25.13

### Patch Changes

- Updated dependencies [[`03ce70a9ce524dcc2b7176784077de5c478ebf0f`](https://github.com/wso2/identity-apps/commit/03ce70a9ce524dcc2b7176784077de5c478ebf0f)]:
  - @wso2is/admin.users.v1@2.22.17
  - @wso2is/admin.claims.v1@2.20.161
  - @wso2is/admin.console-settings.v1@2.20.161
  - @wso2is/admin.core.v1@2.29.13
  - @wso2is/admin.extensions.v1@2.29.11
  - @wso2is/admin.organizations.v1@2.21.54
  - @wso2is/admin.roles.v2@2.21.28
  - @wso2is/admin.server-configurations.v1@2.23.11
  - @wso2is/admin.application-templates.v1@1.0.49
  - @wso2is/admin.authentication-flow-builder.v1@2.20.161
  - @wso2is/admin.connections.v1@2.22.17
  - @wso2is/admin.identity-providers.v1@2.21.91
  - @wso2is/admin.login-flow.ai.v1@2.21.17
  - @wso2is/admin.oidc-scopes.v1@2.20.161
  - @wso2is/admin.api-resources.v2@2.20.161
  - @wso2is/admin.branding.v1@2.21.17
  - @wso2is/admin.feature-gate.v1@1.0.17
  - @wso2is/admin.impersonation.v1@1.1.103
  - @wso2is/admin.secrets.v1@2.20.161
  - @wso2is/admin.template-core.v1@1.0.49
  - @wso2is/admin.userstores.v1@2.20.161
  - @wso2is/admin.wsfed-configuration.v1@2.20.161

## 2.25.12

### Patch Changes

- [#6875](https://github.com/wso2/identity-apps/pull/6875) [`a6b8c8c1dd5496ab6aadb7374d412b74cd70dffd`](https://github.com/wso2/identity-apps/commit/a6b8c8c1dd5496ab6aadb7374d412b74cd70dffd) Thanks [@Achintha444](https://github.com/Achintha444)! - bump oxygen-ui to 1.13.10

- Updated dependencies [[`a6b8c8c1dd5496ab6aadb7374d412b74cd70dffd`](https://github.com/wso2/identity-apps/commit/a6b8c8c1dd5496ab6aadb7374d412b74cd70dffd)]:
  - @wso2is/admin.authentication-flow-builder.v1@2.20.160
  - @wso2is/admin.server-configurations.v1@2.23.10
  - @wso2is/admin.wsfed-configuration.v1@2.20.160
  - @wso2is/admin.identity-providers.v1@2.21.90
  - @wso2is/admin.console-settings.v1@2.20.160
  - @wso2is/admin.api-resources.v2@2.20.160
  - @wso2is/admin.authorization.v1@2.20.68
  - @wso2is/admin.impersonation.v1@1.1.102
  - @wso2is/admin.login-flow.ai.v1@2.21.16
  - @wso2is/admin.organizations.v1@2.21.53
  - @wso2is/admin.connections.v1@2.22.16
  - @wso2is/admin.oidc-scopes.v1@2.20.160
  - @wso2is/admin.extensions.v1@2.29.10
  - @wso2is/admin.userstores.v1@2.20.160
  - @wso2is/admin.branding.v1@2.21.16
  - @wso2is/admin.secrets.v1@2.20.160
  - @wso2is/admin.claims.v1@2.20.160
  - @wso2is/react-components@2.4.11
  - @wso2is/admin.roles.v2@2.21.27
  - @wso2is/admin.users.v1@2.22.16
  - @wso2is/admin.core.v1@2.29.12
  - @wso2is/admin.feature-gate.v1@1.0.16
  - @wso2is/admin.application-templates.v1@1.0.48
  - @wso2is/form@2.1.12
  - @wso2is/admin.template-core.v1@1.0.48

## 2.25.11

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.29.11
  - @wso2is/admin.api-resources.v2@2.20.159
  - @wso2is/admin.application-templates.v1@1.0.47
  - @wso2is/admin.authentication-flow-builder.v1@2.20.159
  - @wso2is/admin.branding.v1@2.21.15
  - @wso2is/admin.claims.v1@2.20.159
  - @wso2is/admin.connections.v1@2.22.15
  - @wso2is/admin.console-settings.v1@2.20.159
  - @wso2is/admin.extensions.v1@2.29.9
  - @wso2is/admin.feature-gate.v1@1.0.15
  - @wso2is/admin.identity-providers.v1@2.21.89
  - @wso2is/admin.impersonation.v1@1.1.101
  - @wso2is/admin.login-flow.ai.v1@2.21.15
  - @wso2is/admin.oidc-scopes.v1@2.20.159
  - @wso2is/admin.organizations.v1@2.21.52
  - @wso2is/admin.roles.v2@2.21.26
  - @wso2is/admin.secrets.v1@2.20.159
  - @wso2is/admin.server-configurations.v1@2.23.9
  - @wso2is/admin.template-core.v1@1.0.47
  - @wso2is/admin.users.v1@2.22.15
  - @wso2is/admin.userstores.v1@2.20.159
  - @wso2is/admin.wsfed-configuration.v1@2.20.159

## 2.25.10

### Patch Changes

- [#6868](https://github.com/wso2/identity-apps/pull/6868) [`70ab2d6c424442532ce4286efc293651da772657`](https://github.com/wso2/identity-apps/commit/70ab2d6c424442532ce4286efc293651da772657) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Fix state delay in shared application tab in application edit page

- Updated dependencies [[`70ab2d6c424442532ce4286efc293651da772657`](https://github.com/wso2/identity-apps/commit/70ab2d6c424442532ce4286efc293651da772657)]:
  - @wso2is/admin.organizations.v1@2.21.51
  - @wso2is/admin.extensions.v1@2.29.8
  - @wso2is/admin.users.v1@2.22.14
  - @wso2is/admin.authentication-flow-builder.v1@2.20.158
  - @wso2is/admin.branding.v1@2.21.14
  - @wso2is/admin.connections.v1@2.22.14
  - @wso2is/admin.console-settings.v1@2.20.158
  - @wso2is/admin.core.v1@2.29.10
  - @wso2is/admin.feature-gate.v1@1.0.14
  - @wso2is/admin.identity-providers.v1@2.21.88
  - @wso2is/admin.login-flow.ai.v1@2.21.14
  - @wso2is/admin.roles.v2@2.21.25
  - @wso2is/admin.server-configurations.v1@2.23.8
  - @wso2is/admin.application-templates.v1@1.0.46
  - @wso2is/admin.oidc-scopes.v1@2.20.158
  - @wso2is/admin.claims.v1@2.20.158
  - @wso2is/admin.userstores.v1@2.20.158
  - @wso2is/admin.api-resources.v2@2.20.158
  - @wso2is/admin.impersonation.v1@1.1.100
  - @wso2is/admin.secrets.v1@2.20.158
  - @wso2is/admin.template-core.v1@1.0.46
  - @wso2is/admin.wsfed-configuration.v1@2.20.158

## 2.25.9

### Patch Changes

- Updated dependencies [[`fae3342cc1e1e54c44d51ac6deb9e01d2d060720`](https://github.com/wso2/identity-apps/commit/fae3342cc1e1e54c44d51ac6deb9e01d2d060720)]:
  - @wso2is/i18n@2.5.28
  - @wso2is/admin.authorization.v1@2.20.67
  - @wso2is/admin.branding.v1@2.21.13
  - @wso2is/admin.claims.v1@2.20.157
  - @wso2is/admin.connections.v1@2.22.13
  - @wso2is/admin.console-settings.v1@2.20.157
  - @wso2is/admin.core.v1@2.29.9
  - @wso2is/admin.extensions.v1@2.29.7
  - @wso2is/admin.identity-providers.v1@2.21.87
  - @wso2is/admin.impersonation.v1@1.1.99
  - @wso2is/admin.login-flow.ai.v1@2.21.13
  - @wso2is/admin.oidc-scopes.v1@2.20.157
  - @wso2is/admin.organizations.v1@2.21.50
  - @wso2is/admin.roles.v2@2.21.24
  - @wso2is/admin.secrets.v1@2.20.157
  - @wso2is/admin.server-configurations.v1@2.23.7
  - @wso2is/admin.users.v1@2.22.13
  - @wso2is/admin.userstores.v1@2.20.157
  - @wso2is/admin.wsfed-configuration.v1@2.20.157
  - @wso2is/admin.application-templates.v1@1.0.45
  - @wso2is/admin.authentication-flow-builder.v1@2.20.157
  - @wso2is/admin.api-resources.v2@2.20.157
  - @wso2is/admin.feature-gate.v1@1.0.13
  - @wso2is/admin.template-core.v1@1.0.45

## 2.25.8

### Patch Changes

- [#6866](https://github.com/wso2/identity-apps/pull/6866) [`2f1063e00b42e7f5a3886c16812c2240d51f7594`](https://github.com/wso2/identity-apps/commit/2f1063e00b42e7f5a3886c16812c2240d51f7594) Thanks [@Achintha444](https://github.com/Achintha444)! - Change semantic-icons to oxygen design system icons in some sections

- Updated dependencies [[`2f1063e00b42e7f5a3886c16812c2240d51f7594`](https://github.com/wso2/identity-apps/commit/2f1063e00b42e7f5a3886c16812c2240d51f7594)]:
  - @wso2is/react-components@2.4.10
  - @wso2is/admin.core.v1@2.29.8
  - @wso2is/admin.application-templates.v1@1.0.44
  - @wso2is/admin.authentication-flow-builder.v1@2.20.156
  - @wso2is/admin.connections.v1@2.22.12
  - @wso2is/admin.console-settings.v1@2.20.156
  - @wso2is/admin.extensions.v1@2.29.6
  - @wso2is/admin.identity-providers.v1@2.21.86
  - @wso2is/admin.login-flow.ai.v1@2.21.12
  - @wso2is/admin.oidc-scopes.v1@2.20.156
  - @wso2is/admin.organizations.v1@2.21.49
  - @wso2is/admin.roles.v2@2.21.23
  - @wso2is/admin.api-resources.v2@2.20.156
  - @wso2is/admin.authorization.v1@2.20.66
  - @wso2is/admin.branding.v1@2.21.12
  - @wso2is/admin.claims.v1@2.20.156
  - @wso2is/admin.impersonation.v1@1.1.98
  - @wso2is/admin.secrets.v1@2.20.156
  - @wso2is/admin.server-configurations.v1@2.23.6
  - @wso2is/admin.users.v1@2.22.12
  - @wso2is/admin.userstores.v1@2.20.156
  - @wso2is/admin.wsfed-configuration.v1@2.20.156
  - @wso2is/form@2.1.11
  - @wso2is/admin.feature-gate.v1@1.0.12
  - @wso2is/admin.template-core.v1@1.0.44

## 2.25.7

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.authorization.v1@2.20.65
  - @wso2is/admin.branding.v1@2.21.11
  - @wso2is/admin.claims.v1@2.20.155
  - @wso2is/admin.connections.v1@2.22.11
  - @wso2is/admin.console-settings.v1@2.20.155
  - @wso2is/admin.extensions.v1@2.29.5
  - @wso2is/admin.identity-providers.v1@2.21.85
  - @wso2is/admin.impersonation.v1@1.1.97
  - @wso2is/admin.login-flow.ai.v1@2.21.11
  - @wso2is/admin.oidc-scopes.v1@2.20.155
  - @wso2is/admin.organizations.v1@2.21.48
  - @wso2is/admin.roles.v2@2.21.22
  - @wso2is/admin.secrets.v1@2.20.155
  - @wso2is/admin.server-configurations.v1@2.23.5
  - @wso2is/admin.users.v1@2.22.11
  - @wso2is/admin.userstores.v1@2.20.155
  - @wso2is/admin.wsfed-configuration.v1@2.20.155
  - @wso2is/react-components@2.4.9
  - @wso2is/admin.core.v1@2.29.7
  - @wso2is/admin.authentication-flow-builder.v1@2.20.155
  - @wso2is/admin.feature-gate.v1@1.0.11
  - @wso2is/admin.api-resources.v2@2.20.155
  - @wso2is/form@2.1.10
  - @wso2is/admin.application-templates.v1@1.0.43
  - @wso2is/admin.template-core.v1@1.0.43

## 2.25.6

### Patch Changes

- Updated dependencies [[`60c435a2288880cab85bcec41f84ab4f707fa101`](https://github.com/wso2/identity-apps/commit/60c435a2288880cab85bcec41f84ab4f707fa101)]:
  - @wso2is/i18n@2.5.27
  - @wso2is/admin.claims.v1@2.20.154
  - @wso2is/admin.core.v1@2.29.6
  - @wso2is/admin.extensions.v1@2.29.4
  - @wso2is/admin.server-configurations.v1@2.23.4
  - @wso2is/admin.users.v1@2.22.10
  - @wso2is/admin.authorization.v1@2.20.64
  - @wso2is/admin.branding.v1@2.21.10
  - @wso2is/admin.connections.v1@2.22.10
  - @wso2is/admin.console-settings.v1@2.20.154
  - @wso2is/admin.identity-providers.v1@2.21.84
  - @wso2is/admin.impersonation.v1@1.1.96
  - @wso2is/admin.login-flow.ai.v1@2.21.10
  - @wso2is/admin.oidc-scopes.v1@2.20.154
  - @wso2is/admin.organizations.v1@2.21.47
  - @wso2is/admin.roles.v2@2.21.21
  - @wso2is/admin.secrets.v1@2.20.154
  - @wso2is/admin.userstores.v1@2.20.154
  - @wso2is/admin.wsfed-configuration.v1@2.20.154
  - @wso2is/admin.api-resources.v2@2.20.154
  - @wso2is/admin.application-templates.v1@1.0.42
  - @wso2is/admin.authentication-flow-builder.v1@2.20.154
  - @wso2is/admin.feature-gate.v1@1.0.10
  - @wso2is/admin.template-core.v1@1.0.42

## 2.25.5

### Patch Changes

- [#6860](https://github.com/wso2/identity-apps/pull/6860) [`1cb81cec3954eb14d1e294bed089782c0b8fe3b7`](https://github.com/wso2/identity-apps/commit/1cb81cec3954eb14d1e294bed089782c0b8fe3b7) Thanks [@Achintha444](https://github.com/Achintha444)! - Changed icons in the "Applications" sections to oxygen-ui

- Updated dependencies [[`22dcbbe1383cfdb1b388f3f02e51ccc0dab653dd`](https://github.com/wso2/identity-apps/commit/22dcbbe1383cfdb1b388f3f02e51ccc0dab653dd), [`1cb81cec3954eb14d1e294bed089782c0b8fe3b7`](https://github.com/wso2/identity-apps/commit/1cb81cec3954eb14d1e294bed089782c0b8fe3b7), [`9484f943790ef9dd8e78655de266d8bfc8c4dcbf`](https://github.com/wso2/identity-apps/commit/9484f943790ef9dd8e78655de266d8bfc8c4dcbf)]:
  - @wso2is/admin.extensions.v1@2.29.3
  - @wso2is/react-components@2.4.8
  - @wso2is/admin.connections.v1@2.22.9
  - @wso2is/admin.authentication-flow-builder.v1@2.20.153
  - @wso2is/admin.branding.v1@2.21.9
  - @wso2is/admin.claims.v1@2.20.153
  - @wso2is/admin.console-settings.v1@2.20.153
  - @wso2is/admin.core.v1@2.29.5
  - @wso2is/admin.identity-providers.v1@2.21.83
  - @wso2is/admin.organizations.v1@2.21.46
  - @wso2is/admin.roles.v2@2.21.20
  - @wso2is/admin.server-configurations.v1@2.23.3
  - @wso2is/admin.users.v1@2.22.9
  - @wso2is/admin.userstores.v1@2.20.153
  - @wso2is/admin.authorization.v1@2.20.63
  - @wso2is/admin.impersonation.v1@1.1.95
  - @wso2is/admin.login-flow.ai.v1@2.21.9
  - @wso2is/admin.oidc-scopes.v1@2.20.153
  - @wso2is/admin.secrets.v1@2.20.153
  - @wso2is/admin.wsfed-configuration.v1@2.20.153
  - @wso2is/admin.api-resources.v2@2.20.153
  - @wso2is/form@2.1.9
  - @wso2is/admin.application-templates.v1@1.0.41
  - @wso2is/admin.feature-gate.v1@1.0.9
  - @wso2is/admin.template-core.v1@1.0.41

## 2.25.4

### Patch Changes

- [#6856](https://github.com/wso2/identity-apps/pull/6856) [`e8b882b2c9837535e53ac032a77bbc4e6a776e13`](https://github.com/wso2/identity-apps/commit/e8b882b2c9837535e53ac032a77bbc4e6a776e13) Thanks [@Achintha444](https://github.com/Achintha444)! - Change filter icon to `HorizontalBarsFilterIcon` and change the search icon to `MagnifyingGlassIcon` in the advanced search

- Updated dependencies [[`e8b882b2c9837535e53ac032a77bbc4e6a776e13`](https://github.com/wso2/identity-apps/commit/e8b882b2c9837535e53ac032a77bbc4e6a776e13)]:
  - @wso2is/admin.authentication-flow-builder.v1@2.20.152
  - @wso2is/admin.server-configurations.v1@2.23.2
  - @wso2is/admin.wsfed-configuration.v1@2.20.152
  - @wso2is/admin.identity-providers.v1@2.21.82
  - @wso2is/admin.console-settings.v1@2.20.152
  - @wso2is/admin.api-resources.v2@2.20.152
  - @wso2is/admin.authorization.v1@2.20.62
  - @wso2is/admin.impersonation.v1@1.1.94
  - @wso2is/admin.login-flow.ai.v1@2.21.8
  - @wso2is/admin.organizations.v1@2.21.45
  - @wso2is/admin.connections.v1@2.22.8
  - @wso2is/admin.oidc-scopes.v1@2.20.152
  - @wso2is/admin.extensions.v1@2.29.2
  - @wso2is/admin.userstores.v1@2.20.152
  - @wso2is/admin.branding.v1@2.21.8
  - @wso2is/admin.secrets.v1@2.20.152
  - @wso2is/admin.claims.v1@2.20.152
  - @wso2is/react-components@2.4.7
  - @wso2is/admin.roles.v2@2.21.19
  - @wso2is/admin.users.v1@2.22.8
  - @wso2is/admin.core.v1@2.29.4
  - @wso2is/admin.feature-gate.v1@1.0.8
  - @wso2is/admin.application-templates.v1@1.0.40
  - @wso2is/form@2.1.8
  - @wso2is/admin.template-core.v1@1.0.40

## 2.25.3

### Patch Changes

- [#6849](https://github.com/wso2/identity-apps/pull/6849) [`bc295dd68271816535f575e7c27ddae8d3d2f2b4`](https://github.com/wso2/identity-apps/commit/bc295dd68271816535f575e7c27ddae8d3d2f2b4) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Add beta label for application branding

- Updated dependencies [[`bc295dd68271816535f575e7c27ddae8d3d2f2b4`](https://github.com/wso2/identity-apps/commit/bc295dd68271816535f575e7c27ddae8d3d2f2b4)]:
  - @wso2is/admin.branding.v1@2.21.7
  - @wso2is/admin.application-templates.v1@1.0.39
  - @wso2is/admin.authentication-flow-builder.v1@2.20.151
  - @wso2is/admin.connections.v1@2.22.7
  - @wso2is/admin.console-settings.v1@2.20.151
  - @wso2is/admin.core.v1@2.29.3
  - @wso2is/admin.extensions.v1@2.29.1
  - @wso2is/admin.identity-providers.v1@2.21.81
  - @wso2is/admin.login-flow.ai.v1@2.21.7
  - @wso2is/admin.oidc-scopes.v1@2.20.151
  - @wso2is/admin.organizations.v1@2.21.44
  - @wso2is/admin.roles.v2@2.21.18
  - @wso2is/admin.api-resources.v2@2.20.151
  - @wso2is/admin.claims.v1@2.20.151
  - @wso2is/admin.feature-gate.v1@1.0.7
  - @wso2is/admin.impersonation.v1@1.1.93
  - @wso2is/admin.secrets.v1@2.20.151
  - @wso2is/admin.server-configurations.v1@2.23.1
  - @wso2is/admin.template-core.v1@1.0.39
  - @wso2is/admin.users.v1@2.22.7
  - @wso2is/admin.userstores.v1@2.20.151
  - @wso2is/admin.wsfed-configuration.v1@2.20.151

## 2.25.2

### Patch Changes

- Updated dependencies [[`ca1acd66b5da706b2e2618a6d19a72dc8967d027`](https://github.com/wso2/identity-apps/commit/ca1acd66b5da706b2e2618a6d19a72dc8967d027)]:
  - @wso2is/admin.server-configurations.v1@2.23.0
  - @wso2is/admin.extensions.v1@2.29.0
  - @wso2is/i18n@2.5.26
  - @wso2is/admin.authentication-flow-builder.v1@2.20.150
  - @wso2is/admin.branding.v1@2.21.6
  - @wso2is/admin.claims.v1@2.20.150
  - @wso2is/admin.console-settings.v1@2.20.150
  - @wso2is/admin.core.v1@2.29.2
  - @wso2is/admin.identity-providers.v1@2.21.80
  - @wso2is/admin.impersonation.v1@1.1.92
  - @wso2is/admin.roles.v2@2.21.17
  - @wso2is/admin.users.v1@2.22.6
  - @wso2is/admin.connections.v1@2.22.6
  - @wso2is/admin.organizations.v1@2.21.43
  - @wso2is/admin.userstores.v1@2.20.150
  - @wso2is/admin.authorization.v1@2.20.61
  - @wso2is/admin.login-flow.ai.v1@2.21.6
  - @wso2is/admin.oidc-scopes.v1@2.20.150
  - @wso2is/admin.secrets.v1@2.20.150
  - @wso2is/admin.wsfed-configuration.v1@2.20.150
  - @wso2is/admin.application-templates.v1@1.0.38
  - @wso2is/admin.api-resources.v2@2.20.150
  - @wso2is/admin.feature-gate.v1@1.0.6
  - @wso2is/admin.template-core.v1@1.0.38

## 2.25.1

### Patch Changes

- Updated dependencies [[`47824646cba3146cf7e6561377ca4e6b293dbda8`](https://github.com/wso2/identity-apps/commit/47824646cba3146cf7e6561377ca4e6b293dbda8)]:
  - @wso2is/i18n@2.5.25
  - @wso2is/admin.authorization.v1@2.20.60
  - @wso2is/admin.branding.v1@2.21.5
  - @wso2is/admin.claims.v1@2.20.149
  - @wso2is/admin.connections.v1@2.22.5
  - @wso2is/admin.console-settings.v1@2.20.149
  - @wso2is/admin.core.v1@2.29.1
  - @wso2is/admin.extensions.v1@2.28.1
  - @wso2is/admin.identity-providers.v1@2.21.79
  - @wso2is/admin.impersonation.v1@1.1.91
  - @wso2is/admin.login-flow.ai.v1@2.21.5
  - @wso2is/admin.oidc-scopes.v1@2.20.149
  - @wso2is/admin.organizations.v1@2.21.42
  - @wso2is/admin.roles.v2@2.21.16
  - @wso2is/admin.secrets.v1@2.20.149
  - @wso2is/admin.server-configurations.v1@2.22.5
  - @wso2is/admin.users.v1@2.22.5
  - @wso2is/admin.userstores.v1@2.20.149
  - @wso2is/admin.wsfed-configuration.v1@2.20.149
  - @wso2is/admin.application-templates.v1@1.0.37
  - @wso2is/admin.authentication-flow-builder.v1@2.20.149
  - @wso2is/admin.api-resources.v2@2.20.149
  - @wso2is/admin.feature-gate.v1@1.0.5
  - @wso2is/admin.template-core.v1@1.0.37

## 2.25.0

### Minor Changes

- [#6838](https://github.com/wso2/identity-apps/pull/6838) [`6f5f708ed4a72a19e45d9f0c3a65f9486bd7166c`](https://github.com/wso2/identity-apps/commit/6f5f708ed4a72a19e45d9f0c3a65f9486bd7166c) Thanks [@brionmario](https://github.com/brionmario)! - Refactor SaaS My Account settings related code

### Patch Changes

- Updated dependencies [[`6f5f708ed4a72a19e45d9f0c3a65f9486bd7166c`](https://github.com/wso2/identity-apps/commit/6f5f708ed4a72a19e45d9f0c3a65f9486bd7166c)]:
  - @wso2is/admin.extensions.v1@2.28.0
  - @wso2is/admin.core.v1@2.29.0
  - @wso2is/admin.application-templates.v1@1.0.36
  - @wso2is/admin.authentication-flow-builder.v1@2.20.148
  - @wso2is/admin.connections.v1@2.22.4
  - @wso2is/admin.console-settings.v1@2.20.148
  - @wso2is/admin.identity-providers.v1@2.21.78
  - @wso2is/admin.login-flow.ai.v1@2.21.4
  - @wso2is/admin.oidc-scopes.v1@2.20.148
  - @wso2is/admin.organizations.v1@2.21.41
  - @wso2is/admin.roles.v2@2.21.15
  - @wso2is/admin.branding.v1@2.21.4
  - @wso2is/admin.claims.v1@2.20.148
  - @wso2is/admin.server-configurations.v1@2.22.4
  - @wso2is/admin.users.v1@2.22.4
  - @wso2is/admin.userstores.v1@2.20.148
  - @wso2is/admin.api-resources.v2@2.20.148
  - @wso2is/admin.feature-gate.v1@1.0.4
  - @wso2is/admin.impersonation.v1@1.1.90
  - @wso2is/admin.secrets.v1@2.20.148
  - @wso2is/admin.template-core.v1@1.0.36
  - @wso2is/admin.wsfed-configuration.v1@2.20.148

## 2.24.3

### Patch Changes

- Updated dependencies [[`f577960bd1b5f013d95de2888a17076d4134c7c8`](https://github.com/wso2/identity-apps/commit/f577960bd1b5f013d95de2888a17076d4134c7c8)]:
  - @wso2is/admin.extensions.v1@2.27.0
  - @wso2is/admin.authentication-flow-builder.v1@2.20.147
  - @wso2is/admin.branding.v1@2.21.3
  - @wso2is/admin.claims.v1@2.20.147
  - @wso2is/admin.connections.v1@2.22.3
  - @wso2is/admin.console-settings.v1@2.20.147
  - @wso2is/admin.core.v1@2.28.3
  - @wso2is/admin.identity-providers.v1@2.21.77
  - @wso2is/admin.organizations.v1@2.21.40
  - @wso2is/admin.roles.v2@2.21.14
  - @wso2is/admin.server-configurations.v1@2.22.3
  - @wso2is/admin.users.v1@2.22.3
  - @wso2is/admin.userstores.v1@2.20.147
  - @wso2is/admin.application-templates.v1@1.0.35
  - @wso2is/admin.login-flow.ai.v1@2.21.3
  - @wso2is/admin.oidc-scopes.v1@2.20.147
  - @wso2is/admin.api-resources.v2@2.20.147
  - @wso2is/admin.feature-gate.v1@1.0.3
  - @wso2is/admin.impersonation.v1@1.1.89
  - @wso2is/admin.secrets.v1@2.20.147
  - @wso2is/admin.template-core.v1@1.0.35
  - @wso2is/admin.wsfed-configuration.v1@2.20.147

## 2.24.2

### Patch Changes

- Updated dependencies [[`95468f500f9e7d82b1d62140888f64be52e0cd1f`](https://github.com/wso2/identity-apps/commit/95468f500f9e7d82b1d62140888f64be52e0cd1f)]:
  - @wso2is/admin.extensions.v1@2.26.0
  - @wso2is/admin.authentication-flow-builder.v1@2.20.146
  - @wso2is/admin.branding.v1@2.21.2
  - @wso2is/admin.claims.v1@2.20.146
  - @wso2is/admin.connections.v1@2.22.2
  - @wso2is/admin.console-settings.v1@2.20.146
  - @wso2is/admin.core.v1@2.28.2
  - @wso2is/admin.identity-providers.v1@2.21.76
  - @wso2is/admin.organizations.v1@2.21.39
  - @wso2is/admin.roles.v2@2.21.13
  - @wso2is/admin.server-configurations.v1@2.22.2
  - @wso2is/admin.users.v1@2.22.2
  - @wso2is/admin.userstores.v1@2.20.146
  - @wso2is/admin.application-templates.v1@1.0.34
  - @wso2is/admin.login-flow.ai.v1@2.21.2
  - @wso2is/admin.oidc-scopes.v1@2.20.146
  - @wso2is/admin.api-resources.v2@2.20.146
  - @wso2is/admin.feature-gate.v1@1.0.2
  - @wso2is/admin.impersonation.v1@1.1.88
  - @wso2is/admin.secrets.v1@2.20.146
  - @wso2is/admin.template-core.v1@1.0.34
  - @wso2is/admin.wsfed-configuration.v1@2.20.146

## 2.24.1

### Patch Changes

- [#6837](https://github.com/wso2/identity-apps/pull/6837) [`c28c89ff852ec2b4aa28da4c4dce123b54f87d61`](https://github.com/wso2/identity-apps/commit/c28c89ff852ec2b4aa28da4c4dce123b54f87d61) Thanks [@NipuniBhagya](https://github.com/NipuniBhagya)! - Restrict second-factor authenticators in the initial step of the login flow

- Updated dependencies [[`c28c89ff852ec2b4aa28da4c4dce123b54f87d61`](https://github.com/wso2/identity-apps/commit/c28c89ff852ec2b4aa28da4c4dce123b54f87d61)]:
  - @wso2is/admin.authentication-flow-builder.v1@2.20.145
  - @wso2is/admin.connections.v1@2.22.1
  - @wso2is/admin.authorization.v1@2.20.59
  - @wso2is/admin.branding.v1@2.21.1
  - @wso2is/admin.claims.v1@2.20.145
  - @wso2is/admin.console-settings.v1@2.20.145
  - @wso2is/admin.extensions.v1@2.25.1
  - @wso2is/admin.identity-providers.v1@2.21.75
  - @wso2is/admin.impersonation.v1@1.1.87
  - @wso2is/admin.login-flow.ai.v1@2.21.1
  - @wso2is/admin.oidc-scopes.v1@2.20.145
  - @wso2is/admin.organizations.v1@2.21.38
  - @wso2is/admin.roles.v2@2.21.12
  - @wso2is/admin.secrets.v1@2.20.145
  - @wso2is/admin.server-configurations.v1@2.22.1
  - @wso2is/admin.users.v1@2.22.1
  - @wso2is/admin.userstores.v1@2.20.145
  - @wso2is/admin.wsfed-configuration.v1@2.20.145
  - @wso2is/react-components@2.4.6
  - @wso2is/admin.application-templates.v1@1.0.33
  - @wso2is/admin.core.v1@2.28.1
  - @wso2is/admin.feature-gate.v1@1.0.1
  - @wso2is/admin.api-resources.v2@2.20.145
  - @wso2is/form@2.1.7
  - @wso2is/admin.template-core.v1@1.0.33

## 2.24.0

### Minor Changes

- [#6817](https://github.com/wso2/identity-apps/pull/6817) [`862d20ae987422010ba53b3825f86a8ba5685910`](https://github.com/wso2/identity-apps/commit/862d20ae987422010ba53b3825f86a8ba5685910) Thanks [@brionmario](https://github.com/brionmario)! - Separate out `admin.feature-gate.v1` feature

### Patch Changes

- Updated dependencies [[`862d20ae987422010ba53b3825f86a8ba5685910`](https://github.com/wso2/identity-apps/commit/862d20ae987422010ba53b3825f86a8ba5685910), [`862d20ae987422010ba53b3825f86a8ba5685910`](https://github.com/wso2/identity-apps/commit/862d20ae987422010ba53b3825f86a8ba5685910)]:
  - @wso2is/admin.branding.v1@2.21.0
  - @wso2is/admin.connections.v1@2.22.0
  - @wso2is/admin.core.v1@2.28.0
  - @wso2is/admin.extensions.v1@2.25.0
  - @wso2is/admin.login-flow.ai.v1@2.21.0
  - @wso2is/admin.server-configurations.v1@2.22.0
  - @wso2is/admin.users.v1@2.22.0
  - @wso2is/admin.feature-gate.v1@1.0.0
  - @wso2is/admin.application-templates.v1@1.0.32
  - @wso2is/admin.authentication-flow-builder.v1@2.20.144
  - @wso2is/admin.console-settings.v1@2.20.144
  - @wso2is/admin.identity-providers.v1@2.21.74
  - @wso2is/admin.oidc-scopes.v1@2.20.144
  - @wso2is/admin.organizations.v1@2.21.37
  - @wso2is/admin.roles.v2@2.21.11
  - @wso2is/admin.api-resources.v2@2.20.144
  - @wso2is/admin.claims.v1@2.20.144
  - @wso2is/admin.impersonation.v1@1.1.86
  - @wso2is/admin.secrets.v1@2.20.144
  - @wso2is/admin.template-core.v1@1.0.32
  - @wso2is/admin.userstores.v1@2.20.144
  - @wso2is/admin.wsfed-configuration.v1@2.20.144

## 2.23.31

### Patch Changes

- Updated dependencies [[`47a7d939097403b8374324515efa7a5e52977ecc`](https://github.com/wso2/identity-apps/commit/47a7d939097403b8374324515efa7a5e52977ecc), [`8c2203a5dcdb6d6603d0bc2a4942c8e3e811eb8f`](https://github.com/wso2/identity-apps/commit/8c2203a5dcdb6d6603d0bc2a4942c8e3e811eb8f), [`8edd6ef505273008851f1b98d7c6db2b45407a54`](https://github.com/wso2/identity-apps/commit/8edd6ef505273008851f1b98d7c6db2b45407a54), [`2c5971f384ca9fce857cb74162759b2b785658cb`](https://github.com/wso2/identity-apps/commit/2c5971f384ca9fce857cb74162759b2b785658cb)]:
  - @wso2is/core@2.0.61
  - @wso2is/admin.users.v1@2.21.15
  - @wso2is/admin.extensions.v1@2.24.16
  - @wso2is/admin.api-resources.v2@2.20.143
  - @wso2is/admin.authentication-flow-builder.v1@2.20.143
  - @wso2is/admin.authorization.v1@2.20.58
  - @wso2is/admin.branding.v1@2.20.143
  - @wso2is/admin.claims.v1@2.20.143
  - @wso2is/admin.connections.v1@2.21.73
  - @wso2is/admin.console-settings.v1@2.20.143
  - @wso2is/admin.core.v1@2.27.13
  - @wso2is/admin.identity-providers.v1@2.21.73
  - @wso2is/admin.impersonation.v1@1.1.85
  - @wso2is/admin.login-flow.ai.v1@2.20.143
  - @wso2is/admin.oidc-scopes.v1@2.20.143
  - @wso2is/admin.organizations.v1@2.21.36
  - @wso2is/admin.roles.v2@2.21.10
  - @wso2is/admin.secrets.v1@2.20.143
  - @wso2is/admin.server-configurations.v1@2.21.85
  - @wso2is/admin.template-core.v1@1.0.31
  - @wso2is/admin.userstores.v1@2.20.143
  - @wso2is/admin.wsfed-configuration.v1@2.20.143
  - @wso2is/access-control@3.0.21
  - @wso2is/form@2.1.6
  - @wso2is/forms@2.0.51
  - @wso2is/i18n@2.5.24
  - @wso2is/react-components@2.4.5
  - @wso2is/admin.application-templates.v1@1.0.31

## 2.23.30

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.27.12
  - @wso2is/admin.extensions.v1@2.24.15
  - @wso2is/admin.organizations.v1@2.21.35
  - @wso2is/admin.roles.v2@2.21.9
  - @wso2is/admin.users.v1@2.21.14
  - @wso2is/admin.authorization.v1@2.20.57
  - @wso2is/admin.branding.v1@2.20.142
  - @wso2is/admin.claims.v1@2.20.142
  - @wso2is/admin.connections.v1@2.21.72
  - @wso2is/admin.console-settings.v1@2.20.142
  - @wso2is/admin.identity-providers.v1@2.21.72
  - @wso2is/admin.impersonation.v1@1.1.84
  - @wso2is/admin.login-flow.ai.v1@2.20.142
  - @wso2is/admin.oidc-scopes.v1@2.20.142
  - @wso2is/admin.secrets.v1@2.20.142
  - @wso2is/admin.server-configurations.v1@2.21.84
  - @wso2is/admin.userstores.v1@2.20.142
  - @wso2is/admin.wsfed-configuration.v1@2.20.142
  - @wso2is/react-components@2.4.4
  - @wso2is/admin.api-resources.v2@2.20.142
  - @wso2is/admin.application-templates.v1@1.0.30
  - @wso2is/admin.authentication-flow-builder.v1@2.20.142
  - @wso2is/admin.template-core.v1@1.0.30
  - @wso2is/form@2.1.5

## 2.23.29

### Patch Changes

- [#6823](https://github.com/wso2/identity-apps/pull/6823) [`c90b19b00c409c3f3e448db397f937ddb1640a45`](https://github.com/wso2/identity-apps/commit/c90b19b00c409c3f3e448db397f937ddb1640a45) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Fix the issue with hidden fields in the sub-organization application general tab

- Updated dependencies []:
  - @wso2is/admin.application-templates.v1@1.0.29
  - @wso2is/admin.authentication-flow-builder.v1@2.20.141
  - @wso2is/admin.connections.v1@2.21.71
  - @wso2is/admin.console-settings.v1@2.20.141
  - @wso2is/admin.core.v1@2.27.11
  - @wso2is/admin.extensions.v1@2.24.14
  - @wso2is/admin.identity-providers.v1@2.21.71
  - @wso2is/admin.login-flow.ai.v1@2.20.141
  - @wso2is/admin.oidc-scopes.v1@2.20.141
  - @wso2is/admin.organizations.v1@2.21.34
  - @wso2is/admin.roles.v2@2.21.8
  - @wso2is/admin.api-resources.v2@2.20.141
  - @wso2is/admin.branding.v1@2.20.141
  - @wso2is/admin.claims.v1@2.20.141
  - @wso2is/admin.impersonation.v1@1.1.83
  - @wso2is/admin.secrets.v1@2.20.141
  - @wso2is/admin.server-configurations.v1@2.21.83
  - @wso2is/admin.template-core.v1@1.0.29
  - @wso2is/admin.users.v1@2.21.13
  - @wso2is/admin.userstores.v1@2.20.141
  - @wso2is/admin.wsfed-configuration.v1@2.20.141

## 2.23.28

### Patch Changes

- [#6822](https://github.com/wso2/identity-apps/pull/6822) [`93b7a97b335a22b7a6ffc3b476051e96946951a9`](https://github.com/wso2/identity-apps/commit/93b7a97b335a22b7a6ffc3b476051e96946951a9) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Fix the issue where the sub-organization application edit section lands on the login-flow tab

* [#6820](https://github.com/wso2/identity-apps/pull/6820) [`24189079ee5159ad4b312a15f0a1d4f3b99e34f8`](https://github.com/wso2/identity-apps/commit/24189079ee5159ad4b312a15f0a1d4f3b99e34f8) Thanks [@shashimalcse](https://github.com/shashimalcse)! - Bump oxygen ui version

* Updated dependencies [[`24189079ee5159ad4b312a15f0a1d4f3b99e34f8`](https://github.com/wso2/identity-apps/commit/24189079ee5159ad4b312a15f0a1d4f3b99e34f8)]:
  - @wso2is/admin.authentication-flow-builder.v1@2.20.140
  - @wso2is/admin.server-configurations.v1@2.21.82
  - @wso2is/admin.wsfed-configuration.v1@2.20.140
  - @wso2is/admin.identity-providers.v1@2.21.70
  - @wso2is/admin.console-settings.v1@2.20.140
  - @wso2is/admin.api-resources.v2@2.20.140
  - @wso2is/admin.authorization.v1@2.20.56
  - @wso2is/admin.impersonation.v1@1.1.82
  - @wso2is/admin.login-flow.ai.v1@2.20.140
  - @wso2is/admin.organizations.v1@2.21.33
  - @wso2is/admin.connections.v1@2.21.70
  - @wso2is/admin.oidc-scopes.v1@2.20.140
  - @wso2is/admin.extensions.v1@2.24.13
  - @wso2is/admin.userstores.v1@2.20.140
  - @wso2is/admin.branding.v1@2.20.140
  - @wso2is/admin.secrets.v1@2.20.140
  - @wso2is/admin.claims.v1@2.20.140
  - @wso2is/react-components@2.4.3
  - @wso2is/admin.roles.v2@2.21.7
  - @wso2is/admin.users.v1@2.21.12
  - @wso2is/admin.application-templates.v1@1.0.28
  - @wso2is/admin.core.v1@2.27.10
  - @wso2is/form@2.1.4
  - @wso2is/admin.template-core.v1@1.0.28

## 2.23.27

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.27.9
  - @wso2is/admin.extensions.v1@2.24.12
  - @wso2is/admin.organizations.v1@2.21.32
  - @wso2is/admin.roles.v2@2.21.6
  - @wso2is/admin.users.v1@2.21.11
  - @wso2is/admin.api-resources.v2@2.20.139
  - @wso2is/admin.application-templates.v1@1.0.27
  - @wso2is/admin.authentication-flow-builder.v1@2.20.139
  - @wso2is/admin.branding.v1@2.20.139
  - @wso2is/admin.claims.v1@2.20.139
  - @wso2is/admin.connections.v1@2.21.69
  - @wso2is/admin.console-settings.v1@2.20.139
  - @wso2is/admin.identity-providers.v1@2.21.69
  - @wso2is/admin.impersonation.v1@1.1.81
  - @wso2is/admin.login-flow.ai.v1@2.20.139
  - @wso2is/admin.oidc-scopes.v1@2.20.139
  - @wso2is/admin.secrets.v1@2.20.139
  - @wso2is/admin.server-configurations.v1@2.21.81
  - @wso2is/admin.template-core.v1@1.0.27
  - @wso2is/admin.userstores.v1@2.20.139
  - @wso2is/admin.wsfed-configuration.v1@2.20.139

## 2.23.26

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.27.8
  - @wso2is/admin.extensions.v1@2.24.11
  - @wso2is/admin.organizations.v1@2.21.31
  - @wso2is/admin.roles.v2@2.21.5
  - @wso2is/admin.users.v1@2.21.10
  - @wso2is/admin.api-resources.v2@2.20.138
  - @wso2is/admin.application-templates.v1@1.0.26
  - @wso2is/admin.authentication-flow-builder.v1@2.20.138
  - @wso2is/admin.branding.v1@2.20.138
  - @wso2is/admin.claims.v1@2.20.138
  - @wso2is/admin.connections.v1@2.21.68
  - @wso2is/admin.console-settings.v1@2.20.138
  - @wso2is/admin.identity-providers.v1@2.21.68
  - @wso2is/admin.impersonation.v1@1.1.80
  - @wso2is/admin.login-flow.ai.v1@2.20.138
  - @wso2is/admin.oidc-scopes.v1@2.20.138
  - @wso2is/admin.secrets.v1@2.20.138
  - @wso2is/admin.server-configurations.v1@2.21.80
  - @wso2is/admin.template-core.v1@1.0.26
  - @wso2is/admin.userstores.v1@2.20.138
  - @wso2is/admin.wsfed-configuration.v1@2.20.138

## 2.23.25

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.27.7
  - @wso2is/admin.api-resources.v2@2.20.137
  - @wso2is/admin.application-templates.v1@1.0.25
  - @wso2is/admin.authentication-flow-builder.v1@2.20.137
  - @wso2is/admin.branding.v1@2.20.137
  - @wso2is/admin.claims.v1@2.20.137
  - @wso2is/admin.connections.v1@2.21.67
  - @wso2is/admin.console-settings.v1@2.20.137
  - @wso2is/admin.extensions.v1@2.24.10
  - @wso2is/admin.identity-providers.v1@2.21.67
  - @wso2is/admin.impersonation.v1@1.1.79
  - @wso2is/admin.login-flow.ai.v1@2.20.137
  - @wso2is/admin.oidc-scopes.v1@2.20.137
  - @wso2is/admin.organizations.v1@2.21.30
  - @wso2is/admin.roles.v2@2.21.4
  - @wso2is/admin.secrets.v1@2.20.137
  - @wso2is/admin.server-configurations.v1@2.21.79
  - @wso2is/admin.template-core.v1@1.0.25
  - @wso2is/admin.users.v1@2.21.9
  - @wso2is/admin.userstores.v1@2.20.137
  - @wso2is/admin.wsfed-configuration.v1@2.20.137

## 2.23.24

### Patch Changes

- [#6782](https://github.com/wso2/identity-apps/pull/6782) [`1d8f2a9b051645e69100e76bf49b452fc0ff0f8e`](https://github.com/wso2/identity-apps/commit/1d8f2a9b051645e69100e76bf49b452fc0ff0f8e) Thanks [@KaveeshaPiumini](https://github.com/KaveeshaPiumini)! - Enable capability to override advanced settings tab of an application.

- Updated dependencies [[`1d8f2a9b051645e69100e76bf49b452fc0ff0f8e`](https://github.com/wso2/identity-apps/commit/1d8f2a9b051645e69100e76bf49b452fc0ff0f8e)]:
  - @wso2is/admin.extensions.v1@2.24.9
  - @wso2is/admin.application-templates.v1@1.0.24
  - @wso2is/admin.authentication-flow-builder.v1@2.20.136
  - @wso2is/admin.connections.v1@2.21.66
  - @wso2is/admin.console-settings.v1@2.20.136
  - @wso2is/admin.core.v1@2.27.6
  - @wso2is/admin.identity-providers.v1@2.21.66
  - @wso2is/admin.login-flow.ai.v1@2.20.136
  - @wso2is/admin.oidc-scopes.v1@2.20.136
  - @wso2is/admin.organizations.v1@2.21.29
  - @wso2is/admin.roles.v2@2.21.3
  - @wso2is/admin.branding.v1@2.20.136
  - @wso2is/admin.claims.v1@2.20.136
  - @wso2is/admin.server-configurations.v1@2.21.78
  - @wso2is/admin.users.v1@2.21.8
  - @wso2is/admin.userstores.v1@2.20.136
  - @wso2is/admin.api-resources.v2@2.20.136
  - @wso2is/admin.impersonation.v1@1.1.78
  - @wso2is/admin.secrets.v1@2.20.136
  - @wso2is/admin.template-core.v1@1.0.24
  - @wso2is/admin.wsfed-configuration.v1@2.20.136

## 2.23.23

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.extensions.v1@2.24.8
  - @wso2is/admin.roles.v2@2.21.2
  - @wso2is/admin.core.v1@2.27.5
  - @wso2is/admin.authentication-flow-builder.v1@2.20.135
  - @wso2is/admin.branding.v1@2.20.135
  - @wso2is/admin.claims.v1@2.20.135
  - @wso2is/admin.connections.v1@2.21.65
  - @wso2is/admin.console-settings.v1@2.20.135
  - @wso2is/admin.identity-providers.v1@2.21.65
  - @wso2is/admin.organizations.v1@2.21.28
  - @wso2is/admin.server-configurations.v1@2.21.77
  - @wso2is/admin.users.v1@2.21.7
  - @wso2is/admin.userstores.v1@2.20.135
  - @wso2is/admin.api-resources.v2@2.20.135
  - @wso2is/admin.application-templates.v1@1.0.23
  - @wso2is/admin.impersonation.v1@1.1.77
  - @wso2is/admin.login-flow.ai.v1@2.20.135
  - @wso2is/admin.oidc-scopes.v1@2.20.135
  - @wso2is/admin.secrets.v1@2.20.135
  - @wso2is/admin.template-core.v1@1.0.23
  - @wso2is/admin.wsfed-configuration.v1@2.20.135

## 2.23.22

### Patch Changes

- Updated dependencies [[`b2af4ec80a8e2d58b82ef855636ef4fb51d442b5`](https://github.com/wso2/identity-apps/commit/b2af4ec80a8e2d58b82ef855636ef4fb51d442b5)]:
  - @wso2is/admin.extensions.v1@2.24.7
  - @wso2is/admin.authentication-flow-builder.v1@2.20.134
  - @wso2is/admin.branding.v1@2.20.134
  - @wso2is/admin.claims.v1@2.20.134
  - @wso2is/admin.connections.v1@2.21.64
  - @wso2is/admin.console-settings.v1@2.20.134
  - @wso2is/admin.core.v1@2.27.4
  - @wso2is/admin.identity-providers.v1@2.21.64
  - @wso2is/admin.organizations.v1@2.21.27
  - @wso2is/admin.roles.v2@2.21.1
  - @wso2is/admin.server-configurations.v1@2.21.76
  - @wso2is/admin.users.v1@2.21.6
  - @wso2is/admin.userstores.v1@2.20.134
  - @wso2is/admin.application-templates.v1@1.0.22
  - @wso2is/admin.login-flow.ai.v1@2.20.134
  - @wso2is/admin.oidc-scopes.v1@2.20.134
  - @wso2is/admin.api-resources.v2@2.20.134
  - @wso2is/admin.impersonation.v1@1.1.76
  - @wso2is/admin.secrets.v1@2.20.134
  - @wso2is/admin.template-core.v1@1.0.22
  - @wso2is/admin.wsfed-configuration.v1@2.20.134

## 2.23.21

### Patch Changes

- Updated dependencies [[`7f46b3c3677d7650b18871f76cfa66e4c9bff685`](https://github.com/wso2/identity-apps/commit/7f46b3c3677d7650b18871f76cfa66e4c9bff685)]:
  - @wso2is/admin.roles.v2@2.21.0
  - @wso2is/admin.core.v1@2.27.3
  - @wso2is/admin.connections.v1@2.21.63
  - @wso2is/admin.console-settings.v1@2.20.133
  - @wso2is/admin.extensions.v1@2.24.6
  - @wso2is/admin.identity-providers.v1@2.21.63
  - @wso2is/admin.organizations.v1@2.21.26
  - @wso2is/admin.users.v1@2.21.5
  - @wso2is/admin.api-resources.v2@2.20.133
  - @wso2is/admin.application-templates.v1@1.0.21
  - @wso2is/admin.authentication-flow-builder.v1@2.20.133
  - @wso2is/admin.branding.v1@2.20.133
  - @wso2is/admin.claims.v1@2.20.133
  - @wso2is/admin.impersonation.v1@1.1.75
  - @wso2is/admin.login-flow.ai.v1@2.20.133
  - @wso2is/admin.oidc-scopes.v1@2.20.133
  - @wso2is/admin.secrets.v1@2.20.133
  - @wso2is/admin.server-configurations.v1@2.21.75
  - @wso2is/admin.template-core.v1@1.0.21
  - @wso2is/admin.userstores.v1@2.20.133
  - @wso2is/admin.wsfed-configuration.v1@2.20.133

## 2.23.20

### Patch Changes

- Updated dependencies [[`8c688ec9a38cbc0d65759b4c3a3aa05a44142ad1`](https://github.com/wso2/identity-apps/commit/8c688ec9a38cbc0d65759b4c3a3aa05a44142ad1)]:
  - @wso2is/admin.application-templates.v1@1.0.20
  - @wso2is/admin.core.v1@2.27.2
  - @wso2is/admin.authentication-flow-builder.v1@2.20.132
  - @wso2is/admin.connections.v1@2.21.62
  - @wso2is/admin.console-settings.v1@2.20.132
  - @wso2is/admin.extensions.v1@2.24.5
  - @wso2is/admin.identity-providers.v1@2.21.62
  - @wso2is/admin.login-flow.ai.v1@2.20.132
  - @wso2is/admin.oidc-scopes.v1@2.20.132
  - @wso2is/admin.organizations.v1@2.21.25
  - @wso2is/admin.roles.v2@2.20.132
  - @wso2is/admin.api-resources.v2@2.20.132
  - @wso2is/admin.branding.v1@2.20.132
  - @wso2is/admin.claims.v1@2.20.132
  - @wso2is/admin.impersonation.v1@1.1.74
  - @wso2is/admin.secrets.v1@2.20.132
  - @wso2is/admin.server-configurations.v1@2.21.74
  - @wso2is/admin.template-core.v1@1.0.20
  - @wso2is/admin.users.v1@2.21.4
  - @wso2is/admin.userstores.v1@2.20.132
  - @wso2is/admin.wsfed-configuration.v1@2.20.132

## 2.23.19

### Patch Changes

- Updated dependencies [[`087a548e2f5c4565b6da489ff1632154c566772f`](https://github.com/wso2/identity-apps/commit/087a548e2f5c4565b6da489ff1632154c566772f)]:
  - @wso2is/admin.users.v1@2.21.3
  - @wso2is/i18n@2.5.23
  - @wso2is/admin.claims.v1@2.20.131
  - @wso2is/admin.console-settings.v1@2.20.131
  - @wso2is/admin.core.v1@2.27.1
  - @wso2is/admin.extensions.v1@2.24.4
  - @wso2is/admin.organizations.v1@2.21.24
  - @wso2is/admin.roles.v2@2.20.131
  - @wso2is/admin.server-configurations.v1@2.21.73
  - @wso2is/admin.authorization.v1@2.20.55
  - @wso2is/admin.branding.v1@2.20.131
  - @wso2is/admin.connections.v1@2.21.61
  - @wso2is/admin.identity-providers.v1@2.21.61
  - @wso2is/admin.impersonation.v1@1.1.73
  - @wso2is/admin.login-flow.ai.v1@2.20.131
  - @wso2is/admin.oidc-scopes.v1@2.20.131
  - @wso2is/admin.secrets.v1@2.20.131
  - @wso2is/admin.userstores.v1@2.20.131
  - @wso2is/admin.wsfed-configuration.v1@2.20.131
  - @wso2is/admin.application-templates.v1@1.0.19
  - @wso2is/admin.authentication-flow-builder.v1@2.20.131
  - @wso2is/admin.api-resources.v2@2.20.131
  - @wso2is/admin.template-core.v1@1.0.19

## 2.23.18

### Patch Changes

- Updated dependencies [[`6fd5b32c01294438785c9f6ac9ad15ad310036f8`](https://github.com/wso2/identity-apps/commit/6fd5b32c01294438785c9f6ac9ad15ad310036f8)]:
  - @wso2is/admin.core.v1@2.27.0
  - @wso2is/admin.api-resources.v2@2.20.130
  - @wso2is/admin.application-templates.v1@1.0.18
  - @wso2is/admin.authentication-flow-builder.v1@2.20.130
  - @wso2is/admin.branding.v1@2.20.130
  - @wso2is/admin.claims.v1@2.20.130
  - @wso2is/admin.connections.v1@2.21.60
  - @wso2is/admin.console-settings.v1@2.20.130
  - @wso2is/admin.extensions.v1@2.24.3
  - @wso2is/admin.identity-providers.v1@2.21.60
  - @wso2is/admin.impersonation.v1@1.1.72
  - @wso2is/admin.login-flow.ai.v1@2.20.130
  - @wso2is/admin.oidc-scopes.v1@2.20.130
  - @wso2is/admin.organizations.v1@2.21.23
  - @wso2is/admin.roles.v2@2.20.130
  - @wso2is/admin.secrets.v1@2.20.130
  - @wso2is/admin.server-configurations.v1@2.21.72
  - @wso2is/admin.template-core.v1@1.0.18
  - @wso2is/admin.users.v1@2.21.2
  - @wso2is/admin.userstores.v1@2.20.130
  - @wso2is/admin.wsfed-configuration.v1@2.20.130

## 2.23.17

### Patch Changes

- Updated dependencies [[`c35e28e3d811841b3bc4762486b80c255e82a54e`](https://github.com/wso2/identity-apps/commit/c35e28e3d811841b3bc4762486b80c255e82a54e)]:
  - @wso2is/admin.users.v1@2.21.1
  - @wso2is/admin.core.v1@2.26.1
  - @wso2is/i18n@2.5.22
  - @wso2is/admin.extensions.v1@2.24.2
  - @wso2is/admin.organizations.v1@2.21.22
  - @wso2is/admin.roles.v2@2.20.129
  - @wso2is/admin.claims.v1@2.20.129
  - @wso2is/admin.console-settings.v1@2.20.129
  - @wso2is/admin.server-configurations.v1@2.21.71
  - @wso2is/admin.api-resources.v2@2.20.129
  - @wso2is/admin.application-templates.v1@1.0.17
  - @wso2is/admin.authentication-flow-builder.v1@2.20.129
  - @wso2is/admin.branding.v1@2.20.129
  - @wso2is/admin.connections.v1@2.21.59
  - @wso2is/admin.identity-providers.v1@2.21.59
  - @wso2is/admin.impersonation.v1@1.1.71
  - @wso2is/admin.login-flow.ai.v1@2.20.129
  - @wso2is/admin.oidc-scopes.v1@2.20.129
  - @wso2is/admin.secrets.v1@2.20.129
  - @wso2is/admin.template-core.v1@1.0.17
  - @wso2is/admin.userstores.v1@2.20.129
  - @wso2is/admin.wsfed-configuration.v1@2.20.129
  - @wso2is/admin.authorization.v1@2.20.54

## 2.23.16

### Patch Changes

- Updated dependencies [[`b7ba328bd2a29881c5cbb06b9d3bc8968c5b3da2`](https://github.com/wso2/identity-apps/commit/b7ba328bd2a29881c5cbb06b9d3bc8968c5b3da2)]:
  - @wso2is/admin.users.v1@2.21.0
  - @wso2is/admin.core.v1@2.26.0
  - @wso2is/admin.extensions.v1@2.24.1
  - @wso2is/admin.organizations.v1@2.21.21
  - @wso2is/admin.claims.v1@2.20.128
  - @wso2is/admin.console-settings.v1@2.20.128
  - @wso2is/admin.roles.v2@2.20.128
  - @wso2is/admin.server-configurations.v1@2.21.70
  - @wso2is/admin.api-resources.v2@2.20.128
  - @wso2is/admin.application-templates.v1@1.0.16
  - @wso2is/admin.authentication-flow-builder.v1@2.20.128
  - @wso2is/admin.branding.v1@2.20.128
  - @wso2is/admin.connections.v1@2.21.58
  - @wso2is/admin.identity-providers.v1@2.21.58
  - @wso2is/admin.impersonation.v1@1.1.70
  - @wso2is/admin.login-flow.ai.v1@2.20.128
  - @wso2is/admin.oidc-scopes.v1@2.20.128
  - @wso2is/admin.secrets.v1@2.20.128
  - @wso2is/admin.template-core.v1@1.0.16
  - @wso2is/admin.userstores.v1@2.20.128
  - @wso2is/admin.wsfed-configuration.v1@2.20.128

## 2.23.15

### Patch Changes

- Updated dependencies [[`0d0fcfee8dd4a48a69ae12690c9382b49bfd0f2a`](https://github.com/wso2/identity-apps/commit/0d0fcfee8dd4a48a69ae12690c9382b49bfd0f2a)]:
  - @wso2is/admin.extensions.v1@2.24.0
  - @wso2is/admin.core.v1@2.25.0
  - @wso2is/admin.authentication-flow-builder.v1@2.20.127
  - @wso2is/admin.branding.v1@2.20.127
  - @wso2is/admin.claims.v1@2.20.127
  - @wso2is/admin.connections.v1@2.21.57
  - @wso2is/admin.console-settings.v1@2.20.127
  - @wso2is/admin.identity-providers.v1@2.21.57
  - @wso2is/admin.organizations.v1@2.21.20
  - @wso2is/admin.roles.v2@2.20.127
  - @wso2is/admin.server-configurations.v1@2.21.69
  - @wso2is/admin.users.v1@2.20.127
  - @wso2is/admin.userstores.v1@2.20.127
  - @wso2is/admin.api-resources.v2@2.20.127
  - @wso2is/admin.application-templates.v1@1.0.15
  - @wso2is/admin.impersonation.v1@1.1.69
  - @wso2is/admin.login-flow.ai.v1@2.20.127
  - @wso2is/admin.oidc-scopes.v1@2.20.127
  - @wso2is/admin.secrets.v1@2.20.127
  - @wso2is/admin.template-core.v1@1.0.15
  - @wso2is/admin.wsfed-configuration.v1@2.20.127
  - @wso2is/admin.authorization.v1@2.20.53
  - @wso2is/react-components@2.4.2
  - @wso2is/form@2.1.3

## 2.23.14

### Patch Changes

- Updated dependencies [[`6f69a172c082afc6b7485dccff089835141ac567`](https://github.com/wso2/identity-apps/commit/6f69a172c082afc6b7485dccff089835141ac567)]:
  - @wso2is/admin.users.v1@2.20.126
  - @wso2is/admin.claims.v1@2.20.126
  - @wso2is/admin.console-settings.v1@2.20.126
  - @wso2is/admin.core.v1@2.24.19
  - @wso2is/admin.extensions.v1@2.23.1
  - @wso2is/admin.organizations.v1@2.21.19
  - @wso2is/admin.roles.v2@2.20.126
  - @wso2is/admin.server-configurations.v1@2.21.68
  - @wso2is/admin.application-templates.v1@1.0.14
  - @wso2is/admin.authentication-flow-builder.v1@2.20.126
  - @wso2is/admin.connections.v1@2.21.56
  - @wso2is/admin.identity-providers.v1@2.21.56
  - @wso2is/admin.login-flow.ai.v1@2.20.126
  - @wso2is/admin.oidc-scopes.v1@2.20.126
  - @wso2is/admin.api-resources.v2@2.20.126
  - @wso2is/admin.branding.v1@2.20.126
  - @wso2is/admin.impersonation.v1@1.1.68
  - @wso2is/admin.secrets.v1@2.20.126
  - @wso2is/admin.template-core.v1@1.0.14
  - @wso2is/admin.userstores.v1@2.20.126
  - @wso2is/admin.wsfed-configuration.v1@2.20.126

## 2.23.13

### Patch Changes

- Updated dependencies [[`c29b2f1a11930a4ddf06d5f91828122139df0891`](https://github.com/wso2/identity-apps/commit/c29b2f1a11930a4ddf06d5f91828122139df0891)]:
  - @wso2is/admin.extensions.v1@2.23.0
  - @wso2is/admin.authentication-flow-builder.v1@2.20.125
  - @wso2is/admin.branding.v1@2.20.125
  - @wso2is/admin.claims.v1@2.20.125
  - @wso2is/admin.connections.v1@2.21.55
  - @wso2is/admin.console-settings.v1@2.20.125
  - @wso2is/admin.core.v1@2.24.18
  - @wso2is/admin.identity-providers.v1@2.21.55
  - @wso2is/admin.organizations.v1@2.21.18
  - @wso2is/admin.roles.v2@2.20.125
  - @wso2is/admin.server-configurations.v1@2.21.67
  - @wso2is/admin.users.v1@2.20.125
  - @wso2is/admin.userstores.v1@2.20.125
  - @wso2is/admin.application-templates.v1@1.0.13
  - @wso2is/admin.login-flow.ai.v1@2.20.125
  - @wso2is/admin.oidc-scopes.v1@2.20.125
  - @wso2is/admin.api-resources.v2@2.20.125
  - @wso2is/admin.impersonation.v1@1.1.67
  - @wso2is/admin.secrets.v1@2.20.125
  - @wso2is/admin.template-core.v1@1.0.13
  - @wso2is/admin.wsfed-configuration.v1@2.20.125

## 2.23.12

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.24.17
  - @wso2is/admin.api-resources.v2@2.20.124
  - @wso2is/admin.application-templates.v1@1.0.12
  - @wso2is/admin.authentication-flow-builder.v1@2.20.124
  - @wso2is/admin.branding.v1@2.20.124
  - @wso2is/admin.claims.v1@2.20.124
  - @wso2is/admin.connections.v1@2.21.54
  - @wso2is/admin.console-settings.v1@2.20.124
  - @wso2is/admin.extensions.v1@2.22.12
  - @wso2is/admin.identity-providers.v1@2.21.54
  - @wso2is/admin.impersonation.v1@1.1.66
  - @wso2is/admin.login-flow.ai.v1@2.20.124
  - @wso2is/admin.oidc-scopes.v1@2.20.124
  - @wso2is/admin.organizations.v1@2.21.17
  - @wso2is/admin.roles.v2@2.20.124
  - @wso2is/admin.secrets.v1@2.20.124
  - @wso2is/admin.server-configurations.v1@2.21.66
  - @wso2is/admin.template-core.v1@1.0.12
  - @wso2is/admin.users.v1@2.20.124
  - @wso2is/admin.userstores.v1@2.20.124
  - @wso2is/admin.wsfed-configuration.v1@2.20.124

## 2.23.11

### Patch Changes

- Updated dependencies [[`6349ffa59c542b1be0304aabad766455fceabf25`](https://github.com/wso2/identity-apps/commit/6349ffa59c542b1be0304aabad766455fceabf25)]:
  - @wso2is/i18n@2.5.21
  - @wso2is/admin.core.v1@2.24.16
  - @wso2is/admin.authorization.v1@2.20.52
  - @wso2is/admin.branding.v1@2.20.123
  - @wso2is/admin.claims.v1@2.20.123
  - @wso2is/admin.connections.v1@2.21.53
  - @wso2is/admin.console-settings.v1@2.20.123
  - @wso2is/admin.extensions.v1@2.22.11
  - @wso2is/admin.identity-providers.v1@2.21.53
  - @wso2is/admin.impersonation.v1@1.1.65
  - @wso2is/admin.login-flow.ai.v1@2.20.123
  - @wso2is/admin.oidc-scopes.v1@2.20.123
  - @wso2is/admin.organizations.v1@2.21.16
  - @wso2is/admin.roles.v2@2.20.123
  - @wso2is/admin.secrets.v1@2.20.123
  - @wso2is/admin.server-configurations.v1@2.21.65
  - @wso2is/admin.users.v1@2.20.123
  - @wso2is/admin.userstores.v1@2.20.123
  - @wso2is/admin.wsfed-configuration.v1@2.20.123
  - @wso2is/admin.api-resources.v2@2.20.123
  - @wso2is/admin.application-templates.v1@1.0.11
  - @wso2is/admin.authentication-flow-builder.v1@2.20.123
  - @wso2is/admin.template-core.v1@1.0.11

## 2.23.10

### Patch Changes

- Updated dependencies [[`ec3fae95750df6503d6d6286c4e700e3b66cd18f`](https://github.com/wso2/identity-apps/commit/ec3fae95750df6503d6d6286c4e700e3b66cd18f)]:
  - @wso2is/admin.core.v1@2.24.15
  - @wso2is/i18n@2.5.20
  - @wso2is/admin.api-resources.v2@2.20.122
  - @wso2is/admin.application-templates.v1@1.0.10
  - @wso2is/admin.authentication-flow-builder.v1@2.20.122
  - @wso2is/admin.branding.v1@2.20.122
  - @wso2is/admin.claims.v1@2.20.122
  - @wso2is/admin.connections.v1@2.21.52
  - @wso2is/admin.console-settings.v1@2.20.122
  - @wso2is/admin.extensions.v1@2.22.10
  - @wso2is/admin.identity-providers.v1@2.21.52
  - @wso2is/admin.impersonation.v1@1.1.64
  - @wso2is/admin.login-flow.ai.v1@2.20.122
  - @wso2is/admin.oidc-scopes.v1@2.20.122
  - @wso2is/admin.organizations.v1@2.21.15
  - @wso2is/admin.roles.v2@2.20.122
  - @wso2is/admin.secrets.v1@2.20.122
  - @wso2is/admin.server-configurations.v1@2.21.64
  - @wso2is/admin.template-core.v1@1.0.10
  - @wso2is/admin.users.v1@2.20.122
  - @wso2is/admin.userstores.v1@2.20.122
  - @wso2is/admin.wsfed-configuration.v1@2.20.122
  - @wso2is/admin.authorization.v1@2.20.51

## 2.23.9

### Patch Changes

- [#6765](https://github.com/wso2/identity-apps/pull/6765) [`790818d7544cf65cfcdcef685aad276ba8ed2b59`](https://github.com/wso2/identity-apps/commit/790818d7544cf65cfcdcef685aad276ba8ed2b59) Thanks [@brionmario](https://github.com/brionmario)! - Refactor `admin.extensions.v1/components/application`

- Updated dependencies []:
  - @wso2is/admin.application-templates.v1@1.0.9
  - @wso2is/admin.authentication-flow-builder.v1@2.20.121
  - @wso2is/admin.connections.v1@2.21.51
  - @wso2is/admin.console-settings.v1@2.20.121
  - @wso2is/admin.core.v1@2.24.14
  - @wso2is/admin.extensions.v1@2.22.9
  - @wso2is/admin.identity-providers.v1@2.21.51
  - @wso2is/admin.login-flow.ai.v1@2.20.121
  - @wso2is/admin.oidc-scopes.v1@2.20.121
  - @wso2is/admin.organizations.v1@2.21.14
  - @wso2is/admin.roles.v2@2.20.121
  - @wso2is/admin.api-resources.v2@2.20.121
  - @wso2is/admin.branding.v1@2.20.121
  - @wso2is/admin.claims.v1@2.20.121
  - @wso2is/admin.impersonation.v1@1.1.63
  - @wso2is/admin.secrets.v1@2.20.121
  - @wso2is/admin.server-configurations.v1@2.21.63
  - @wso2is/admin.template-core.v1@1.0.9
  - @wso2is/admin.users.v1@2.20.121
  - @wso2is/admin.userstores.v1@2.20.121
  - @wso2is/admin.wsfed-configuration.v1@2.20.121

## 2.23.8

### Patch Changes

- Updated dependencies [[`74e82b2f465d11c02969f7fef52f83a1956214b8`](https://github.com/wso2/identity-apps/commit/74e82b2f465d11c02969f7fef52f83a1956214b8)]:
  - @wso2is/admin.extensions.v1@2.22.8
  - @wso2is/admin.core.v1@2.24.13
  - @wso2is/i18n@2.5.19
  - @wso2is/admin.authentication-flow-builder.v1@2.20.120
  - @wso2is/admin.branding.v1@2.20.120
  - @wso2is/admin.claims.v1@2.20.120
  - @wso2is/admin.connections.v1@2.21.50
  - @wso2is/admin.console-settings.v1@2.20.120
  - @wso2is/admin.identity-providers.v1@2.21.50
  - @wso2is/admin.organizations.v1@2.21.13
  - @wso2is/admin.roles.v2@2.20.120
  - @wso2is/admin.server-configurations.v1@2.21.62
  - @wso2is/admin.users.v1@2.20.120
  - @wso2is/admin.userstores.v1@2.20.120
  - @wso2is/admin.api-resources.v2@2.20.120
  - @wso2is/admin.application-templates.v1@1.0.8
  - @wso2is/admin.impersonation.v1@1.1.62
  - @wso2is/admin.login-flow.ai.v1@2.20.120
  - @wso2is/admin.oidc-scopes.v1@2.20.120
  - @wso2is/admin.secrets.v1@2.20.120
  - @wso2is/admin.template-core.v1@1.0.8
  - @wso2is/admin.wsfed-configuration.v1@2.20.120
  - @wso2is/admin.authorization.v1@2.20.50

## 2.23.7

### Patch Changes

- [#6744](https://github.com/wso2/identity-apps/pull/6744) [`dec724ba75c4937cd84ec7afcd2ec0bc00058d2e`](https://github.com/wso2/identity-apps/commit/dec724ba75c4937cd84ec7afcd2ec0bc00058d2e) Thanks [@brionmario](https://github.com/brionmario)! - Refactor `admin.extensions.v1/components/application`

- Updated dependencies [[`dec724ba75c4937cd84ec7afcd2ec0bc00058d2e`](https://github.com/wso2/identity-apps/commit/dec724ba75c4937cd84ec7afcd2ec0bc00058d2e)]:
  - @wso2is/admin.extensions.v1@2.22.7
  - @wso2is/admin.roles.v2@2.20.119
  - @wso2is/admin.application-templates.v1@1.0.7
  - @wso2is/admin.authentication-flow-builder.v1@2.20.119
  - @wso2is/admin.connections.v1@2.21.49
  - @wso2is/admin.console-settings.v1@2.20.119
  - @wso2is/admin.core.v1@2.24.12
  - @wso2is/admin.identity-providers.v1@2.21.49
  - @wso2is/admin.login-flow.ai.v1@2.20.119
  - @wso2is/admin.oidc-scopes.v1@2.20.119
  - @wso2is/admin.organizations.v1@2.21.12
  - @wso2is/admin.branding.v1@2.20.119
  - @wso2is/admin.claims.v1@2.20.119
  - @wso2is/admin.server-configurations.v1@2.21.61
  - @wso2is/admin.users.v1@2.20.119
  - @wso2is/admin.userstores.v1@2.20.119
  - @wso2is/admin.authorization.v1@2.20.49
  - @wso2is/admin.impersonation.v1@1.1.61
  - @wso2is/admin.secrets.v1@2.20.119
  - @wso2is/admin.wsfed-configuration.v1@2.20.119
  - @wso2is/react-components@2.4.1
  - @wso2is/admin.api-resources.v2@2.20.119
  - @wso2is/admin.template-core.v1@1.0.7
  - @wso2is/form@2.1.2

## 2.23.6

### Patch Changes

- [#6761](https://github.com/wso2/identity-apps/pull/6761) [`e61f67bfb6f516f72b0e496a0a27fd781830f664`](https://github.com/wso2/identity-apps/commit/e61f67bfb6f516f72b0e496a0a27fd781830f664) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Fix the issue with application data loading state

- Updated dependencies []:
  - @wso2is/admin.application-templates.v1@1.0.6
  - @wso2is/admin.authentication-flow-builder.v1@2.20.118
  - @wso2is/admin.connections.v1@2.21.48
  - @wso2is/admin.console-settings.v1@2.20.118
  - @wso2is/admin.core.v1@2.24.11
  - @wso2is/admin.extensions.v1@2.22.6
  - @wso2is/admin.identity-providers.v1@2.21.48
  - @wso2is/admin.login-flow.ai.v1@2.20.118
  - @wso2is/admin.oidc-scopes.v1@2.20.118
  - @wso2is/admin.organizations.v1@2.21.11
  - @wso2is/admin.roles.v2@2.20.118
  - @wso2is/admin.api-resources.v2@2.20.118
  - @wso2is/admin.branding.v1@2.20.118
  - @wso2is/admin.claims.v1@2.20.118
  - @wso2is/admin.impersonation.v1@1.1.60
  - @wso2is/admin.secrets.v1@2.20.118
  - @wso2is/admin.server-configurations.v1@2.21.60
  - @wso2is/admin.template-core.v1@1.0.6
  - @wso2is/admin.userstores.v1@2.20.118
  - @wso2is/admin.wsfed-configuration.v1@2.20.118

## 2.23.5

### Patch Changes

- [#6755](https://github.com/wso2/identity-apps/pull/6755) [`f9b6d524b2049650a1dc7d81c8df0845f2a295a7`](https://github.com/wso2/identity-apps/commit/f9b6d524b2049650a1dc7d81c8df0845f2a295a7) Thanks [@savindi7](https://github.com/savindi7)! - Fix title size and remove email templates in App Branding.

- Updated dependencies [[`f9b6d524b2049650a1dc7d81c8df0845f2a295a7`](https://github.com/wso2/identity-apps/commit/f9b6d524b2049650a1dc7d81c8df0845f2a295a7), [`1669568cf17b4aa9dda387194bd38cdf32ac3212`](https://github.com/wso2/identity-apps/commit/1669568cf17b4aa9dda387194bd38cdf32ac3212)]:
  - @wso2is/admin.branding.v1@2.20.117
  - @wso2is/admin.organizations.v1@2.21.10
  - @wso2is/admin.extensions.v1@2.22.5
  - @wso2is/admin.claims.v1@2.20.117
  - @wso2is/admin.roles.v2@2.20.117
  - @wso2is/admin.application-templates.v1@1.0.5
  - @wso2is/admin.authentication-flow-builder.v1@2.20.117
  - @wso2is/admin.connections.v1@2.21.47
  - @wso2is/admin.console-settings.v1@2.20.117
  - @wso2is/admin.core.v1@2.24.10
  - @wso2is/admin.identity-providers.v1@2.21.47
  - @wso2is/admin.login-flow.ai.v1@2.20.117
  - @wso2is/admin.oidc-scopes.v1@2.20.117
  - @wso2is/admin.server-configurations.v1@2.21.59
  - @wso2is/admin.userstores.v1@2.20.117
  - @wso2is/admin.api-resources.v2@2.20.117
  - @wso2is/admin.impersonation.v1@1.1.59
  - @wso2is/admin.secrets.v1@2.20.117
  - @wso2is/admin.template-core.v1@1.0.5
  - @wso2is/admin.wsfed-configuration.v1@2.20.117

## 2.23.4

### Patch Changes

- [#6751](https://github.com/wso2/identity-apps/pull/6751) [`8d49cc893d99c65802efb5787ccb24deddc1eb2d`](https://github.com/wso2/identity-apps/commit/8d49cc893d99c65802efb5787ccb24deddc1eb2d) Thanks [@ImalshaG](https://github.com/ImalshaG)! - Fix trusted app configs getting cleared issue

- Updated dependencies [[`0513c0bef2a5e0149555e0912c05b34c03471e15`](https://github.com/wso2/identity-apps/commit/0513c0bef2a5e0149555e0912c05b34c03471e15)]:
  - @wso2is/admin.branding.v1@2.20.116
  - @wso2is/admin.application-templates.v1@1.0.4
  - @wso2is/admin.authentication-flow-builder.v1@2.20.116
  - @wso2is/admin.connections.v1@2.21.46
  - @wso2is/admin.console-settings.v1@2.20.116
  - @wso2is/admin.core.v1@2.24.9
  - @wso2is/admin.extensions.v1@2.22.4
  - @wso2is/admin.identity-providers.v1@2.21.46
  - @wso2is/admin.login-flow.ai.v1@2.20.116
  - @wso2is/admin.oidc-scopes.v1@2.20.116
  - @wso2is/admin.organizations.v1@2.21.9
  - @wso2is/admin.roles.v2@2.20.116
  - @wso2is/admin.api-resources.v2@2.20.116
  - @wso2is/admin.claims.v1@2.20.116
  - @wso2is/admin.impersonation.v1@1.1.58
  - @wso2is/admin.secrets.v1@2.20.116
  - @wso2is/admin.server-configurations.v1@2.21.58
  - @wso2is/admin.template-core.v1@1.0.4
  - @wso2is/admin.userstores.v1@2.20.116
  - @wso2is/admin.wsfed-configuration.v1@2.20.116

## 2.23.3

### Patch Changes

- Updated dependencies [[`1281af1dca7078ba22cbab3323b281e84b80a3d7`](https://github.com/wso2/identity-apps/commit/1281af1dca7078ba22cbab3323b281e84b80a3d7)]:
  - @wso2is/admin.impersonation.v1@1.1.57
  - @wso2is/admin.extensions.v1@2.22.3
  - @wso2is/admin.core.v1@2.24.8
  - @wso2is/admin.authentication-flow-builder.v1@2.20.115
  - @wso2is/admin.branding.v1@2.20.115
  - @wso2is/admin.claims.v1@2.20.115
  - @wso2is/admin.connections.v1@2.21.45
  - @wso2is/admin.console-settings.v1@2.20.115
  - @wso2is/admin.identity-providers.v1@2.21.45
  - @wso2is/admin.organizations.v1@2.21.8
  - @wso2is/admin.roles.v2@2.20.115
  - @wso2is/admin.server-configurations.v1@2.21.57
  - @wso2is/admin.userstores.v1@2.20.115
  - @wso2is/admin.application-templates.v1@1.0.3
  - @wso2is/admin.login-flow.ai.v1@2.20.115
  - @wso2is/admin.oidc-scopes.v1@2.20.115
  - @wso2is/admin.api-resources.v2@2.20.115
  - @wso2is/admin.secrets.v1@2.20.115
  - @wso2is/admin.template-core.v1@1.0.3
  - @wso2is/admin.wsfed-configuration.v1@2.20.115

## 2.23.2

### Patch Changes

- Updated dependencies [[`327e4a7a1462e5529d53fb63bf7247d9ec40d043`](https://github.com/wso2/identity-apps/commit/327e4a7a1462e5529d53fb63bf7247d9ec40d043)]:
  - @wso2is/admin.extensions.v1@2.22.2
  - @wso2is/admin.authentication-flow-builder.v1@2.20.114
  - @wso2is/admin.branding.v1@2.20.114
  - @wso2is/admin.claims.v1@2.20.114
  - @wso2is/admin.connections.v1@2.21.44
  - @wso2is/admin.console-settings.v1@2.20.114
  - @wso2is/admin.core.v1@2.24.7
  - @wso2is/admin.identity-providers.v1@2.21.44
  - @wso2is/admin.organizations.v1@2.21.7
  - @wso2is/admin.roles.v2@2.20.114
  - @wso2is/admin.server-configurations.v1@2.21.56
  - @wso2is/admin.userstores.v1@2.20.114
  - @wso2is/admin.application-templates.v1@1.0.2
  - @wso2is/admin.login-flow.ai.v1@2.20.114
  - @wso2is/admin.oidc-scopes.v1@2.20.114
  - @wso2is/admin.api-resources.v2@2.20.114
  - @wso2is/admin.impersonation.v1@1.1.56
  - @wso2is/admin.secrets.v1@2.20.114
  - @wso2is/admin.template-core.v1@1.0.2
  - @wso2is/admin.wsfed-configuration.v1@2.20.114

## 2.23.1

### Patch Changes

- Updated dependencies [[`d5b3f7c8d61759691a8fd6e271fbb145d39b68d3`](https://github.com/wso2/identity-apps/commit/d5b3f7c8d61759691a8fd6e271fbb145d39b68d3), [`d646c0baa3e0cdba239cc9fd8b4acf60ca336f84`](https://github.com/wso2/identity-apps/commit/d646c0baa3e0cdba239cc9fd8b4acf60ca336f84)]:
  - @wso2is/admin.core.v1@2.24.6
  - @wso2is/admin.extensions.v1@2.22.1
  - @wso2is/form@2.1.1
  - @wso2is/i18n@2.5.18
  - @wso2is/admin.api-resources.v2@2.20.113
  - @wso2is/admin.application-templates.v1@1.0.1
  - @wso2is/admin.authentication-flow-builder.v1@2.20.113
  - @wso2is/admin.branding.v1@2.20.113
  - @wso2is/admin.claims.v1@2.20.113
  - @wso2is/admin.connections.v1@2.21.43
  - @wso2is/admin.console-settings.v1@2.20.113
  - @wso2is/admin.identity-providers.v1@2.21.43
  - @wso2is/admin.impersonation.v1@1.1.55
  - @wso2is/admin.login-flow.ai.v1@2.20.113
  - @wso2is/admin.oidc-scopes.v1@2.20.113
  - @wso2is/admin.organizations.v1@2.21.6
  - @wso2is/admin.roles.v2@2.20.113
  - @wso2is/admin.secrets.v1@2.20.113
  - @wso2is/admin.server-configurations.v1@2.21.55
  - @wso2is/admin.template-core.v1@1.0.1
  - @wso2is/admin.userstores.v1@2.20.113
  - @wso2is/admin.wsfed-configuration.v1@2.20.113
  - @wso2is/admin.authorization.v1@2.20.48

## 2.23.0

### Minor Changes

- [#5896](https://github.com/wso2/identity-apps/pull/5896) [`00ee3fbc87f646c936fcda1534d75f9359ad03db`](https://github.com/wso2/identity-apps/commit/00ee3fbc87f646c936fcda1534d75f9359ad03db) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Update the application section to support SSO integration templates

### Patch Changes

- Updated dependencies [[`00ee3fbc87f646c936fcda1534d75f9359ad03db`](https://github.com/wso2/identity-apps/commit/00ee3fbc87f646c936fcda1534d75f9359ad03db), [`00ee3fbc87f646c936fcda1534d75f9359ad03db`](https://github.com/wso2/identity-apps/commit/00ee3fbc87f646c936fcda1534d75f9359ad03db), [`00ee3fbc87f646c936fcda1534d75f9359ad03db`](https://github.com/wso2/identity-apps/commit/00ee3fbc87f646c936fcda1534d75f9359ad03db), [`48e1d0d66298fe8cd0ae822d5dc85abfc64cb610`](https://github.com/wso2/identity-apps/commit/48e1d0d66298fe8cd0ae822d5dc85abfc64cb610), [`0677cb68e4985fc573836bb2050ce24b1ed4baac`](https://github.com/wso2/identity-apps/commit/0677cb68e4985fc573836bb2050ce24b1ed4baac)]:
  - @wso2is/admin.application-templates.v1@1.0.0
  - @wso2is/admin.template-core.v1@1.0.0
  - @wso2is/admin.connections.v1@2.21.42
  - @wso2is/admin.extensions.v1@2.22.0
  - @wso2is/admin.core.v1@2.24.5
  - @wso2is/i18n@2.5.17
  - @wso2is/react-components@2.4.0
  - @wso2is/form@2.1.0
  - @wso2is/admin.organizations.v1@2.21.5
  - @wso2is/admin.authentication-flow-builder.v1@2.20.112
  - @wso2is/admin.console-settings.v1@2.20.112
  - @wso2is/admin.identity-providers.v1@2.21.42
  - @wso2is/admin.login-flow.ai.v1@2.20.112
  - @wso2is/admin.oidc-scopes.v1@2.20.112
  - @wso2is/admin.roles.v2@2.20.112
  - @wso2is/admin.branding.v1@2.20.112
  - @wso2is/admin.claims.v1@2.20.112
  - @wso2is/admin.server-configurations.v1@2.21.54
  - @wso2is/admin.userstores.v1@2.20.112
  - @wso2is/admin.api-resources.v2@2.20.112
  - @wso2is/admin.impersonation.v1@1.1.54
  - @wso2is/admin.secrets.v1@2.20.112
  - @wso2is/admin.wsfed-configuration.v1@2.20.112
  - @wso2is/admin.authorization.v1@2.20.47

## 2.22.41

### Patch Changes

- Updated dependencies [[`f708548a9cf9846788ba620264f57f5298e76c96`](https://github.com/wso2/identity-apps/commit/f708548a9cf9846788ba620264f57f5298e76c96)]:
  - @wso2is/admin.organizations.v1@2.21.4
  - @wso2is/admin.authentication-flow-builder.v1@2.20.111
  - @wso2is/admin.branding.v1@2.20.111
  - @wso2is/admin.connections.v1@2.21.41
  - @wso2is/admin.console-settings.v1@2.20.111
  - @wso2is/admin.core.v1@2.24.4
  - @wso2is/admin.extensions.v1@2.21.81
  - @wso2is/admin.identity-providers.v1@2.21.41
  - @wso2is/admin.login-flow.ai.v1@2.20.111
  - @wso2is/admin.roles.v2@2.20.111
  - @wso2is/admin.oidc-scopes.v1@2.20.111
  - @wso2is/admin.api-resources.v2@2.20.111
  - @wso2is/admin.claims.v1@2.20.111
  - @wso2is/admin.impersonation.v1@1.1.53
  - @wso2is/admin.secrets.v1@2.20.111
  - @wso2is/admin.server-configurations.v1@2.21.53
  - @wso2is/admin.userstores.v1@2.20.111
  - @wso2is/admin.wsfed-configuration.v1@2.20.111

## 2.22.40

### Patch Changes

- [#6725](https://github.com/wso2/identity-apps/pull/6725) [`19af0c45fd8fb2c5255b3486ef192710851d11a7`](https://github.com/wso2/identity-apps/commit/19af0c45fd8fb2c5255b3486ef192710851d11a7) Thanks [@brionmario](https://github.com/brionmario)! - Refactor `admin.extensions.v1`

- Updated dependencies [[`19af0c45fd8fb2c5255b3486ef192710851d11a7`](https://github.com/wso2/identity-apps/commit/19af0c45fd8fb2c5255b3486ef192710851d11a7), [`6da9bb307f8b0168777a7d8ea44f67619c99d493`](https://github.com/wso2/identity-apps/commit/6da9bb307f8b0168777a7d8ea44f67619c99d493)]:
  - @wso2is/admin.connections.v1@2.21.40
  - @wso2is/admin.extensions.v1@2.21.80
  - @wso2is/react-components@2.3.1
  - @wso2is/admin.authentication-flow-builder.v1@2.20.110
  - @wso2is/admin.console-settings.v1@2.20.110
  - @wso2is/admin.core.v1@2.24.3
  - @wso2is/admin.identity-providers.v1@2.21.40
  - @wso2is/admin.login-flow.ai.v1@2.20.110
  - @wso2is/admin.oidc-scopes.v1@2.20.110
  - @wso2is/admin.organizations.v1@2.21.3
  - @wso2is/admin.roles.v2@2.20.110
  - @wso2is/admin.branding.v1@2.20.110
  - @wso2is/admin.claims.v1@2.20.110
  - @wso2is/admin.server-configurations.v1@2.21.52
  - @wso2is/admin.userstores.v1@2.20.110
  - @wso2is/admin.api-resources.v2@2.20.110
  - @wso2is/admin.authorization.v1@2.20.46
  - @wso2is/admin.impersonation.v1@1.1.52
  - @wso2is/admin.secrets.v1@2.20.110
  - @wso2is/admin.wsfed-configuration.v1@2.20.110
  - @wso2is/form@2.0.93

## 2.22.39

### Patch Changes

- Updated dependencies [[`21b2c8b62090ab72135c91a531af8d34af1d8101`](https://github.com/wso2/identity-apps/commit/21b2c8b62090ab72135c91a531af8d34af1d8101)]:
  - @wso2is/admin.core.v1@2.24.2
  - @wso2is/admin.api-resources.v2@2.20.109
  - @wso2is/admin.authentication-flow-builder.v1@2.20.109
  - @wso2is/admin.branding.v1@2.20.109
  - @wso2is/admin.claims.v1@2.20.109
  - @wso2is/admin.connections.v1@2.21.39
  - @wso2is/admin.console-settings.v1@2.20.109
  - @wso2is/admin.extensions.v1@2.21.79
  - @wso2is/admin.identity-providers.v1@2.21.39
  - @wso2is/admin.impersonation.v1@1.1.51
  - @wso2is/admin.login-flow.ai.v1@2.20.109
  - @wso2is/admin.oidc-scopes.v1@2.20.109
  - @wso2is/admin.organizations.v1@2.21.2
  - @wso2is/admin.roles.v2@2.20.109
  - @wso2is/admin.secrets.v1@2.20.109
  - @wso2is/admin.server-configurations.v1@2.21.51
  - @wso2is/admin.userstores.v1@2.20.109
  - @wso2is/admin.wsfed-configuration.v1@2.20.109

## 2.22.38

### Patch Changes

- Updated dependencies [[`ee25d3569594bd821d04cf18f6fc283622913d31`](https://github.com/wso2/identity-apps/commit/ee25d3569594bd821d04cf18f6fc283622913d31)]:
  - @wso2is/admin.organizations.v1@2.21.1
  - @wso2is/admin.authentication-flow-builder.v1@2.20.108
  - @wso2is/admin.branding.v1@2.20.108
  - @wso2is/admin.connections.v1@2.21.38
  - @wso2is/admin.console-settings.v1@2.20.108
  - @wso2is/admin.core.v1@2.24.1
  - @wso2is/admin.extensions.v1@2.21.78
  - @wso2is/admin.identity-providers.v1@2.21.38
  - @wso2is/admin.login-flow.ai.v1@2.20.108
  - @wso2is/admin.roles.v2@2.20.108
  - @wso2is/admin.oidc-scopes.v1@2.20.108
  - @wso2is/admin.api-resources.v2@2.20.108
  - @wso2is/admin.claims.v1@2.20.108
  - @wso2is/admin.impersonation.v1@1.1.50
  - @wso2is/admin.secrets.v1@2.20.108
  - @wso2is/admin.server-configurations.v1@2.21.50
  - @wso2is/admin.userstores.v1@2.20.108
  - @wso2is/admin.wsfed-configuration.v1@2.20.108

## 2.22.37

### Patch Changes

- Updated dependencies [[`dc9ac2782b9faa497d06d376c1e1fcf63168ee85`](https://github.com/wso2/identity-apps/commit/dc9ac2782b9faa497d06d376c1e1fcf63168ee85)]:
  - @wso2is/admin.organizations.v1@2.21.0
  - @wso2is/react-components@2.3.0
  - @wso2is/admin.core.v1@2.24.0
  - @wso2is/i18n@2.5.16
  - @wso2is/admin.authentication-flow-builder.v1@2.20.107
  - @wso2is/admin.branding.v1@2.20.107
  - @wso2is/admin.connections.v1@2.21.37
  - @wso2is/admin.console-settings.v1@2.20.107
  - @wso2is/admin.extensions.v1@2.21.77
  - @wso2is/admin.identity-providers.v1@2.21.37
  - @wso2is/admin.login-flow.ai.v1@2.20.107
  - @wso2is/admin.roles.v2@2.20.107
  - @wso2is/admin.api-resources.v2@2.20.107
  - @wso2is/admin.authorization.v1@2.20.45
  - @wso2is/admin.claims.v1@2.20.107
  - @wso2is/admin.impersonation.v1@1.1.49
  - @wso2is/admin.oidc-scopes.v1@2.20.107
  - @wso2is/admin.secrets.v1@2.20.107
  - @wso2is/admin.server-configurations.v1@2.21.49
  - @wso2is/admin.userstores.v1@2.20.107
  - @wso2is/admin.wsfed-configuration.v1@2.20.107
  - @wso2is/form@2.0.92

## 2.22.36

### Patch Changes

- Updated dependencies [[`8d2e9fced7e60158fb1fcdc35ab09bf93271d3e6`](https://github.com/wso2/identity-apps/commit/8d2e9fced7e60158fb1fcdc35ab09bf93271d3e6)]:
  - @wso2is/react-components@2.2.32
  - @wso2is/admin.api-resources.v2@2.20.106
  - @wso2is/admin.authentication-flow-builder.v1@2.20.106
  - @wso2is/admin.authorization.v1@2.20.44
  - @wso2is/admin.branding.v1@2.20.106
  - @wso2is/admin.claims.v1@2.20.106
  - @wso2is/admin.connections.v1@2.21.36
  - @wso2is/admin.console-settings.v1@2.20.106
  - @wso2is/admin.core.v1@2.23.36
  - @wso2is/admin.extensions.v1@2.21.76
  - @wso2is/admin.identity-providers.v1@2.21.36
  - @wso2is/admin.impersonation.v1@1.1.48
  - @wso2is/admin.login-flow.ai.v1@2.20.106
  - @wso2is/admin.oidc-scopes.v1@2.20.106
  - @wso2is/admin.organizations.v1@2.20.106
  - @wso2is/admin.roles.v2@2.20.106
  - @wso2is/admin.secrets.v1@2.20.106
  - @wso2is/admin.server-configurations.v1@2.21.48
  - @wso2is/admin.userstores.v1@2.20.106
  - @wso2is/admin.wsfed-configuration.v1@2.20.106
  - @wso2is/form@2.0.91

## 2.22.35

### Patch Changes

- Updated dependencies [[`f814c6b981e11bbc2c98b04f8a123b54d087b82c`](https://github.com/wso2/identity-apps/commit/f814c6b981e11bbc2c98b04f8a123b54d087b82c)]:
  - @wso2is/admin.extensions.v1@2.21.75
  - @wso2is/admin.authentication-flow-builder.v1@2.20.105
  - @wso2is/admin.branding.v1@2.20.105
  - @wso2is/admin.claims.v1@2.20.105
  - @wso2is/admin.connections.v1@2.21.35
  - @wso2is/admin.console-settings.v1@2.20.105
  - @wso2is/admin.core.v1@2.23.35
  - @wso2is/admin.identity-providers.v1@2.21.35
  - @wso2is/admin.organizations.v1@2.20.105
  - @wso2is/admin.roles.v2@2.20.105
  - @wso2is/admin.server-configurations.v1@2.21.47
  - @wso2is/admin.userstores.v1@2.20.105
  - @wso2is/admin.login-flow.ai.v1@2.20.105
  - @wso2is/admin.oidc-scopes.v1@2.20.105
  - @wso2is/admin.api-resources.v2@2.20.105
  - @wso2is/admin.impersonation.v1@1.1.47
  - @wso2is/admin.secrets.v1@2.20.105
  - @wso2is/admin.wsfed-configuration.v1@2.20.105

## 2.22.34

### Patch Changes

- [#6699](https://github.com/wso2/identity-apps/pull/6699) [`7c7606bd87ec736bf9845c1e1b44e41abb717b7c`](https://github.com/wso2/identity-apps/commit/7c7606bd87ec736bf9845c1e1b44e41abb717b7c) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Restructure constants in connections feature

- Updated dependencies [[`64d1d40cf664987e22e18a3cd7983a5e845829f3`](https://github.com/wso2/identity-apps/commit/64d1d40cf664987e22e18a3cd7983a5e845829f3), [`7c7606bd87ec736bf9845c1e1b44e41abb717b7c`](https://github.com/wso2/identity-apps/commit/7c7606bd87ec736bf9845c1e1b44e41abb717b7c)]:
  - @wso2is/admin.organizations.v1@2.20.104
  - @wso2is/admin.extensions.v1@2.21.74
  - @wso2is/admin.claims.v1@2.20.104
  - @wso2is/react-components@2.2.31
  - @wso2is/admin.roles.v2@2.20.104
  - @wso2is/admin.authentication-flow-builder.v1@2.20.104
  - @wso2is/admin.identity-providers.v1@2.21.34
  - @wso2is/admin.console-settings.v1@2.20.104
  - @wso2is/admin.connections.v1@2.21.34
  - @wso2is/admin.branding.v1@2.20.104
  - @wso2is/admin.core.v1@2.23.34
  - @wso2is/admin.login-flow.ai.v1@2.20.104
  - @wso2is/admin.server-configurations.v1@2.21.46
  - @wso2is/admin.userstores.v1@2.20.104
  - @wso2is/admin.oidc-scopes.v1@2.20.104
  - @wso2is/admin.api-resources.v2@2.20.104
  - @wso2is/admin.authorization.v1@2.20.43
  - @wso2is/admin.impersonation.v1@1.1.46
  - @wso2is/admin.secrets.v1@2.20.104
  - @wso2is/admin.wsfed-configuration.v1@2.20.104
  - @wso2is/form@2.0.90

## 2.22.33

### Patch Changes

- Updated dependencies [[`b073a12775ff5acf9b2d8247e2e1b5d7bff24fd2`](https://github.com/wso2/identity-apps/commit/b073a12775ff5acf9b2d8247e2e1b5d7bff24fd2)]:
  - @wso2is/admin.extensions.v1@2.21.73
  - @wso2is/admin.authentication-flow-builder.v1@2.20.103
  - @wso2is/admin.branding.v1@2.20.103
  - @wso2is/admin.claims.v1@2.20.103
  - @wso2is/admin.connections.v1@2.21.33
  - @wso2is/admin.console-settings.v1@2.20.103
  - @wso2is/admin.core.v1@2.23.33
  - @wso2is/admin.identity-providers.v1@2.21.33
  - @wso2is/admin.organizations.v1@2.20.103
  - @wso2is/admin.roles.v2@2.20.103
  - @wso2is/admin.server-configurations.v1@2.21.45
  - @wso2is/admin.userstores.v1@2.20.103
  - @wso2is/admin.login-flow.ai.v1@2.20.103
  - @wso2is/admin.oidc-scopes.v1@2.20.103
  - @wso2is/admin.api-resources.v2@2.20.103
  - @wso2is/admin.impersonation.v1@1.1.45
  - @wso2is/admin.secrets.v1@2.20.103
  - @wso2is/admin.wsfed-configuration.v1@2.20.103

## 2.22.32

### Patch Changes

- [#6709](https://github.com/wso2/identity-apps/pull/6709) [`3520652d01ac8521d6685002a3c2135397580f86`](https://github.com/wso2/identity-apps/commit/3520652d01ac8521d6685002a3c2135397580f86) Thanks [@asha15](https://github.com/asha15)! - add disabledConfig support for hybrid flow config

- Updated dependencies []:
  - @wso2is/admin.authentication-flow-builder.v1@2.20.102
  - @wso2is/admin.connections.v1@2.21.32
  - @wso2is/admin.console-settings.v1@2.20.102
  - @wso2is/admin.core.v1@2.23.32
  - @wso2is/admin.extensions.v1@2.21.72
  - @wso2is/admin.identity-providers.v1@2.21.32
  - @wso2is/admin.login-flow.ai.v1@2.20.102
  - @wso2is/admin.oidc-scopes.v1@2.20.102
  - @wso2is/admin.organizations.v1@2.20.102
  - @wso2is/admin.roles.v2@2.20.102
  - @wso2is/admin.api-resources.v2@2.20.102
  - @wso2is/admin.branding.v1@2.20.102
  - @wso2is/admin.claims.v1@2.20.102
  - @wso2is/admin.impersonation.v1@1.1.44
  - @wso2is/admin.secrets.v1@2.20.102
  - @wso2is/admin.server-configurations.v1@2.21.44
  - @wso2is/admin.userstores.v1@2.20.102
  - @wso2is/admin.wsfed-configuration.v1@2.20.102

## 2.22.31

### Patch Changes

- [#6715](https://github.com/wso2/identity-apps/pull/6715) [`afeb344ddbc6a674f342893b3f8135977e52a468`](https://github.com/wso2/identity-apps/commit/afeb344ddbc6a674f342893b3f8135977e52a468) Thanks [@ashanthamara](https://github.com/ashanthamara)! - Bump oxygen ui version

- Updated dependencies [[`afeb344ddbc6a674f342893b3f8135977e52a468`](https://github.com/wso2/identity-apps/commit/afeb344ddbc6a674f342893b3f8135977e52a468)]:
  - @wso2is/admin.authentication-flow-builder.v1@2.20.101
  - @wso2is/admin.server-configurations.v1@2.21.43
  - @wso2is/admin.wsfed-configuration.v1@2.20.101
  - @wso2is/admin.identity-providers.v1@2.21.31
  - @wso2is/admin.console-settings.v1@2.20.101
  - @wso2is/admin.api-resources.v2@2.20.101
  - @wso2is/admin.authorization.v1@2.20.42
  - @wso2is/admin.impersonation.v1@1.1.43
  - @wso2is/admin.login-flow.ai.v1@2.20.101
  - @wso2is/admin.organizations.v1@2.20.101
  - @wso2is/admin.connections.v1@2.21.31
  - @wso2is/admin.oidc-scopes.v1@2.20.101
  - @wso2is/admin.extensions.v1@2.21.71
  - @wso2is/admin.userstores.v1@2.20.101
  - @wso2is/admin.branding.v1@2.20.101
  - @wso2is/admin.secrets.v1@2.20.101
  - @wso2is/admin.claims.v1@2.20.101
  - @wso2is/react-components@2.2.30
  - @wso2is/admin.roles.v2@2.20.101
  - @wso2is/admin.core.v1@2.23.31
  - @wso2is/form@2.0.89

## 2.22.30

### Patch Changes

- Updated dependencies [[`3533ef2c2cc693af44884f32e42e506d462704aa`](https://github.com/wso2/identity-apps/commit/3533ef2c2cc693af44884f32e42e506d462704aa)]:
  - @wso2is/admin.extensions.v1@2.21.70
  - @wso2is/admin.authentication-flow-builder.v1@2.20.100
  - @wso2is/admin.branding.v1@2.20.100
  - @wso2is/admin.claims.v1@2.20.100
  - @wso2is/admin.connections.v1@2.21.30
  - @wso2is/admin.console-settings.v1@2.20.100
  - @wso2is/admin.core.v1@2.23.30
  - @wso2is/admin.identity-providers.v1@2.21.30
  - @wso2is/admin.organizations.v1@2.20.100
  - @wso2is/admin.roles.v2@2.20.100
  - @wso2is/admin.server-configurations.v1@2.21.42
  - @wso2is/admin.userstores.v1@2.20.100
  - @wso2is/admin.login-flow.ai.v1@2.20.100
  - @wso2is/admin.oidc-scopes.v1@2.20.100
  - @wso2is/admin.api-resources.v2@2.20.100
  - @wso2is/admin.impersonation.v1@1.1.42
  - @wso2is/admin.secrets.v1@2.20.100
  - @wso2is/admin.wsfed-configuration.v1@2.20.100

## 2.22.29

### Patch Changes

- [#6706](https://github.com/wso2/identity-apps/pull/6706) [`1f7f75c007d4c8c562c0d72d29db6760f20a15e6`](https://github.com/wso2/identity-apps/commit/1f7f75c007d4c8c562c0d72d29db6760f20a15e6) Thanks [@Thumimku](https://github.com/Thumimku)! - Dynamically on/off Impersonation

- Updated dependencies [[`1f7f75c007d4c8c562c0d72d29db6760f20a15e6`](https://github.com/wso2/identity-apps/commit/1f7f75c007d4c8c562c0d72d29db6760f20a15e6)]:
  - @wso2is/admin.extensions.v1@2.21.69
  - @wso2is/admin.authentication-flow-builder.v1@2.20.99
  - @wso2is/admin.connections.v1@2.21.29
  - @wso2is/admin.console-settings.v1@2.20.99
  - @wso2is/admin.core.v1@2.23.29
  - @wso2is/admin.identity-providers.v1@2.21.29
  - @wso2is/admin.login-flow.ai.v1@2.20.99
  - @wso2is/admin.oidc-scopes.v1@2.20.99
  - @wso2is/admin.organizations.v1@2.20.99
  - @wso2is/admin.roles.v2@2.20.99
  - @wso2is/admin.branding.v1@2.20.99
  - @wso2is/admin.claims.v1@2.20.99
  - @wso2is/admin.server-configurations.v1@2.21.41
  - @wso2is/admin.userstores.v1@2.20.99
  - @wso2is/admin.api-resources.v2@2.20.99
  - @wso2is/admin.impersonation.v1@1.1.41
  - @wso2is/admin.secrets.v1@2.20.99
  - @wso2is/admin.wsfed-configuration.v1@2.20.99

## 2.22.28

### Patch Changes

- Updated dependencies [[`198c2432e6eacdc2bcf1bb9e7432ea7d700f7534`](https://github.com/wso2/identity-apps/commit/198c2432e6eacdc2bcf1bb9e7432ea7d700f7534)]:
  - @wso2is/react-components@2.2.29
  - @wso2is/admin.core.v1@2.23.28
  - @wso2is/admin.api-resources.v2@2.20.98
  - @wso2is/admin.authentication-flow-builder.v1@2.20.98
  - @wso2is/admin.authorization.v1@2.20.41
  - @wso2is/admin.branding.v1@2.20.98
  - @wso2is/admin.claims.v1@2.20.98
  - @wso2is/admin.connections.v1@2.21.28
  - @wso2is/admin.console-settings.v1@2.20.98
  - @wso2is/admin.extensions.v1@2.21.68
  - @wso2is/admin.identity-providers.v1@2.21.28
  - @wso2is/admin.impersonation.v1@1.1.40
  - @wso2is/admin.login-flow.ai.v1@2.20.98
  - @wso2is/admin.oidc-scopes.v1@2.20.98
  - @wso2is/admin.organizations.v1@2.20.98
  - @wso2is/admin.roles.v2@2.20.98
  - @wso2is/admin.secrets.v1@2.20.98
  - @wso2is/admin.server-configurations.v1@2.21.40
  - @wso2is/admin.userstores.v1@2.20.98
  - @wso2is/admin.wsfed-configuration.v1@2.20.98
  - @wso2is/form@2.0.88

## 2.22.27

### Patch Changes

- Updated dependencies [[`51f97383095dd3c797c596bb67027a35b92b15cf`](https://github.com/wso2/identity-apps/commit/51f97383095dd3c797c596bb67027a35b92b15cf)]:
  - @wso2is/admin.extensions.v1@2.21.67
  - @wso2is/admin.core.v1@2.23.27
  - @wso2is/admin.authentication-flow-builder.v1@2.20.97
  - @wso2is/admin.branding.v1@2.20.97
  - @wso2is/admin.claims.v1@2.20.97
  - @wso2is/admin.connections.v1@2.21.27
  - @wso2is/admin.console-settings.v1@2.20.97
  - @wso2is/admin.identity-providers.v1@2.21.27
  - @wso2is/admin.organizations.v1@2.20.97
  - @wso2is/admin.roles.v2@2.20.97
  - @wso2is/admin.server-configurations.v1@2.21.39
  - @wso2is/admin.userstores.v1@2.20.97
  - @wso2is/admin.api-resources.v2@2.20.97
  - @wso2is/admin.impersonation.v1@1.1.39
  - @wso2is/admin.login-flow.ai.v1@2.20.97
  - @wso2is/admin.oidc-scopes.v1@2.20.97
  - @wso2is/admin.secrets.v1@2.20.97
  - @wso2is/admin.wsfed-configuration.v1@2.20.97

## 2.22.26

### Patch Changes

- [#6679](https://github.com/wso2/identity-apps/pull/6679) [`40fee44a8d9ca90909c0470fe1b38b8a919318c5`](https://github.com/wso2/identity-apps/commit/40fee44a8d9ca90909c0470fe1b38b8a919318c5) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Cleanup authenticator constants in admin.identity-providers feature

- Updated dependencies [[`40fee44a8d9ca90909c0470fe1b38b8a919318c5`](https://github.com/wso2/identity-apps/commit/40fee44a8d9ca90909c0470fe1b38b8a919318c5)]:
  - @wso2is/admin.authentication-flow-builder.v1@2.20.96
  - @wso2is/admin.identity-providers.v1@2.21.26
  - @wso2is/admin.login-flow.ai.v1@2.20.96
  - @wso2is/admin.connections.v1@2.21.26
  - @wso2is/admin.extensions.v1@2.21.66
  - @wso2is/admin.console-settings.v1@2.20.96
  - @wso2is/admin.core.v1@2.23.26
  - @wso2is/admin.organizations.v1@2.20.96
  - @wso2is/admin.roles.v2@2.20.96
  - @wso2is/admin.server-configurations.v1@2.21.38
  - @wso2is/admin.oidc-scopes.v1@2.20.96
  - @wso2is/admin.branding.v1@2.20.96
  - @wso2is/admin.claims.v1@2.20.96
  - @wso2is/admin.userstores.v1@2.20.96
  - @wso2is/admin.api-resources.v2@2.20.96
  - @wso2is/admin.impersonation.v1@1.1.38
  - @wso2is/admin.secrets.v1@2.20.96
  - @wso2is/admin.wsfed-configuration.v1@2.20.96

## 2.22.25

### Patch Changes

- [#6689](https://github.com/wso2/identity-apps/pull/6689) [`8a642b219422f09a4be1d105bcf8521cd7957128`](https://github.com/wso2/identity-apps/commit/8a642b219422f09a4be1d105bcf8521cd7957128) Thanks [@NipuniBhagya](https://github.com/NipuniBhagya)! - Bump React SDK version

* [#6685](https://github.com/wso2/identity-apps/pull/6685) [`f1bd6dea60145fbd49e446c1b60b61ea0145e6ba`](https://github.com/wso2/identity-apps/commit/f1bd6dea60145fbd49e446c1b60b61ea0145e6ba) Thanks [@savindi7](https://github.com/savindi7)! - Fix issues related to My Account in Application branding.

* Updated dependencies [[`d9615827f6e7c2f087c1debdb377e02e66ac4e62`](https://github.com/wso2/identity-apps/commit/d9615827f6e7c2f087c1debdb377e02e66ac4e62), [`8a642b219422f09a4be1d105bcf8521cd7957128`](https://github.com/wso2/identity-apps/commit/8a642b219422f09a4be1d105bcf8521cd7957128), [`f1bd6dea60145fbd49e446c1b60b61ea0145e6ba`](https://github.com/wso2/identity-apps/commit/f1bd6dea60145fbd49e446c1b60b61ea0145e6ba)]:
  - @wso2is/admin.extensions.v1@2.21.65
  - @wso2is/admin.core.v1@2.23.25
  - @wso2is/admin.api-resources.v2@2.20.95
  - @wso2is/admin.authentication-flow-builder.v1@2.20.95
  - @wso2is/admin.authorization.v1@2.20.40
  - @wso2is/admin.branding.v1@2.20.95
  - @wso2is/admin.claims.v1@2.20.95
  - @wso2is/admin.connections.v1@2.21.25
  - @wso2is/admin.console-settings.v1@2.20.95
  - @wso2is/admin.identity-providers.v1@2.21.25
  - @wso2is/admin.impersonation.v1@1.1.37
  - @wso2is/admin.login-flow.ai.v1@2.20.95
  - @wso2is/admin.oidc-scopes.v1@2.20.95
  - @wso2is/admin.organizations.v1@2.20.95
  - @wso2is/admin.roles.v2@2.20.95
  - @wso2is/admin.secrets.v1@2.20.95
  - @wso2is/admin.server-configurations.v1@2.21.37
  - @wso2is/admin.userstores.v1@2.20.95
  - @wso2is/admin.wsfed-configuration.v1@2.20.95
  - @wso2is/react-components@2.2.28
  - @wso2is/form@2.0.87

## 2.22.24

### Patch Changes

- Updated dependencies [[`c835a430af9d39dfca7c7b04cff9f1bc571c21c6`](https://github.com/wso2/identity-apps/commit/c835a430af9d39dfca7c7b04cff9f1bc571c21c6)]:
  - @wso2is/admin.organizations.v1@2.20.94
  - @wso2is/admin.console-settings.v1@2.20.94
  - @wso2is/admin.core.v1@2.23.24
  - @wso2is/admin.extensions.v1@2.21.64
  - @wso2is/admin.authentication-flow-builder.v1@2.20.94
  - @wso2is/admin.branding.v1@2.20.94
  - @wso2is/admin.connections.v1@2.21.24
  - @wso2is/admin.identity-providers.v1@2.21.24
  - @wso2is/admin.login-flow.ai.v1@2.20.94
  - @wso2is/admin.roles.v2@2.20.94
  - @wso2is/admin.api-resources.v2@2.20.94
  - @wso2is/admin.claims.v1@2.20.94
  - @wso2is/admin.impersonation.v1@1.1.36
  - @wso2is/admin.oidc-scopes.v1@2.20.94
  - @wso2is/admin.secrets.v1@2.20.94
  - @wso2is/admin.server-configurations.v1@2.21.36
  - @wso2is/admin.userstores.v1@2.20.94
  - @wso2is/admin.wsfed-configuration.v1@2.20.94

## 2.22.23

### Patch Changes

- Updated dependencies [[`d742d26e18b04f96ec63d9bf54361a537402a3dc`](https://github.com/wso2/identity-apps/commit/d742d26e18b04f96ec63d9bf54361a537402a3dc)]:
  - @wso2is/admin.core.v1@2.23.23
  - @wso2is/admin.api-resources.v2@2.20.93
  - @wso2is/admin.authentication-flow-builder.v1@2.20.93
  - @wso2is/admin.branding.v1@2.20.93
  - @wso2is/admin.claims.v1@2.20.93
  - @wso2is/admin.connections.v1@2.21.23
  - @wso2is/admin.console-settings.v1@2.20.93
  - @wso2is/admin.extensions.v1@2.21.63
  - @wso2is/admin.identity-providers.v1@2.21.23
  - @wso2is/admin.impersonation.v1@1.1.35
  - @wso2is/admin.login-flow.ai.v1@2.20.93
  - @wso2is/admin.oidc-scopes.v1@2.20.93
  - @wso2is/admin.organizations.v1@2.20.93
  - @wso2is/admin.roles.v2@2.20.93
  - @wso2is/admin.secrets.v1@2.20.93
  - @wso2is/admin.server-configurations.v1@2.21.35
  - @wso2is/admin.userstores.v1@2.20.93
  - @wso2is/admin.wsfed-configuration.v1@2.20.93

## 2.22.22

### Patch Changes

- Updated dependencies [[`f30d2e0962fb1ee35063f9baf2f80490d6ff62e4`](https://github.com/wso2/identity-apps/commit/f30d2e0962fb1ee35063f9baf2f80490d6ff62e4)]:
  - @wso2is/admin.server-configurations.v1@2.21.34
  - @wso2is/admin.core.v1@2.23.22
  - @wso2is/admin.authentication-flow-builder.v1@2.20.92
  - @wso2is/admin.branding.v1@2.20.92
  - @wso2is/admin.claims.v1@2.20.92
  - @wso2is/admin.console-settings.v1@2.20.92
  - @wso2is/admin.extensions.v1@2.21.62
  - @wso2is/admin.identity-providers.v1@2.21.22
  - @wso2is/admin.impersonation.v1@1.1.34
  - @wso2is/admin.roles.v2@2.20.92
  - @wso2is/admin.api-resources.v2@2.20.92
  - @wso2is/admin.connections.v1@2.21.22
  - @wso2is/admin.login-flow.ai.v1@2.20.92
  - @wso2is/admin.oidc-scopes.v1@2.20.92
  - @wso2is/admin.organizations.v1@2.20.92
  - @wso2is/admin.secrets.v1@2.20.92
  - @wso2is/admin.userstores.v1@2.20.92
  - @wso2is/admin.wsfed-configuration.v1@2.20.92

## 2.22.21

### Patch Changes

- Updated dependencies [[`b1b54acfd683976df10605e757785e8b492d5f8b`](https://github.com/wso2/identity-apps/commit/b1b54acfd683976df10605e757785e8b492d5f8b)]:
  - @wso2is/admin.connections.v1@2.21.21
  - @wso2is/admin.authentication-flow-builder.v1@2.20.91
  - @wso2is/admin.core.v1@2.23.21
  - @wso2is/admin.extensions.v1@2.21.61
  - @wso2is/admin.identity-providers.v1@2.21.21
  - @wso2is/admin.organizations.v1@2.20.91
  - @wso2is/admin.roles.v2@2.20.91
  - @wso2is/admin.console-settings.v1@2.20.91
  - @wso2is/admin.login-flow.ai.v1@2.20.91
  - @wso2is/admin.oidc-scopes.v1@2.20.91
  - @wso2is/admin.api-resources.v2@2.20.91
  - @wso2is/admin.branding.v1@2.20.91
  - @wso2is/admin.claims.v1@2.20.91
  - @wso2is/admin.impersonation.v1@1.1.33
  - @wso2is/admin.secrets.v1@2.20.91
  - @wso2is/admin.server-configurations.v1@2.21.33
  - @wso2is/admin.userstores.v1@2.20.91
  - @wso2is/admin.wsfed-configuration.v1@2.20.91

## 2.22.20

### Patch Changes

- Updated dependencies [[`6cea776ef17bfc5ffce4590bb2785153408528b1`](https://github.com/wso2/identity-apps/commit/6cea776ef17bfc5ffce4590bb2785153408528b1)]:
  - @wso2is/admin.extensions.v1@2.21.60
  - @wso2is/admin.authentication-flow-builder.v1@2.20.90
  - @wso2is/admin.branding.v1@2.20.90
  - @wso2is/admin.claims.v1@2.20.90
  - @wso2is/admin.connections.v1@2.21.20
  - @wso2is/admin.console-settings.v1@2.20.90
  - @wso2is/admin.core.v1@2.23.20
  - @wso2is/admin.identity-providers.v1@2.21.20
  - @wso2is/admin.organizations.v1@2.20.90
  - @wso2is/admin.roles.v2@2.20.90
  - @wso2is/admin.server-configurations.v1@2.21.32
  - @wso2is/admin.userstores.v1@2.20.90
  - @wso2is/admin.login-flow.ai.v1@2.20.90
  - @wso2is/admin.oidc-scopes.v1@2.20.90
  - @wso2is/admin.api-resources.v2@2.20.90
  - @wso2is/admin.impersonation.v1@1.1.32
  - @wso2is/admin.secrets.v1@2.20.90
  - @wso2is/admin.wsfed-configuration.v1@2.20.90

## 2.22.19

### Patch Changes

- [#6676](https://github.com/wso2/identity-apps/pull/6676) [`43c13ae8c8067f87b65c95f8ec8416cd297024da`](https://github.com/wso2/identity-apps/commit/43c13ae8c8067f87b65c95f8ec8416cd297024da) Thanks [@Achintha444](https://github.com/Achintha444)! - Update oxygen-ui to `1.13.3`

- Updated dependencies [[`43c13ae8c8067f87b65c95f8ec8416cd297024da`](https://github.com/wso2/identity-apps/commit/43c13ae8c8067f87b65c95f8ec8416cd297024da)]:
  - @wso2is/admin.authentication-flow-builder.v1@2.20.89
  - @wso2is/admin.server-configurations.v1@2.21.31
  - @wso2is/admin.wsfed-configuration.v1@2.20.89
  - @wso2is/admin.identity-providers.v1@2.21.19
  - @wso2is/admin.console-settings.v1@2.20.89
  - @wso2is/admin.api-resources.v2@2.20.89
  - @wso2is/admin.authorization.v1@2.20.39
  - @wso2is/admin.impersonation.v1@1.1.31
  - @wso2is/admin.login-flow.ai.v1@2.20.89
  - @wso2is/admin.organizations.v1@2.20.89
  - @wso2is/admin.connections.v1@2.21.19
  - @wso2is/admin.oidc-scopes.v1@2.20.89
  - @wso2is/admin.extensions.v1@2.21.59
  - @wso2is/admin.userstores.v1@2.20.89
  - @wso2is/admin.branding.v1@2.20.89
  - @wso2is/admin.secrets.v1@2.20.89
  - @wso2is/admin.claims.v1@2.20.89
  - @wso2is/react-components@2.2.27
  - @wso2is/admin.roles.v2@2.20.89
  - @wso2is/admin.core.v1@2.23.19
  - @wso2is/access-control@3.0.20
  - @wso2is/validation@2.0.9
  - @wso2is/forms@2.0.50
  - @wso2is/core@2.0.60
  - @wso2is/form@2.0.86
  - @wso2is/i18n@2.5.15

## 2.22.18

### Patch Changes

- Updated dependencies [[`5711502923725307d3c3dfb6e3953e493e9a3ab6`](https://github.com/wso2/identity-apps/commit/5711502923725307d3c3dfb6e3953e493e9a3ab6)]:
  - @wso2is/admin.extensions.v1@2.21.58
  - @wso2is/admin.roles.v2@2.20.88
  - @wso2is/admin.core.v1@2.23.18
  - @wso2is/admin.authentication-flow-builder.v1@2.20.88
  - @wso2is/admin.branding.v1@2.20.88
  - @wso2is/admin.claims.v1@2.20.88
  - @wso2is/admin.connections.v1@2.21.18
  - @wso2is/admin.console-settings.v1@2.20.88
  - @wso2is/admin.identity-providers.v1@2.21.18
  - @wso2is/admin.organizations.v1@2.20.88
  - @wso2is/admin.server-configurations.v1@2.21.30
  - @wso2is/admin.userstores.v1@2.20.88
  - @wso2is/admin.api-resources.v2@2.20.88
  - @wso2is/admin.impersonation.v1@1.1.30
  - @wso2is/admin.login-flow.ai.v1@2.20.88
  - @wso2is/admin.oidc-scopes.v1@2.20.88
  - @wso2is/admin.secrets.v1@2.20.88
  - @wso2is/admin.wsfed-configuration.v1@2.20.88

## 2.22.17

### Patch Changes

- [#6639](https://github.com/wso2/identity-apps/pull/6639) [`ee0dc227a7e86ad7356ec222c1284e66d634d935`](https://github.com/wso2/identity-apps/commit/ee0dc227a7e86ad7356ec222c1284e66d634d935) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Remove redundant constants and refactor constants structure

- Updated dependencies [[`ee0dc227a7e86ad7356ec222c1284e66d634d935`](https://github.com/wso2/identity-apps/commit/ee0dc227a7e86ad7356ec222c1284e66d634d935), [`ee0dc227a7e86ad7356ec222c1284e66d634d935`](https://github.com/wso2/identity-apps/commit/ee0dc227a7e86ad7356ec222c1284e66d634d935)]:
  - @wso2is/core@2.0.59
  - @wso2is/admin.authentication-flow-builder.v1@2.20.87
  - @wso2is/admin.identity-providers.v1@2.21.17
  - @wso2is/admin.console-settings.v1@2.20.87
  - @wso2is/admin.connections.v1@2.21.17
  - @wso2is/admin.extensions.v1@2.21.57
  - @wso2is/admin.core.v1@2.23.17
  - @wso2is/admin.api-resources.v2@2.20.87
  - @wso2is/admin.authorization.v1@2.20.38
  - @wso2is/admin.branding.v1@2.20.87
  - @wso2is/admin.claims.v1@2.20.87
  - @wso2is/admin.impersonation.v1@1.1.29
  - @wso2is/admin.login-flow.ai.v1@2.20.87
  - @wso2is/admin.oidc-scopes.v1@2.20.87
  - @wso2is/admin.organizations.v1@2.20.87
  - @wso2is/admin.roles.v2@2.20.87
  - @wso2is/admin.secrets.v1@2.20.87
  - @wso2is/admin.server-configurations.v1@2.21.29
  - @wso2is/admin.userstores.v1@2.20.87
  - @wso2is/admin.wsfed-configuration.v1@2.20.87
  - @wso2is/access-control@3.0.19
  - @wso2is/form@2.0.85
  - @wso2is/forms@2.0.49
  - @wso2is/i18n@2.5.14
  - @wso2is/react-components@2.2.26

## 2.22.16

### Patch Changes

- Updated dependencies [[`c27108d3ba5f9f35e73034f3dde412de46edf73d`](https://github.com/wso2/identity-apps/commit/c27108d3ba5f9f35e73034f3dde412de46edf73d)]:
  - @wso2is/admin.authentication-flow-builder.v1@2.20.86
  - @wso2is/admin.connections.v1@2.21.16
  - @wso2is/admin.console-settings.v1@2.20.86
  - @wso2is/admin.core.v1@2.23.16
  - @wso2is/admin.extensions.v1@2.21.56
  - @wso2is/admin.identity-providers.v1@2.21.16
  - @wso2is/admin.login-flow.ai.v1@2.20.86
  - @wso2is/admin.oidc-scopes.v1@2.20.86
  - @wso2is/admin.organizations.v1@2.20.86
  - @wso2is/admin.roles.v2@2.20.86
  - @wso2is/admin.api-resources.v2@2.20.86
  - @wso2is/admin.branding.v1@2.20.86
  - @wso2is/admin.claims.v1@2.20.86
  - @wso2is/admin.impersonation.v1@1.1.28
  - @wso2is/admin.secrets.v1@2.20.86
  - @wso2is/admin.server-configurations.v1@2.21.28
  - @wso2is/admin.userstores.v1@2.20.86
  - @wso2is/admin.wsfed-configuration.v1@2.20.86

## 2.22.15

### Patch Changes

- [#6663](https://github.com/wso2/identity-apps/pull/6663) [`6b02ab6bdf7323798ec96467cf93e3ac68dd4690`](https://github.com/wso2/identity-apps/commit/6b02ab6bdf7323798ec96467cf93e3ac68dd4690) Thanks [@mpmadhavig](https://github.com/mpmadhavig)! - Alter tokenEndpointAllowReusePvtKeyJwt submission logic.

- Updated dependencies []:
  - @wso2is/admin.authentication-flow-builder.v1@2.20.85
  - @wso2is/admin.connections.v1@2.21.15
  - @wso2is/admin.console-settings.v1@2.20.85
  - @wso2is/admin.core.v1@2.23.15
  - @wso2is/admin.extensions.v1@2.21.55
  - @wso2is/admin.identity-providers.v1@2.21.15
  - @wso2is/admin.login-flow.ai.v1@2.20.85
  - @wso2is/admin.oidc-scopes.v1@2.20.85
  - @wso2is/admin.organizations.v1@2.20.85
  - @wso2is/admin.roles.v2@2.20.85
  - @wso2is/admin.api-resources.v2@2.20.85
  - @wso2is/admin.branding.v1@2.20.85
  - @wso2is/admin.claims.v1@2.20.85
  - @wso2is/admin.impersonation.v1@1.1.27
  - @wso2is/admin.secrets.v1@2.20.85
  - @wso2is/admin.server-configurations.v1@2.21.27
  - @wso2is/admin.userstores.v1@2.20.85
  - @wso2is/admin.wsfed-configuration.v1@2.20.85

## 2.22.14

### Patch Changes

- Updated dependencies [[`0f0ec200bc3a537054fded2653a4db10f0104847`](https://github.com/wso2/identity-apps/commit/0f0ec200bc3a537054fded2653a4db10f0104847)]:
  - @wso2is/admin.branding.v1@2.20.84
  - @wso2is/admin.core.v1@2.23.14
  - @wso2is/admin.extensions.v1@2.21.54
  - @wso2is/admin.claims.v1@2.20.84
  - @wso2is/admin.console-settings.v1@2.20.84
  - @wso2is/admin.organizations.v1@2.20.84
  - @wso2is/admin.roles.v2@2.20.84
  - @wso2is/admin.server-configurations.v1@2.21.26
  - @wso2is/admin.authentication-flow-builder.v1@2.20.84
  - @wso2is/admin.connections.v1@2.21.14
  - @wso2is/admin.identity-providers.v1@2.21.14
  - @wso2is/admin.login-flow.ai.v1@2.20.84
  - @wso2is/admin.oidc-scopes.v1@2.20.84
  - @wso2is/admin.api-resources.v2@2.20.84
  - @wso2is/admin.impersonation.v1@1.1.26
  - @wso2is/admin.secrets.v1@2.20.84
  - @wso2is/admin.userstores.v1@2.20.84
  - @wso2is/admin.wsfed-configuration.v1@2.20.84

## 2.22.13

### Patch Changes

- [#6651](https://github.com/wso2/identity-apps/pull/6651) [`6bdf8d9c726e3ee2bf575af014098ee5768ee672`](https://github.com/wso2/identity-apps/commit/6bdf8d9c726e3ee2bf575af014098ee5768ee672) Thanks [@Achintha444](https://github.com/Achintha444)! - Update the oxygen version to 1.13.2

- Updated dependencies [[`6bdf8d9c726e3ee2bf575af014098ee5768ee672`](https://github.com/wso2/identity-apps/commit/6bdf8d9c726e3ee2bf575af014098ee5768ee672)]:
  - @wso2is/admin.authentication-flow-builder.v1@2.20.83
  - @wso2is/admin.server-configurations.v1@2.21.25
  - @wso2is/admin.wsfed-configuration.v1@2.20.83
  - @wso2is/admin.identity-providers.v1@2.21.13
  - @wso2is/admin.console-settings.v1@2.20.83
  - @wso2is/admin.api-resources.v2@2.20.83
  - @wso2is/admin.authorization.v1@2.20.37
  - @wso2is/admin.impersonation.v1@1.1.25
  - @wso2is/admin.login-flow.ai.v1@2.20.83
  - @wso2is/admin.organizations.v1@2.20.83
  - @wso2is/admin.connections.v1@2.21.13
  - @wso2is/admin.oidc-scopes.v1@2.20.83
  - @wso2is/admin.extensions.v1@2.21.53
  - @wso2is/admin.userstores.v1@2.20.83
  - @wso2is/admin.branding.v1@2.20.83
  - @wso2is/admin.secrets.v1@2.20.83
  - @wso2is/admin.claims.v1@2.20.83
  - @wso2is/react-components@2.2.25
  - @wso2is/admin.roles.v2@2.20.83
  - @wso2is/admin.core.v1@2.23.13
  - @wso2is/access-control@3.0.18
  - @wso2is/validation@2.0.8
  - @wso2is/forms@2.0.48
  - @wso2is/core@2.0.58
  - @wso2is/form@2.0.84
  - @wso2is/i18n@2.5.13

## 2.22.12

### Patch Changes

- Updated dependencies [[`6eea3816bd7cabfbf2137a9a8390ef72d8fe7b9d`](https://github.com/wso2/identity-apps/commit/6eea3816bd7cabfbf2137a9a8390ef72d8fe7b9d)]:
  - @wso2is/admin.organizations.v1@2.20.82
  - @wso2is/admin.extensions.v1@2.21.52
  - @wso2is/admin.authentication-flow-builder.v1@2.20.82
  - @wso2is/admin.branding.v1@2.20.82
  - @wso2is/admin.connections.v1@2.21.12
  - @wso2is/admin.console-settings.v1@2.20.82
  - @wso2is/admin.core.v1@2.23.12
  - @wso2is/admin.identity-providers.v1@2.21.12
  - @wso2is/admin.login-flow.ai.v1@2.20.82
  - @wso2is/admin.roles.v2@2.20.82
  - @wso2is/admin.claims.v1@2.20.82
  - @wso2is/admin.server-configurations.v1@2.21.24
  - @wso2is/admin.userstores.v1@2.20.82
  - @wso2is/admin.oidc-scopes.v1@2.20.82
  - @wso2is/admin.api-resources.v2@2.20.82
  - @wso2is/admin.impersonation.v1@1.1.24
  - @wso2is/admin.secrets.v1@2.20.82
  - @wso2is/admin.wsfed-configuration.v1@2.20.82

## 2.22.11

### Patch Changes

- [#6641](https://github.com/wso2/identity-apps/pull/6641) [`a3f99a44971f28c54f037ca96436e8863222432e`](https://github.com/wso2/identity-apps/commit/a3f99a44971f28c54f037ca96436e8863222432e) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Fix subject attribute dropdown not appearing on clicking alternate subject identifier checkbox

- Updated dependencies []:
  - @wso2is/admin.authentication-flow-builder.v1@2.20.81
  - @wso2is/admin.connections.v1@2.21.11
  - @wso2is/admin.console-settings.v1@2.20.81
  - @wso2is/admin.core.v1@2.23.11
  - @wso2is/admin.extensions.v1@2.21.51
  - @wso2is/admin.identity-providers.v1@2.21.11
  - @wso2is/admin.login-flow.ai.v1@2.20.81
  - @wso2is/admin.oidc-scopes.v1@2.20.81
  - @wso2is/admin.organizations.v1@2.20.81
  - @wso2is/admin.roles.v2@2.20.81
  - @wso2is/admin.api-resources.v2@2.20.81
  - @wso2is/admin.branding.v1@2.20.81
  - @wso2is/admin.claims.v1@2.20.81
  - @wso2is/admin.impersonation.v1@1.1.23
  - @wso2is/admin.secrets.v1@2.20.81
  - @wso2is/admin.server-configurations.v1@2.21.23
  - @wso2is/admin.userstores.v1@2.20.81
  - @wso2is/admin.wsfed-configuration.v1@2.20.81

## 2.22.10

### Patch Changes

- [#6642](https://github.com/wso2/identity-apps/pull/6642) [`31c268c3ca49e1e7a91773f96f56e3d0f2931ec6`](https://github.com/wso2/identity-apps/commit/31c268c3ca49e1e7a91773f96f56e3d0f2931ec6) Thanks [@mpmadhavig](https://github.com/mpmadhavig)! - Stop sending tokenEndpointAllowReusePvtKeyJwt if tokenEndpointAuthMethod is not PRIVATE_KEY_JWT.

- Updated dependencies []:
  - @wso2is/admin.authentication-flow-builder.v1@2.20.80
  - @wso2is/admin.connections.v1@2.21.10
  - @wso2is/admin.console-settings.v1@2.20.80
  - @wso2is/admin.core.v1@2.23.10
  - @wso2is/admin.extensions.v1@2.21.50
  - @wso2is/admin.identity-providers.v1@2.21.10
  - @wso2is/admin.login-flow.ai.v1@2.20.80
  - @wso2is/admin.oidc-scopes.v1@2.20.80
  - @wso2is/admin.organizations.v1@2.20.80
  - @wso2is/admin.roles.v2@2.20.80
  - @wso2is/admin.api-resources.v2@2.20.80
  - @wso2is/admin.branding.v1@2.20.80
  - @wso2is/admin.claims.v1@2.20.80
  - @wso2is/admin.impersonation.v1@1.1.22
  - @wso2is/admin.secrets.v1@2.20.80
  - @wso2is/admin.server-configurations.v1@2.21.22
  - @wso2is/admin.userstores.v1@2.20.80
  - @wso2is/admin.wsfed-configuration.v1@2.20.80

## 2.22.9

### Patch Changes

- [#6627](https://github.com/wso2/identity-apps/pull/6627) [`9f8577942314da8308aeae398f6d7d0eaf1b93ed`](https://github.com/wso2/identity-apps/commit/9f8577942314da8308aeae398f6d7d0eaf1b93ed) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Update application disable warning message

* [#6634](https://github.com/wso2/identity-apps/pull/6634) [`bf97792c29aca3670755e35825b2dfcdd6317f15`](https://github.com/wso2/identity-apps/commit/bf97792c29aca3670755e35825b2dfcdd6317f15) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Improve connection templates listing page

* Updated dependencies [[`9f8577942314da8308aeae398f6d7d0eaf1b93ed`](https://github.com/wso2/identity-apps/commit/9f8577942314da8308aeae398f6d7d0eaf1b93ed), [`bf97792c29aca3670755e35825b2dfcdd6317f15`](https://github.com/wso2/identity-apps/commit/bf97792c29aca3670755e35825b2dfcdd6317f15)]:
  - @wso2is/i18n@2.5.12
  - @wso2is/admin.identity-providers.v1@2.21.9
  - @wso2is/admin.connections.v1@2.21.9
  - @wso2is/admin.authentication-flow-builder.v1@2.20.79
  - @wso2is/admin.console-settings.v1@2.20.79
  - @wso2is/admin.core.v1@2.23.9
  - @wso2is/admin.extensions.v1@2.21.49
  - @wso2is/admin.login-flow.ai.v1@2.20.79
  - @wso2is/admin.oidc-scopes.v1@2.20.79
  - @wso2is/admin.organizations.v1@2.20.79
  - @wso2is/admin.roles.v2@2.20.79
  - @wso2is/admin.authorization.v1@2.20.36
  - @wso2is/admin.branding.v1@2.20.79
  - @wso2is/admin.claims.v1@2.20.79
  - @wso2is/admin.impersonation.v1@1.1.21
  - @wso2is/admin.secrets.v1@2.20.79
  - @wso2is/admin.server-configurations.v1@2.21.21
  - @wso2is/admin.userstores.v1@2.20.79
  - @wso2is/admin.wsfed-configuration.v1@2.20.79
  - @wso2is/react-components@2.2.24
  - @wso2is/admin.api-resources.v2@2.20.79
  - @wso2is/form@2.0.83

## 2.22.8

### Patch Changes

- [#6487](https://github.com/wso2/identity-apps/pull/6487) [`0683e51ac6194dfa54c2a5f508d0a33b487b6ebf`](https://github.com/wso2/identity-apps/commit/0683e51ac6194dfa54c2a5f508d0a33b487b6ebf) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Remove unnecessary legacy mode configs and its usage

- Updated dependencies [[`411658f1efc46cf71ea40b6bae511f42891c7a43`](https://github.com/wso2/identity-apps/commit/411658f1efc46cf71ea40b6bae511f42891c7a43), [`0683e51ac6194dfa54c2a5f508d0a33b487b6ebf`](https://github.com/wso2/identity-apps/commit/0683e51ac6194dfa54c2a5f508d0a33b487b6ebf)]:
  - @wso2is/admin.server-configurations.v1@2.21.20
  - @wso2is/admin.wsfed-configuration.v1@2.20.78
  - @wso2is/admin.identity-providers.v1@2.21.8
  - @wso2is/admin.console-settings.v1@2.20.78
  - @wso2is/admin.authorization.v1@2.20.35
  - @wso2is/admin.impersonation.v1@1.1.20
  - @wso2is/admin.login-flow.ai.v1@2.20.78
  - @wso2is/admin.organizations.v1@2.20.78
  - @wso2is/admin.connections.v1@2.21.8
  - @wso2is/admin.oidc-scopes.v1@2.20.78
  - @wso2is/admin.extensions.v1@2.21.48
  - @wso2is/admin.userstores.v1@2.20.78
  - @wso2is/admin.branding.v1@2.20.78
  - @wso2is/admin.secrets.v1@2.20.78
  - @wso2is/admin.claims.v1@2.20.78
  - @wso2is/react-components@2.2.23
  - @wso2is/admin.roles.v2@2.20.78
  - @wso2is/admin.core.v1@2.23.8
  - @wso2is/access-control@3.0.17
  - @wso2is/validation@2.0.7
  - @wso2is/forms@2.0.47
  - @wso2is/core@2.0.57
  - @wso2is/form@2.0.82
  - @wso2is/i18n@2.5.11
  - @wso2is/admin.authentication-flow-builder.v1@2.20.78
  - @wso2is/admin.api-resources.v2@2.20.78

## 2.22.7

### Patch Changes

- [#6632](https://github.com/wso2/identity-apps/pull/6632) [`9ad69fa0a41cc3e6ecbfbe26ecdb7f615242ef8a`](https://github.com/wso2/identity-apps/commit/9ad69fa0a41cc3e6ecbfbe26ecdb7f615242ef8a) Thanks [@Achintha444](https://github.com/Achintha444)! - Update the oxygen version to `1.13.1` to fix the issue in the design of the default Chip design.

- Updated dependencies [[`9ad69fa0a41cc3e6ecbfbe26ecdb7f615242ef8a`](https://github.com/wso2/identity-apps/commit/9ad69fa0a41cc3e6ecbfbe26ecdb7f615242ef8a)]:
  - @wso2is/admin.authentication-flow-builder.v1@2.20.77
  - @wso2is/admin.server-configurations.v1@2.21.19
  - @wso2is/admin.wsfed-configuration.v1@2.20.77
  - @wso2is/admin.identity-providers.v1@2.21.7
  - @wso2is/admin.console-settings.v1@2.20.77
  - @wso2is/admin.api-resources.v2@2.20.77
  - @wso2is/admin.authorization.v1@2.20.34
  - @wso2is/admin.impersonation.v1@1.1.19
  - @wso2is/admin.login-flow.ai.v1@2.20.77
  - @wso2is/admin.organizations.v1@2.20.77
  - @wso2is/admin.connections.v1@2.21.7
  - @wso2is/admin.oidc-scopes.v1@2.20.77
  - @wso2is/admin.extensions.v1@2.21.47
  - @wso2is/admin.userstores.v1@2.20.77
  - @wso2is/admin.branding.v1@2.20.77
  - @wso2is/admin.secrets.v1@2.20.77
  - @wso2is/admin.claims.v1@2.20.77
  - @wso2is/react-components@2.2.22
  - @wso2is/admin.roles.v2@2.20.77
  - @wso2is/admin.core.v1@2.23.7
  - @wso2is/access-control@3.0.16
  - @wso2is/forms@2.0.46
  - @wso2is/core@2.0.56
  - @wso2is/form@2.0.81
  - @wso2is/i18n@2.5.10

## 2.22.6

### Patch Changes

- Updated dependencies [[`7071e4f719bbd10ae62f7bfc18fc12e6d9127bc3`](https://github.com/wso2/identity-apps/commit/7071e4f719bbd10ae62f7bfc18fc12e6d9127bc3)]:
  - @wso2is/admin.server-configurations.v1@2.21.18
  - @wso2is/admin.core.v1@2.23.6
  - @wso2is/i18n@2.5.9
  - @wso2is/admin.authentication-flow-builder.v1@2.20.76
  - @wso2is/admin.branding.v1@2.20.76
  - @wso2is/admin.claims.v1@2.20.76
  - @wso2is/admin.console-settings.v1@2.20.76
  - @wso2is/admin.extensions.v1@2.21.46
  - @wso2is/admin.identity-providers.v1@2.21.6
  - @wso2is/admin.impersonation.v1@1.1.18
  - @wso2is/admin.roles.v2@2.20.76
  - @wso2is/admin.api-resources.v2@2.20.76
  - @wso2is/admin.connections.v1@2.21.6
  - @wso2is/admin.login-flow.ai.v1@2.20.76
  - @wso2is/admin.oidc-scopes.v1@2.20.76
  - @wso2is/admin.organizations.v1@2.20.76
  - @wso2is/admin.secrets.v1@2.20.76
  - @wso2is/admin.userstores.v1@2.20.76
  - @wso2is/admin.wsfed-configuration.v1@2.20.76
  - @wso2is/admin.authorization.v1@2.20.33

## 2.22.5

### Patch Changes

- [#6619](https://github.com/wso2/identity-apps/pull/6619) [`98ae1e51e5e4c1bbaf52ac814af1da1722efb596`](https://github.com/wso2/identity-apps/commit/98ae1e51e5e4c1bbaf52ac814af1da1722efb596) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Fix overflow issue in secrets dropdown

- Updated dependencies []:
  - @wso2is/admin.authentication-flow-builder.v1@2.20.75
  - @wso2is/admin.connections.v1@2.21.5
  - @wso2is/admin.console-settings.v1@2.20.75
  - @wso2is/admin.core.v1@2.23.5
  - @wso2is/admin.extensions.v1@2.21.45
  - @wso2is/admin.identity-providers.v1@2.21.5
  - @wso2is/admin.login-flow.ai.v1@2.20.75
  - @wso2is/admin.oidc-scopes.v1@2.20.75
  - @wso2is/admin.organizations.v1@2.20.75
  - @wso2is/admin.roles.v2@2.20.75
  - @wso2is/admin.authorization.v1@2.20.32
  - @wso2is/admin.branding.v1@2.20.75
  - @wso2is/admin.claims.v1@2.20.75
  - @wso2is/admin.impersonation.v1@1.1.17
  - @wso2is/admin.secrets.v1@2.20.75
  - @wso2is/admin.server-configurations.v1@2.21.17
  - @wso2is/admin.userstores.v1@2.20.75
  - @wso2is/admin.wsfed-configuration.v1@2.20.75
  - @wso2is/react-components@2.2.21
  - @wso2is/admin.api-resources.v2@2.20.75
  - @wso2is/form@2.0.80

## 2.22.4

### Patch Changes

- [#6623](https://github.com/wso2/identity-apps/pull/6623) [`2f2d951279511a96c1d98bbd96ac71fc8be02eba`](https://github.com/wso2/identity-apps/commit/2f2d951279511a96c1d98bbd96ac71fc8be02eba) Thanks [@Thumimku](https://github.com/Thumimku)! - JWT access token check for subject token config

- Updated dependencies [[`6b0c7f6a7398b12f933ba753cf1f69ff4eabf853`](https://github.com/wso2/identity-apps/commit/6b0c7f6a7398b12f933ba753cf1f69ff4eabf853)]:
  - @wso2is/admin.server-configurations.v1@2.21.16
  - @wso2is/admin.authentication-flow-builder.v1@2.20.74
  - @wso2is/admin.connections.v1@2.21.4
  - @wso2is/admin.console-settings.v1@2.20.74
  - @wso2is/admin.core.v1@2.23.4
  - @wso2is/admin.extensions.v1@2.21.44
  - @wso2is/admin.identity-providers.v1@2.21.4
  - @wso2is/admin.login-flow.ai.v1@2.20.74
  - @wso2is/admin.oidc-scopes.v1@2.20.74
  - @wso2is/admin.organizations.v1@2.20.74
  - @wso2is/admin.roles.v2@2.20.74
  - @wso2is/admin.branding.v1@2.20.74
  - @wso2is/admin.claims.v1@2.20.74
  - @wso2is/admin.impersonation.v1@1.1.16
  - @wso2is/admin.api-resources.v2@2.20.74
  - @wso2is/admin.secrets.v1@2.20.74
  - @wso2is/admin.userstores.v1@2.20.74
  - @wso2is/admin.wsfed-configuration.v1@2.20.74

## 2.22.3

### Patch Changes

- [#6620](https://github.com/wso2/identity-apps/pull/6620) [`0981cd4b6901ae53119de1bd63f36fba79ebd533`](https://github.com/wso2/identity-apps/commit/0981cd4b6901ae53119de1bd63f36fba79ebd533) Thanks [@ImalshaG](https://github.com/ImalshaG)! - Improvements to Trusted App UI

- Updated dependencies [[`0981cd4b6901ae53119de1bd63f36fba79ebd533`](https://github.com/wso2/identity-apps/commit/0981cd4b6901ae53119de1bd63f36fba79ebd533)]:
  - @wso2is/i18n@2.5.8
  - @wso2is/admin.authentication-flow-builder.v1@2.20.73
  - @wso2is/admin.connections.v1@2.21.3
  - @wso2is/admin.console-settings.v1@2.20.73
  - @wso2is/admin.core.v1@2.23.3
  - @wso2is/admin.extensions.v1@2.21.43
  - @wso2is/admin.identity-providers.v1@2.21.3
  - @wso2is/admin.login-flow.ai.v1@2.20.73
  - @wso2is/admin.oidc-scopes.v1@2.20.73
  - @wso2is/admin.organizations.v1@2.20.73
  - @wso2is/admin.roles.v2@2.20.73
  - @wso2is/admin.authorization.v1@2.20.31
  - @wso2is/admin.branding.v1@2.20.73
  - @wso2is/admin.claims.v1@2.20.73
  - @wso2is/admin.impersonation.v1@1.1.15
  - @wso2is/admin.secrets.v1@2.20.73
  - @wso2is/admin.server-configurations.v1@2.21.15
  - @wso2is/admin.userstores.v1@2.20.73
  - @wso2is/admin.wsfed-configuration.v1@2.20.73
  - @wso2is/admin.api-resources.v2@2.20.73

## 2.22.2

### Patch Changes

- [#6617](https://github.com/wso2/identity-apps/pull/6617) [`7e3bfd46f7a76dc74727dfe23ebbca66675dff85`](https://github.com/wso2/identity-apps/commit/7e3bfd46f7a76dc74727dfe23ebbca66675dff85) Thanks [@Achintha444](https://github.com/Achintha444)! - update the design of the Chip component

- Updated dependencies [[`7e3bfd46f7a76dc74727dfe23ebbca66675dff85`](https://github.com/wso2/identity-apps/commit/7e3bfd46f7a76dc74727dfe23ebbca66675dff85)]:
  - @wso2is/admin.authentication-flow-builder.v1@2.20.72
  - @wso2is/admin.server-configurations.v1@2.21.14
  - @wso2is/admin.wsfed-configuration.v1@2.20.72
  - @wso2is/admin.identity-providers.v1@2.21.2
  - @wso2is/admin.console-settings.v1@2.20.72
  - @wso2is/admin.api-resources.v2@2.20.72
  - @wso2is/admin.authorization.v1@2.20.30
  - @wso2is/admin.impersonation.v1@1.1.14
  - @wso2is/admin.login-flow.ai.v1@2.20.72
  - @wso2is/admin.organizations.v1@2.20.72
  - @wso2is/admin.connections.v1@2.21.2
  - @wso2is/admin.oidc-scopes.v1@2.20.72
  - @wso2is/admin.extensions.v1@2.21.42
  - @wso2is/admin.userstores.v1@2.20.72
  - @wso2is/admin.branding.v1@2.20.72
  - @wso2is/admin.secrets.v1@2.20.72
  - @wso2is/admin.claims.v1@2.20.72
  - @wso2is/react-components@2.2.20
  - @wso2is/admin.roles.v2@2.20.72
  - @wso2is/admin.core.v1@2.23.2
  - @wso2is/access-control@3.0.15
  - @wso2is/forms@2.0.45
  - @wso2is/core@2.0.55
  - @wso2is/form@2.0.79
  - @wso2is/i18n@2.5.7

## 2.22.1

### Patch Changes

- [#6510](https://github.com/wso2/identity-apps/pull/6510) [`a11be2907a610c8b4d71942c49ba38cdd76ee9e8`](https://github.com/wso2/identity-apps/commit/a11be2907a610c8b4d71942c49ba38cdd76ee9e8) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Hide MTLS server info for M2M applications

* [#6616](https://github.com/wso2/identity-apps/pull/6616) [`768bb7367149129d198d65d69f07e6f97a6a2ed7`](https://github.com/wso2/identity-apps/commit/768bb7367149129d198d65d69f07e6f97a6a2ed7) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Upgrade asgardeo react sdk version

* Updated dependencies [[`768bb7367149129d198d65d69f07e6f97a6a2ed7`](https://github.com/wso2/identity-apps/commit/768bb7367149129d198d65d69f07e6f97a6a2ed7)]:
  - @wso2is/admin.authentication-flow-builder.v1@2.20.71
  - @wso2is/admin.server-configurations.v1@2.21.13
  - @wso2is/admin.wsfed-configuration.v1@2.20.71
  - @wso2is/admin.identity-providers.v1@2.21.1
  - @wso2is/admin.console-settings.v1@2.20.71
  - @wso2is/admin.api-resources.v2@2.20.71
  - @wso2is/admin.authorization.v1@2.20.29
  - @wso2is/admin.impersonation.v1@1.1.13
  - @wso2is/admin.login-flow.ai.v1@2.20.71
  - @wso2is/admin.organizations.v1@2.20.71
  - @wso2is/admin.connections.v1@2.21.1
  - @wso2is/admin.oidc-scopes.v1@2.20.71
  - @wso2is/admin.extensions.v1@2.21.41
  - @wso2is/admin.userstores.v1@2.20.71
  - @wso2is/admin.branding.v1@2.20.71
  - @wso2is/admin.secrets.v1@2.20.71
  - @wso2is/admin.claims.v1@2.20.71
  - @wso2is/admin.roles.v2@2.20.71
  - @wso2is/admin.core.v1@2.23.1
  - @wso2is/core@2.0.54
  - @wso2is/access-control@3.0.14
  - @wso2is/form@2.0.78
  - @wso2is/forms@2.0.44
  - @wso2is/i18n@2.5.6
  - @wso2is/react-components@2.2.19

## 2.22.0

### Minor Changes

- [#6564](https://github.com/wso2/identity-apps/pull/6564) [`2fcba18b79408465216e000a09d230f274f70fb3`](https://github.com/wso2/identity-apps/commit/2fcba18b79408465216e000a09d230f274f70fb3) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Update Login flow authenticator modal to use connection templates list via API

### Patch Changes

- Updated dependencies [[`5fc75427e1f0533085be5eea41f5eb1ada894b67`](https://github.com/wso2/identity-apps/commit/5fc75427e1f0533085be5eea41f5eb1ada894b67), [`2fcba18b79408465216e000a09d230f274f70fb3`](https://github.com/wso2/identity-apps/commit/2fcba18b79408465216e000a09d230f274f70fb3)]:
  - @wso2is/admin.core.v1@2.23.0
  - @wso2is/admin.identity-providers.v1@2.21.0
  - @wso2is/admin.connections.v1@2.21.0
  - @wso2is/admin.api-resources.v2@2.20.70
  - @wso2is/admin.authentication-flow-builder.v1@2.20.70
  - @wso2is/admin.branding.v1@2.20.70
  - @wso2is/admin.claims.v1@2.20.70
  - @wso2is/admin.console-settings.v1@2.20.70
  - @wso2is/admin.extensions.v1@2.21.40
  - @wso2is/admin.impersonation.v1@1.1.12
  - @wso2is/admin.login-flow.ai.v1@2.20.70
  - @wso2is/admin.oidc-scopes.v1@2.20.70
  - @wso2is/admin.organizations.v1@2.20.70
  - @wso2is/admin.roles.v2@2.20.70
  - @wso2is/admin.secrets.v1@2.20.70
  - @wso2is/admin.server-configurations.v1@2.21.12
  - @wso2is/admin.userstores.v1@2.20.70
  - @wso2is/admin.wsfed-configuration.v1@2.20.70

## 2.21.39

### Patch Changes

- [#6608](https://github.com/wso2/identity-apps/pull/6608) [`5d49c2defe346f4e2a4391f20689f5039d9b6066`](https://github.com/wso2/identity-apps/commit/5d49c2defe346f4e2a4391f20689f5039d9b6066) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Update asgardeo react sdk version

- Updated dependencies [[`5d49c2defe346f4e2a4391f20689f5039d9b6066`](https://github.com/wso2/identity-apps/commit/5d49c2defe346f4e2a4391f20689f5039d9b6066)]:
  - @wso2is/admin.server-configurations.v1@2.21.11
  - @wso2is/admin.wsfed-configuration.v1@2.20.69
  - @wso2is/admin.identity-providers.v1@2.20.69
  - @wso2is/admin.console-settings.v1@2.20.69
  - @wso2is/admin.api-resources.v2@2.20.69
  - @wso2is/admin.authorization.v1@2.20.28
  - @wso2is/admin.impersonation.v1@1.1.11
  - @wso2is/admin.login-flow.ai.v1@2.20.69
  - @wso2is/admin.organizations.v1@2.20.69
  - @wso2is/admin.connections.v1@2.20.69
  - @wso2is/admin.oidc-scopes.v1@2.20.69
  - @wso2is/admin.extensions.v1@2.21.39
  - @wso2is/admin.userstores.v1@2.20.69
  - @wso2is/admin.branding.v1@2.20.69
  - @wso2is/admin.secrets.v1@2.20.69
  - @wso2is/admin.claims.v1@2.20.69
  - @wso2is/admin.roles.v2@2.20.69
  - @wso2is/admin.core.v1@2.22.11
  - @wso2is/core@2.0.53
  - @wso2is/admin.authentication-flow-builder.v1@2.20.69
  - @wso2is/access-control@3.0.13
  - @wso2is/form@2.0.77
  - @wso2is/forms@2.0.43
  - @wso2is/i18n@2.5.5
  - @wso2is/react-components@2.2.18

## 2.21.38

### Patch Changes

- [#6491](https://github.com/wso2/identity-apps/pull/6491) [`91db151942242a5829066d4b1d42cf8ce4feafe9`](https://github.com/wso2/identity-apps/commit/91db151942242a5829066d4b1d42cf8ce4feafe9) Thanks [@mpmadhavig](https://github.com/mpmadhavig)! - Add reuse pvt key jwt checkbox to protocol tab

- Updated dependencies [[`91db151942242a5829066d4b1d42cf8ce4feafe9`](https://github.com/wso2/identity-apps/commit/91db151942242a5829066d4b1d42cf8ce4feafe9)]:
  - @wso2is/i18n@2.5.4
  - @wso2is/admin.authentication-flow-builder.v1@2.20.68
  - @wso2is/admin.connections.v1@2.20.68
  - @wso2is/admin.console-settings.v1@2.20.68
  - @wso2is/admin.core.v1@2.22.10
  - @wso2is/admin.extensions.v1@2.21.38
  - @wso2is/admin.identity-providers.v1@2.20.68
  - @wso2is/admin.login-flow.ai.v1@2.20.68
  - @wso2is/admin.oidc-scopes.v1@2.20.68
  - @wso2is/admin.organizations.v1@2.20.68
  - @wso2is/admin.roles.v2@2.20.68
  - @wso2is/admin.authorization.v1@2.20.27
  - @wso2is/admin.branding.v1@2.20.68
  - @wso2is/admin.claims.v1@2.20.68
  - @wso2is/admin.impersonation.v1@1.1.10
  - @wso2is/admin.secrets.v1@2.20.68
  - @wso2is/admin.server-configurations.v1@2.21.10
  - @wso2is/admin.userstores.v1@2.20.68
  - @wso2is/admin.wsfed-configuration.v1@2.20.68
  - @wso2is/admin.api-resources.v2@2.20.68

## 2.21.37

### Patch Changes

- Updated dependencies [[`c958ec82e451e0b7b30eb6fa2a25de59abefe31e`](https://github.com/wso2/identity-apps/commit/c958ec82e451e0b7b30eb6fa2a25de59abefe31e)]:
  - @wso2is/admin.extensions.v1@2.21.37
  - @wso2is/admin.authentication-flow-builder.v1@2.20.67
  - @wso2is/admin.branding.v1@2.20.67
  - @wso2is/admin.claims.v1@2.20.67
  - @wso2is/admin.connections.v1@2.20.67
  - @wso2is/admin.console-settings.v1@2.20.67
  - @wso2is/admin.core.v1@2.22.9
  - @wso2is/admin.identity-providers.v1@2.20.67
  - @wso2is/admin.organizations.v1@2.20.67
  - @wso2is/admin.roles.v2@2.20.67
  - @wso2is/admin.server-configurations.v1@2.21.9
  - @wso2is/admin.userstores.v1@2.20.67
  - @wso2is/admin.login-flow.ai.v1@2.20.67
  - @wso2is/admin.oidc-scopes.v1@2.20.67
  - @wso2is/admin.api-resources.v2@2.20.67
  - @wso2is/admin.impersonation.v1@1.1.9
  - @wso2is/admin.secrets.v1@2.20.67
  - @wso2is/admin.wsfed-configuration.v1@2.20.67

## 2.21.36

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.22.8
  - @wso2is/admin.extensions.v1@2.21.36
  - @wso2is/admin.organizations.v1@2.20.66
  - @wso2is/admin.api-resources.v2@2.20.66
  - @wso2is/admin.authentication-flow-builder.v1@2.20.66
  - @wso2is/admin.branding.v1@2.20.66
  - @wso2is/admin.claims.v1@2.20.66
  - @wso2is/admin.connections.v1@2.20.66
  - @wso2is/admin.console-settings.v1@2.20.66
  - @wso2is/admin.identity-providers.v1@2.20.66
  - @wso2is/admin.impersonation.v1@1.1.8
  - @wso2is/admin.login-flow.ai.v1@2.20.66
  - @wso2is/admin.oidc-scopes.v1@2.20.66
  - @wso2is/admin.roles.v2@2.20.66
  - @wso2is/admin.secrets.v1@2.20.66
  - @wso2is/admin.server-configurations.v1@2.21.8
  - @wso2is/admin.userstores.v1@2.20.66
  - @wso2is/admin.wsfed-configuration.v1@2.20.66

## 2.21.35

### Patch Changes

- Updated dependencies [[`898d86fa22f8819db0961c6de429484c097bb3ab`](https://github.com/wso2/identity-apps/commit/898d86fa22f8819db0961c6de429484c097bb3ab)]:
  - @wso2is/admin.identity-providers.v1@2.20.65
  - @wso2is/admin.extensions.v1@2.21.35
  - @wso2is/react-components@2.2.17
  - @wso2is/admin.core.v1@2.22.7
  - @wso2is/core@2.0.52
  - @wso2is/admin.authentication-flow-builder.v1@2.20.65
  - @wso2is/admin.connections.v1@2.20.65
  - @wso2is/admin.console-settings.v1@2.20.65
  - @wso2is/admin.login-flow.ai.v1@2.20.65
  - @wso2is/admin.organizations.v1@2.20.65
  - @wso2is/admin.roles.v2@2.20.65
  - @wso2is/admin.server-configurations.v1@2.21.7
  - @wso2is/admin.branding.v1@2.20.65
  - @wso2is/admin.claims.v1@2.20.65
  - @wso2is/admin.userstores.v1@2.20.65
  - @wso2is/admin.api-resources.v2@2.20.65
  - @wso2is/admin.authorization.v1@2.20.26
  - @wso2is/admin.impersonation.v1@1.1.7
  - @wso2is/admin.oidc-scopes.v1@2.20.65
  - @wso2is/admin.secrets.v1@2.20.65
  - @wso2is/admin.wsfed-configuration.v1@2.20.65
  - @wso2is/form@2.0.76
  - @wso2is/access-control@3.0.12
  - @wso2is/forms@2.0.42
  - @wso2is/i18n@2.5.3

## 2.21.34

### Patch Changes

- Updated dependencies [[`e5b95f9ed5ab1c50c8339364f15dfab1eb0ee27d`](https://github.com/wso2/identity-apps/commit/e5b95f9ed5ab1c50c8339364f15dfab1eb0ee27d)]:
  - @wso2is/i18n@2.5.2
  - @wso2is/admin.authorization.v1@2.20.25
  - @wso2is/admin.branding.v1@2.20.64
  - @wso2is/admin.claims.v1@2.20.64
  - @wso2is/admin.connections.v1@2.20.64
  - @wso2is/admin.console-settings.v1@2.20.64
  - @wso2is/admin.core.v1@2.22.6
  - @wso2is/admin.extensions.v1@2.21.34
  - @wso2is/admin.identity-providers.v1@2.20.64
  - @wso2is/admin.impersonation.v1@1.1.6
  - @wso2is/admin.login-flow.ai.v1@2.20.64
  - @wso2is/admin.oidc-scopes.v1@2.20.64
  - @wso2is/admin.organizations.v1@2.20.64
  - @wso2is/admin.roles.v2@2.20.64
  - @wso2is/admin.secrets.v1@2.20.64
  - @wso2is/admin.server-configurations.v1@2.21.6
  - @wso2is/admin.userstores.v1@2.20.64
  - @wso2is/admin.wsfed-configuration.v1@2.20.64
  - @wso2is/admin.authentication-flow-builder.v1@2.20.64
  - @wso2is/admin.api-resources.v2@2.20.64

## 2.21.33

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.22.5
  - @wso2is/admin.extensions.v1@2.21.33
  - @wso2is/admin.organizations.v1@2.20.63
  - @wso2is/admin.authorization.v1@2.20.24
  - @wso2is/admin.branding.v1@2.20.63
  - @wso2is/admin.claims.v1@2.20.63
  - @wso2is/admin.connections.v1@2.20.63
  - @wso2is/admin.console-settings.v1@2.20.63
  - @wso2is/admin.identity-providers.v1@2.20.63
  - @wso2is/admin.impersonation.v1@1.1.5
  - @wso2is/admin.login-flow.ai.v1@2.20.63
  - @wso2is/admin.oidc-scopes.v1@2.20.63
  - @wso2is/admin.roles.v2@2.20.63
  - @wso2is/admin.secrets.v1@2.20.63
  - @wso2is/admin.server-configurations.v1@2.21.5
  - @wso2is/admin.userstores.v1@2.20.63
  - @wso2is/admin.wsfed-configuration.v1@2.20.63
  - @wso2is/react-components@2.2.16
  - @wso2is/admin.api-resources.v2@2.20.63
  - @wso2is/admin.authentication-flow-builder.v1@2.20.63
  - @wso2is/form@2.0.75

## 2.21.32

### Patch Changes

- Updated dependencies [[`2cb42f81fd5acddb6dcb534183f6c0332ec53bff`](https://github.com/wso2/identity-apps/commit/2cb42f81fd5acddb6dcb534183f6c0332ec53bff)]:
  - @wso2is/admin.core.v1@2.22.4
  - @wso2is/admin.api-resources.v2@2.20.62
  - @wso2is/admin.authentication-flow-builder.v1@2.20.62
  - @wso2is/admin.branding.v1@2.20.62
  - @wso2is/admin.claims.v1@2.20.62
  - @wso2is/admin.connections.v1@2.20.62
  - @wso2is/admin.console-settings.v1@2.20.62
  - @wso2is/admin.extensions.v1@2.21.32
  - @wso2is/admin.identity-providers.v1@2.20.62
  - @wso2is/admin.impersonation.v1@1.1.4
  - @wso2is/admin.login-flow.ai.v1@2.20.62
  - @wso2is/admin.oidc-scopes.v1@2.20.62
  - @wso2is/admin.organizations.v1@2.20.62
  - @wso2is/admin.roles.v2@2.20.62
  - @wso2is/admin.secrets.v1@2.20.62
  - @wso2is/admin.server-configurations.v1@2.21.4
  - @wso2is/admin.userstores.v1@2.20.62
  - @wso2is/admin.wsfed-configuration.v1@2.20.62

## 2.21.31

### Patch Changes

- Updated dependencies [[`6500ca1be1c4bbc939c7a0024b80f2aa5be123f1`](https://github.com/wso2/identity-apps/commit/6500ca1be1c4bbc939c7a0024b80f2aa5be123f1)]:
  - @wso2is/react-components@2.2.15
  - @wso2is/admin.api-resources.v2@2.20.61
  - @wso2is/admin.authentication-flow-builder.v1@2.20.61
  - @wso2is/admin.authorization.v1@2.20.23
  - @wso2is/admin.branding.v1@2.20.61
  - @wso2is/admin.claims.v1@2.20.61
  - @wso2is/admin.connections.v1@2.20.61
  - @wso2is/admin.console-settings.v1@2.20.61
  - @wso2is/admin.core.v1@2.22.3
  - @wso2is/admin.extensions.v1@2.21.31
  - @wso2is/admin.identity-providers.v1@2.20.61
  - @wso2is/admin.impersonation.v1@1.1.3
  - @wso2is/admin.login-flow.ai.v1@2.20.61
  - @wso2is/admin.oidc-scopes.v1@2.20.61
  - @wso2is/admin.organizations.v1@2.20.61
  - @wso2is/admin.roles.v2@2.20.61
  - @wso2is/admin.secrets.v1@2.20.61
  - @wso2is/admin.server-configurations.v1@2.21.3
  - @wso2is/admin.userstores.v1@2.20.61
  - @wso2is/admin.wsfed-configuration.v1@2.20.61
  - @wso2is/form@2.0.74

## 2.21.30

### Patch Changes

- Updated dependencies [[`3392011ce0dddf65ac9072a1a153f28c0e7e846f`](https://github.com/wso2/identity-apps/commit/3392011ce0dddf65ac9072a1a153f28c0e7e846f)]:
  - @wso2is/admin.core.v1@2.22.2
  - @wso2is/admin.api-resources.v2@2.20.60
  - @wso2is/admin.authentication-flow-builder.v1@2.20.60
  - @wso2is/admin.branding.v1@2.20.60
  - @wso2is/admin.claims.v1@2.20.60
  - @wso2is/admin.connections.v1@2.20.60
  - @wso2is/admin.console-settings.v1@2.20.60
  - @wso2is/admin.extensions.v1@2.21.30
  - @wso2is/admin.identity-providers.v1@2.20.60
  - @wso2is/admin.impersonation.v1@1.1.2
  - @wso2is/admin.login-flow.ai.v1@2.20.60
  - @wso2is/admin.oidc-scopes.v1@2.20.60
  - @wso2is/admin.organizations.v1@2.20.60
  - @wso2is/admin.roles.v2@2.20.60
  - @wso2is/admin.secrets.v1@2.20.60
  - @wso2is/admin.server-configurations.v1@2.21.2
  - @wso2is/admin.userstores.v1@2.20.60
  - @wso2is/admin.wsfed-configuration.v1@2.20.60

## 2.21.29

### Patch Changes

- [#6581](https://github.com/wso2/identity-apps/pull/6581) [`7f50838d255ffeea0d8c65e1a696f6a923738146`](https://github.com/wso2/identity-apps/commit/7f50838d255ffeea0d8c65e1a696f6a923738146) Thanks [@ImalshaG](https://github.com/ImalshaG)! - Improve android thumbprint error handling

- Updated dependencies [[`7f50838d255ffeea0d8c65e1a696f6a923738146`](https://github.com/wso2/identity-apps/commit/7f50838d255ffeea0d8c65e1a696f6a923738146)]:
  - @wso2is/react-components@2.2.14
  - @wso2is/i18n@2.5.1
  - @wso2is/admin.authentication-flow-builder.v1@2.20.59
  - @wso2is/admin.connections.v1@2.20.59
  - @wso2is/admin.console-settings.v1@2.20.59
  - @wso2is/admin.core.v1@2.22.1
  - @wso2is/admin.extensions.v1@2.21.29
  - @wso2is/admin.identity-providers.v1@2.20.59
  - @wso2is/admin.login-flow.ai.v1@2.20.59
  - @wso2is/admin.oidc-scopes.v1@2.20.59
  - @wso2is/admin.organizations.v1@2.20.59
  - @wso2is/admin.roles.v2@2.20.59
  - @wso2is/admin.api-resources.v2@2.20.59
  - @wso2is/admin.authorization.v1@2.20.22
  - @wso2is/admin.branding.v1@2.20.59
  - @wso2is/admin.claims.v1@2.20.59
  - @wso2is/admin.impersonation.v1@1.1.1
  - @wso2is/admin.secrets.v1@2.20.59
  - @wso2is/admin.server-configurations.v1@2.21.1
  - @wso2is/admin.userstores.v1@2.20.59
  - @wso2is/admin.wsfed-configuration.v1@2.20.59
  - @wso2is/form@2.0.73

## 2.21.28

### Patch Changes

- Updated dependencies [[`a7d0c020b04ba382733280407fc202910f4fc8f4`](https://github.com/wso2/identity-apps/commit/a7d0c020b04ba382733280407fc202910f4fc8f4)]:
  - @wso2is/admin.server-configurations.v1@2.21.0
  - @wso2is/admin.impersonation.v1@1.1.0
  - @wso2is/admin.core.v1@2.22.0
  - @wso2is/i18n@2.5.0
  - @wso2is/admin.authentication-flow-builder.v1@2.20.58
  - @wso2is/admin.branding.v1@2.20.58
  - @wso2is/admin.claims.v1@2.20.58
  - @wso2is/admin.console-settings.v1@2.20.58
  - @wso2is/admin.extensions.v1@2.21.28
  - @wso2is/admin.identity-providers.v1@2.20.58
  - @wso2is/admin.roles.v2@2.20.58
  - @wso2is/admin.api-resources.v2@2.20.58
  - @wso2is/admin.connections.v1@2.20.58
  - @wso2is/admin.login-flow.ai.v1@2.20.58
  - @wso2is/admin.oidc-scopes.v1@2.20.58
  - @wso2is/admin.organizations.v1@2.20.58
  - @wso2is/admin.secrets.v1@2.20.58
  - @wso2is/admin.userstores.v1@2.20.58
  - @wso2is/admin.wsfed-configuration.v1@2.20.58
  - @wso2is/admin.authorization.v1@2.20.21

## 2.21.27

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.authorization.v1@2.20.20
  - @wso2is/admin.branding.v1@2.20.57
  - @wso2is/admin.claims.v1@2.20.57
  - @wso2is/admin.connections.v1@2.20.57
  - @wso2is/admin.console-settings.v1@2.20.57
  - @wso2is/admin.extensions.v1@2.21.27
  - @wso2is/admin.identity-providers.v1@2.20.57
  - @wso2is/admin.login-flow.ai.v1@2.20.57
  - @wso2is/admin.oidc-scopes.v1@2.20.57
  - @wso2is/admin.organizations.v1@2.20.57
  - @wso2is/admin.roles.v2@2.20.57
  - @wso2is/admin.secrets.v1@2.20.57
  - @wso2is/admin.server-configurations.v1@2.20.57
  - @wso2is/admin.userstores.v1@2.20.57
  - @wso2is/admin.wsfed-configuration.v1@2.20.57
  - @wso2is/react-components@2.2.13
  - @wso2is/admin.core.v1@2.21.27
  - @wso2is/admin.authentication-flow-builder.v1@2.20.57
  - @wso2is/admin.api-resources.v2@2.20.57
  - @wso2is/form@2.0.72

## 2.21.26

### Patch Changes

- Updated dependencies [[`a0886211dba54c1c0266c24c5626f61657e6c209`](https://github.com/wso2/identity-apps/commit/a0886211dba54c1c0266c24c5626f61657e6c209)]:
  - @wso2is/admin.api-resources.v2@2.20.56
  - @wso2is/admin.core.v1@2.21.26
  - @wso2is/admin.roles.v2@2.20.56
  - @wso2is/admin.authentication-flow-builder.v1@2.20.56
  - @wso2is/admin.connections.v1@2.20.56
  - @wso2is/admin.console-settings.v1@2.20.56
  - @wso2is/admin.extensions.v1@2.21.26
  - @wso2is/admin.identity-providers.v1@2.20.56
  - @wso2is/admin.login-flow.ai.v1@2.20.56
  - @wso2is/admin.oidc-scopes.v1@2.20.56
  - @wso2is/admin.organizations.v1@2.20.56
  - @wso2is/admin.branding.v1@2.20.56
  - @wso2is/admin.claims.v1@2.20.56
  - @wso2is/admin.secrets.v1@2.20.56
  - @wso2is/admin.server-configurations.v1@2.20.56
  - @wso2is/admin.userstores.v1@2.20.56
  - @wso2is/admin.wsfed-configuration.v1@2.20.56

## 2.21.25

### Patch Changes

- [#6570](https://github.com/wso2/identity-apps/pull/6570) [`82bbbf2303853076342ef80ef7d987bed16df01f`](https://github.com/wso2/identity-apps/commit/82bbbf2303853076342ef80ef7d987bed16df01f) Thanks [@ImalshaG](https://github.com/ImalshaG)! - Load trusted app consent required config and handle consent UI according to it

- Updated dependencies [[`82bbbf2303853076342ef80ef7d987bed16df01f`](https://github.com/wso2/identity-apps/commit/82bbbf2303853076342ef80ef7d987bed16df01f)]:
  - @wso2is/admin.core.v1@2.21.25
  - @wso2is/i18n@2.4.8
  - @wso2is/admin.authentication-flow-builder.v1@2.20.55
  - @wso2is/admin.connections.v1@2.20.55
  - @wso2is/admin.console-settings.v1@2.20.55
  - @wso2is/admin.extensions.v1@2.21.25
  - @wso2is/admin.identity-providers.v1@2.20.55
  - @wso2is/admin.login-flow.ai.v1@2.20.55
  - @wso2is/admin.oidc-scopes.v1@2.20.55
  - @wso2is/admin.organizations.v1@2.20.55
  - @wso2is/admin.roles.v2@2.20.55
  - @wso2is/admin.api-resources.v2@2.20.55
  - @wso2is/admin.branding.v1@2.20.55
  - @wso2is/admin.claims.v1@2.20.55
  - @wso2is/admin.secrets.v1@2.20.55
  - @wso2is/admin.server-configurations.v1@2.20.55
  - @wso2is/admin.userstores.v1@2.20.55
  - @wso2is/admin.wsfed-configuration.v1@2.20.55
  - @wso2is/admin.authorization.v1@2.20.19

## 2.21.24

### Patch Changes

- Updated dependencies [[`1820d54f7dd5fa826c4747964fd2c1af9b7c3d8c`](https://github.com/wso2/identity-apps/commit/1820d54f7dd5fa826c4747964fd2c1af9b7c3d8c)]:
  - @wso2is/admin.core.v1@2.21.24
  - @wso2is/admin.api-resources.v2@2.20.54
  - @wso2is/admin.authentication-flow-builder.v1@2.20.54
  - @wso2is/admin.branding.v1@2.20.54
  - @wso2is/admin.claims.v1@2.20.54
  - @wso2is/admin.connections.v1@2.20.54
  - @wso2is/admin.console-settings.v1@2.20.54
  - @wso2is/admin.extensions.v1@2.21.24
  - @wso2is/admin.identity-providers.v1@2.20.54
  - @wso2is/admin.login-flow.ai.v1@2.20.54
  - @wso2is/admin.oidc-scopes.v1@2.20.54
  - @wso2is/admin.organizations.v1@2.20.54
  - @wso2is/admin.roles.v2@2.20.54
  - @wso2is/admin.secrets.v1@2.20.54
  - @wso2is/admin.server-configurations.v1@2.20.54
  - @wso2is/admin.userstores.v1@2.20.54
  - @wso2is/admin.wsfed-configuration.v1@2.20.54

## 2.21.23

### Patch Changes

- [#6553](https://github.com/wso2/identity-apps/pull/6553) [`a533e58d21d759f0a27d804f17b042a2819a8955`](https://github.com/wso2/identity-apps/commit/a533e58d21d759f0a27d804f17b042a2819a8955) Thanks [@ImalshaG](https://github.com/ImalshaG)! - Add Trusted Apps UI to application configurations

- Updated dependencies [[`a533e58d21d759f0a27d804f17b042a2819a8955`](https://github.com/wso2/identity-apps/commit/a533e58d21d759f0a27d804f17b042a2819a8955)]:
  - @wso2is/admin.extensions.v1@2.21.23
  - @wso2is/i18n@2.4.7
  - @wso2is/admin.authentication-flow-builder.v1@2.20.53
  - @wso2is/admin.connections.v1@2.20.53
  - @wso2is/admin.console-settings.v1@2.20.53
  - @wso2is/admin.core.v1@2.21.23
  - @wso2is/admin.identity-providers.v1@2.20.53
  - @wso2is/admin.login-flow.ai.v1@2.20.53
  - @wso2is/admin.oidc-scopes.v1@2.20.53
  - @wso2is/admin.organizations.v1@2.20.53
  - @wso2is/admin.roles.v2@2.20.53
  - @wso2is/admin.branding.v1@2.20.53
  - @wso2is/admin.claims.v1@2.20.53
  - @wso2is/admin.server-configurations.v1@2.20.53
  - @wso2is/admin.userstores.v1@2.20.53
  - @wso2is/admin.authorization.v1@2.20.18
  - @wso2is/admin.secrets.v1@2.20.53
  - @wso2is/admin.wsfed-configuration.v1@2.20.53
  - @wso2is/admin.api-resources.v2@2.20.53

## 2.21.22

### Patch Changes

- [#6409](https://github.com/wso2/identity-apps/pull/6409) [`1201f1179cda981617c35b6d9839abe768d5a394`](https://github.com/wso2/identity-apps/commit/1201f1179cda981617c35b6d9839abe768d5a394) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Add app-wise branding feature UI

- Updated dependencies [[`1201f1179cda981617c35b6d9839abe768d5a394`](https://github.com/wso2/identity-apps/commit/1201f1179cda981617c35b6d9839abe768d5a394)]:
  - @wso2is/admin.extensions.v1@2.21.22
  - @wso2is/admin.branding.v1@2.20.52
  - @wso2is/admin.authentication-flow-builder.v1@2.20.52
  - @wso2is/admin.connections.v1@2.20.52
  - @wso2is/admin.console-settings.v1@2.20.52
  - @wso2is/admin.core.v1@2.21.22
  - @wso2is/admin.identity-providers.v1@2.20.52
  - @wso2is/admin.login-flow.ai.v1@2.20.52
  - @wso2is/admin.oidc-scopes.v1@2.20.52
  - @wso2is/admin.organizations.v1@2.20.52
  - @wso2is/admin.roles.v2@2.20.52
  - @wso2is/admin.claims.v1@2.20.52
  - @wso2is/admin.server-configurations.v1@2.20.52
  - @wso2is/admin.userstores.v1@2.20.52
  - @wso2is/admin.authorization.v1@2.20.17
  - @wso2is/admin.secrets.v1@2.20.52
  - @wso2is/admin.wsfed-configuration.v1@2.20.52
  - @wso2is/react-components@2.2.12
  - @wso2is/admin.api-resources.v2@2.20.52
  - @wso2is/form@2.0.71

## 2.21.21

### Patch Changes

- Updated dependencies [[`8fa06039e0791823d9de3c290cb4e93557f77f81`](https://github.com/wso2/identity-apps/commit/8fa06039e0791823d9de3c290cb4e93557f77f81)]:
  - @wso2is/admin.connections.v1@2.20.51
  - @wso2is/admin.extensions.v1@2.21.21
  - @wso2is/admin.authentication-flow-builder.v1@2.20.51
  - @wso2is/admin.core.v1@2.21.21
  - @wso2is/admin.identity-providers.v1@2.20.51
  - @wso2is/admin.organizations.v1@2.20.51
  - @wso2is/admin.roles.v2@2.20.51
  - @wso2is/admin.claims.v1@2.20.51
  - @wso2is/admin.console-settings.v1@2.20.51
  - @wso2is/admin.server-configurations.v1@2.20.51
  - @wso2is/admin.userstores.v1@2.20.51
  - @wso2is/admin.login-flow.ai.v1@2.20.51
  - @wso2is/admin.oidc-scopes.v1@2.20.51
  - @wso2is/admin.api-resources.v2@2.20.51
  - @wso2is/admin.secrets.v1@2.20.51
  - @wso2is/admin.wsfed-configuration.v1@2.20.51

## 2.21.20

### Patch Changes

- [#6554](https://github.com/wso2/identity-apps/pull/6554) [`55402e8eeb65021310621f0f8c643effbdc805a5`](https://github.com/wso2/identity-apps/commit/55402e8eeb65021310621f0f8c643effbdc805a5) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Fix issue with API resource authorization wizard in application edit

- Updated dependencies [[`d376f489cceae4ab415dcf6ae1ffd536baa47f9a`](https://github.com/wso2/identity-apps/commit/d376f489cceae4ab415dcf6ae1ffd536baa47f9a)]:
  - @wso2is/admin.extensions.v1@2.21.20
  - @wso2is/admin.authentication-flow-builder.v1@2.20.50
  - @wso2is/admin.claims.v1@2.20.50
  - @wso2is/admin.connections.v1@2.20.50
  - @wso2is/admin.console-settings.v1@2.20.50
  - @wso2is/admin.core.v1@2.21.20
  - @wso2is/admin.identity-providers.v1@2.20.50
  - @wso2is/admin.organizations.v1@2.20.50
  - @wso2is/admin.roles.v2@2.20.50
  - @wso2is/admin.server-configurations.v1@2.20.50
  - @wso2is/admin.userstores.v1@2.20.50
  - @wso2is/admin.login-flow.ai.v1@2.20.50
  - @wso2is/admin.oidc-scopes.v1@2.20.50
  - @wso2is/admin.api-resources.v2@2.20.50
  - @wso2is/admin.secrets.v1@2.20.50
  - @wso2is/admin.wsfed-configuration.v1@2.20.50

## 2.21.19

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.claims.v1@2.20.49
  - @wso2is/admin.console-settings.v1@2.20.49
  - @wso2is/admin.core.v1@2.21.19
  - @wso2is/admin.extensions.v1@2.21.19
  - @wso2is/admin.organizations.v1@2.20.49
  - @wso2is/admin.roles.v2@2.20.49
  - @wso2is/admin.server-configurations.v1@2.20.49
  - @wso2is/admin.connections.v1@2.20.49
  - @wso2is/admin.identity-providers.v1@2.20.49
  - @wso2is/admin.login-flow.ai.v1@2.20.49
  - @wso2is/admin.oidc-scopes.v1@2.20.49
  - @wso2is/admin.api-resources.v2@2.20.49
  - @wso2is/admin.authentication-flow-builder.v1@2.20.49
  - @wso2is/admin.secrets.v1@2.20.49
  - @wso2is/admin.userstores.v1@2.20.49
  - @wso2is/admin.wsfed-configuration.v1@2.20.49

## 2.21.18

### Patch Changes

- Updated dependencies [[`1e079568c0ba1f4e158ec9a666df58c2f7c17d02`](https://github.com/wso2/identity-apps/commit/1e079568c0ba1f4e158ec9a666df58c2f7c17d02)]:
  - @wso2is/admin.identity-providers.v1@2.20.48
  - @wso2is/admin.connections.v1@2.20.48
  - @wso2is/admin.extensions.v1@2.21.18
  - @wso2is/admin.authentication-flow-builder.v1@2.20.48
  - @wso2is/admin.console-settings.v1@2.20.48
  - @wso2is/admin.core.v1@2.21.18
  - @wso2is/admin.login-flow.ai.v1@2.20.48
  - @wso2is/admin.organizations.v1@2.20.48
  - @wso2is/admin.roles.v2@2.20.48
  - @wso2is/admin.server-configurations.v1@2.20.48
  - @wso2is/admin.claims.v1@2.20.48
  - @wso2is/admin.userstores.v1@2.20.48
  - @wso2is/admin.oidc-scopes.v1@2.20.48
  - @wso2is/admin.api-resources.v2@2.20.48
  - @wso2is/admin.secrets.v1@2.20.48
  - @wso2is/admin.wsfed-configuration.v1@2.20.48

## 2.21.17

### Patch Changes

- Updated dependencies [[`c58df1f13afd6ccc28cc129518ac86bab6419744`](https://github.com/wso2/identity-apps/commit/c58df1f13afd6ccc28cc129518ac86bab6419744)]:
  - @wso2is/admin.extensions.v1@2.21.17
  - @wso2is/admin.authentication-flow-builder.v1@2.20.47
  - @wso2is/admin.claims.v1@2.20.47
  - @wso2is/admin.connections.v1@2.20.47
  - @wso2is/admin.console-settings.v1@2.20.47
  - @wso2is/admin.core.v1@2.21.17
  - @wso2is/admin.identity-providers.v1@2.20.47
  - @wso2is/admin.organizations.v1@2.20.47
  - @wso2is/admin.roles.v2@2.20.47
  - @wso2is/admin.server-configurations.v1@2.20.47
  - @wso2is/admin.userstores.v1@2.20.47
  - @wso2is/admin.login-flow.ai.v1@2.20.47
  - @wso2is/admin.oidc-scopes.v1@2.20.47
  - @wso2is/admin.api-resources.v2@2.20.47
  - @wso2is/admin.secrets.v1@2.20.47
  - @wso2is/admin.wsfed-configuration.v1@2.20.47

## 2.21.16

### Patch Changes

- Updated dependencies [[`85600f55bcb1db924b28681c903a4e98b9558116`](https://github.com/wso2/identity-apps/commit/85600f55bcb1db924b28681c903a4e98b9558116)]:
  - @wso2is/react-components@2.2.11
  - @wso2is/access-control@3.0.11
  - @wso2is/validation@2.0.6
  - @wso2is/forms@2.0.41
  - @wso2is/core@2.0.51
  - @wso2is/form@2.0.70
  - @wso2is/i18n@2.4.6
  - @wso2is/admin.api-resources.v2@2.20.46
  - @wso2is/admin.authentication-flow-builder.v1@2.20.46
  - @wso2is/admin.authorization.v1@2.20.16
  - @wso2is/admin.claims.v1@2.20.46
  - @wso2is/admin.connections.v1@2.20.46
  - @wso2is/admin.console-settings.v1@2.20.46
  - @wso2is/admin.core.v1@2.21.16
  - @wso2is/admin.extensions.v1@2.21.16
  - @wso2is/admin.identity-providers.v1@2.20.46
  - @wso2is/admin.login-flow.ai.v1@2.20.46
  - @wso2is/admin.oidc-scopes.v1@2.20.46
  - @wso2is/admin.organizations.v1@2.20.46
  - @wso2is/admin.roles.v2@2.20.46
  - @wso2is/admin.secrets.v1@2.20.46
  - @wso2is/admin.server-configurations.v1@2.20.46
  - @wso2is/admin.userstores.v1@2.20.46
  - @wso2is/admin.wsfed-configuration.v1@2.20.46

## 2.21.15

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.21.15
  - @wso2is/admin.extensions.v1@2.21.15
  - @wso2is/admin.organizations.v1@2.20.45
  - @wso2is/admin.api-resources.v2@2.20.45
  - @wso2is/admin.authentication-flow-builder.v1@2.20.45
  - @wso2is/admin.claims.v1@2.20.45
  - @wso2is/admin.connections.v1@2.20.45
  - @wso2is/admin.console-settings.v1@2.20.45
  - @wso2is/admin.identity-providers.v1@2.20.45
  - @wso2is/admin.login-flow.ai.v1@2.20.45
  - @wso2is/admin.oidc-scopes.v1@2.20.45
  - @wso2is/admin.roles.v2@2.20.45
  - @wso2is/admin.secrets.v1@2.20.45
  - @wso2is/admin.server-configurations.v1@2.20.45
  - @wso2is/admin.userstores.v1@2.20.45
  - @wso2is/admin.wsfed-configuration.v1@2.20.45

## 2.21.14

### Patch Changes

- Updated dependencies [[`2ba92ddb826fded335a6264d598a5183dc5d79d0`](https://github.com/wso2/identity-apps/commit/2ba92ddb826fded335a6264d598a5183dc5d79d0)]:
  - @wso2is/admin.extensions.v1@2.21.14
  - @wso2is/admin.authentication-flow-builder.v1@2.20.44
  - @wso2is/admin.claims.v1@2.20.44
  - @wso2is/admin.connections.v1@2.20.44
  - @wso2is/admin.console-settings.v1@2.20.44
  - @wso2is/admin.core.v1@2.21.14
  - @wso2is/admin.identity-providers.v1@2.20.44
  - @wso2is/admin.organizations.v1@2.20.44
  - @wso2is/admin.roles.v2@2.20.44
  - @wso2is/admin.server-configurations.v1@2.20.44
  - @wso2is/admin.userstores.v1@2.20.44
  - @wso2is/admin.login-flow.ai.v1@2.20.44
  - @wso2is/admin.oidc-scopes.v1@2.20.44
  - @wso2is/admin.api-resources.v2@2.20.44
  - @wso2is/admin.secrets.v1@2.20.44
  - @wso2is/admin.wsfed-configuration.v1@2.20.44

## 2.21.13

### Patch Changes

- Updated dependencies [[`f19ab7f15f718590204385c8522e3fc83a6055b3`](https://github.com/wso2/identity-apps/commit/f19ab7f15f718590204385c8522e3fc83a6055b3)]:
  - @wso2is/admin.extensions.v1@2.21.13
  - @wso2is/admin.authentication-flow-builder.v1@2.20.43
  - @wso2is/admin.claims.v1@2.20.43
  - @wso2is/admin.connections.v1@2.20.43
  - @wso2is/admin.console-settings.v1@2.20.43
  - @wso2is/admin.core.v1@2.21.13
  - @wso2is/admin.identity-providers.v1@2.20.43
  - @wso2is/admin.organizations.v1@2.20.43
  - @wso2is/admin.roles.v2@2.20.43
  - @wso2is/admin.server-configurations.v1@2.20.43
  - @wso2is/admin.userstores.v1@2.20.43
  - @wso2is/admin.login-flow.ai.v1@2.20.43
  - @wso2is/admin.oidc-scopes.v1@2.20.43
  - @wso2is/admin.api-resources.v2@2.20.43
  - @wso2is/admin.secrets.v1@2.20.43
  - @wso2is/admin.wsfed-configuration.v1@2.20.43

## 2.21.12

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.21.12
  - @wso2is/admin.extensions.v1@2.21.12
  - @wso2is/admin.console-settings.v1@2.20.42
  - @wso2is/admin.organizations.v1@2.20.42
  - @wso2is/admin.api-resources.v2@2.20.42
  - @wso2is/admin.authentication-flow-builder.v1@2.20.42
  - @wso2is/admin.claims.v1@2.20.42
  - @wso2is/admin.connections.v1@2.20.42
  - @wso2is/admin.identity-providers.v1@2.20.42
  - @wso2is/admin.login-flow.ai.v1@2.20.42
  - @wso2is/admin.oidc-scopes.v1@2.20.42
  - @wso2is/admin.roles.v2@2.20.42
  - @wso2is/admin.secrets.v1@2.20.42
  - @wso2is/admin.server-configurations.v1@2.20.42
  - @wso2is/admin.userstores.v1@2.20.42
  - @wso2is/admin.wsfed-configuration.v1@2.20.42

## 2.21.11

### Patch Changes

- [#6509](https://github.com/wso2/identity-apps/pull/6509) [`df3842a93f108a90146d8e8b9b1bb90fc6a32465`](https://github.com/wso2/identity-apps/commit/df3842a93f108a90146d8e8b9b1bb90fc6a32465) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Clean up identity-providers extension configs

- Updated dependencies [[`df3842a93f108a90146d8e8b9b1bb90fc6a32465`](https://github.com/wso2/identity-apps/commit/df3842a93f108a90146d8e8b9b1bb90fc6a32465), [`fb99538a3379188e56c3a537281a2ba880c34804`](https://github.com/wso2/identity-apps/commit/fb99538a3379188e56c3a537281a2ba880c34804)]:
  - @wso2is/admin.identity-providers.v1@2.20.41
  - @wso2is/admin.connections.v1@2.20.41
  - @wso2is/admin.extensions.v1@2.21.11
  - @wso2is/admin.claims.v1@2.20.41
  - @wso2is/i18n@2.4.5
  - @wso2is/admin.authentication-flow-builder.v1@2.20.41
  - @wso2is/admin.console-settings.v1@2.20.41
  - @wso2is/admin.core.v1@2.21.11
  - @wso2is/admin.login-flow.ai.v1@2.20.41
  - @wso2is/admin.organizations.v1@2.20.41
  - @wso2is/admin.roles.v2@2.20.41
  - @wso2is/admin.server-configurations.v1@2.20.41
  - @wso2is/admin.oidc-scopes.v1@2.20.41
  - @wso2is/admin.userstores.v1@2.20.41
  - @wso2is/admin.authorization.v1@2.20.15
  - @wso2is/admin.secrets.v1@2.20.41
  - @wso2is/admin.wsfed-configuration.v1@2.20.41
  - @wso2is/admin.api-resources.v2@2.20.41

## 2.21.10

### Patch Changes

- Updated dependencies [[`dea861307c887c802107a741662d0413399aba03`](https://github.com/wso2/identity-apps/commit/dea861307c887c802107a741662d0413399aba03)]:
  - @wso2is/admin.extensions.v1@2.21.10
  - @wso2is/admin.authentication-flow-builder.v1@2.20.40
  - @wso2is/admin.claims.v1@2.20.40
  - @wso2is/admin.connections.v1@2.20.40
  - @wso2is/admin.console-settings.v1@2.20.40
  - @wso2is/admin.core.v1@2.21.10
  - @wso2is/admin.identity-providers.v1@2.20.40
  - @wso2is/admin.organizations.v1@2.20.40
  - @wso2is/admin.roles.v2@2.20.40
  - @wso2is/admin.server-configurations.v1@2.20.40
  - @wso2is/admin.userstores.v1@2.20.40
  - @wso2is/admin.login-flow.ai.v1@2.20.40
  - @wso2is/admin.oidc-scopes.v1@2.20.40
  - @wso2is/admin.api-resources.v2@2.20.40
  - @wso2is/admin.secrets.v1@2.20.40
  - @wso2is/admin.wsfed-configuration.v1@2.20.40

## 2.21.9

### Patch Changes

- Updated dependencies [[`2a0f4df1570a146aaf079cfc50b2fb52ff3c9465`](https://github.com/wso2/identity-apps/commit/2a0f4df1570a146aaf079cfc50b2fb52ff3c9465)]:
  - @wso2is/i18n@2.4.4
  - @wso2is/admin.core.v1@2.21.9
  - @wso2is/admin.authorization.v1@2.20.14
  - @wso2is/admin.claims.v1@2.20.39
  - @wso2is/admin.connections.v1@2.20.39
  - @wso2is/admin.console-settings.v1@2.20.39
  - @wso2is/admin.extensions.v1@2.21.9
  - @wso2is/admin.identity-providers.v1@2.20.39
  - @wso2is/admin.login-flow.ai.v1@2.20.39
  - @wso2is/admin.oidc-scopes.v1@2.20.39
  - @wso2is/admin.organizations.v1@2.20.39
  - @wso2is/admin.roles.v2@2.20.39
  - @wso2is/admin.secrets.v1@2.20.39
  - @wso2is/admin.server-configurations.v1@2.20.39
  - @wso2is/admin.userstores.v1@2.20.39
  - @wso2is/admin.wsfed-configuration.v1@2.20.39
  - @wso2is/admin.api-resources.v2@2.20.39
  - @wso2is/admin.authentication-flow-builder.v1@2.20.39

## 2.21.8

### Patch Changes

- [#6495](https://github.com/wso2/identity-apps/pull/6495) [`6cbe0406657561063905c5c35e6981f16ef87387`](https://github.com/wso2/identity-apps/commit/6cbe0406657561063905c5c35e6981f16ef87387) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Clean up identity providers extension configs

- Updated dependencies [[`6cbe0406657561063905c5c35e6981f16ef87387`](https://github.com/wso2/identity-apps/commit/6cbe0406657561063905c5c35e6981f16ef87387)]:
  - @wso2is/admin.authentication-flow-builder.v1@2.20.38
  - @wso2is/admin.identity-providers.v1@2.20.38
  - @wso2is/admin.connections.v1@2.20.38
  - @wso2is/admin.extensions.v1@2.21.8
  - @wso2is/admin.core.v1@2.21.8
  - @wso2is/admin.console-settings.v1@2.20.38
  - @wso2is/admin.login-flow.ai.v1@2.20.38
  - @wso2is/admin.organizations.v1@2.20.38
  - @wso2is/admin.roles.v2@2.20.38
  - @wso2is/admin.server-configurations.v1@2.20.38
  - @wso2is/admin.oidc-scopes.v1@2.20.38
  - @wso2is/admin.claims.v1@2.20.38
  - @wso2is/admin.userstores.v1@2.20.38
  - @wso2is/admin.api-resources.v2@2.20.38
  - @wso2is/admin.secrets.v1@2.20.38
  - @wso2is/admin.wsfed-configuration.v1@2.20.38

## 2.21.7

### Patch Changes

- Updated dependencies [[`14c6c8a32fd3743db494423cc0535f84dfc8e023`](https://github.com/wso2/identity-apps/commit/14c6c8a32fd3743db494423cc0535f84dfc8e023)]:
  - @wso2is/admin.identity-providers.v1@2.20.37
  - @wso2is/admin.roles.v2@2.20.37
  - @wso2is/admin.authentication-flow-builder.v1@2.20.37
  - @wso2is/admin.connections.v1@2.20.37
  - @wso2is/admin.console-settings.v1@2.20.37
  - @wso2is/admin.core.v1@2.21.7
  - @wso2is/admin.extensions.v1@2.21.7
  - @wso2is/admin.login-flow.ai.v1@2.20.37
  - @wso2is/admin.organizations.v1@2.20.37
  - @wso2is/admin.server-configurations.v1@2.20.37
  - @wso2is/admin.oidc-scopes.v1@2.20.37
  - @wso2is/admin.api-resources.v2@2.20.37
  - @wso2is/admin.claims.v1@2.20.37
  - @wso2is/admin.secrets.v1@2.20.37
  - @wso2is/admin.userstores.v1@2.20.37
  - @wso2is/admin.wsfed-configuration.v1@2.20.37

## 2.21.6

### Patch Changes

- Updated dependencies [[`e44d40bd90aeb8b04042aa3b4836f9b4883d0e34`](https://github.com/wso2/identity-apps/commit/e44d40bd90aeb8b04042aa3b4836f9b4883d0e34)]:
  - @wso2is/i18n@2.4.3
  - @wso2is/admin.authorization.v1@2.20.13
  - @wso2is/admin.claims.v1@2.20.36
  - @wso2is/admin.connections.v1@2.20.36
  - @wso2is/admin.console-settings.v1@2.20.36
  - @wso2is/admin.core.v1@2.21.6
  - @wso2is/admin.extensions.v1@2.21.6
  - @wso2is/admin.identity-providers.v1@2.20.36
  - @wso2is/admin.login-flow.ai.v1@2.20.36
  - @wso2is/admin.oidc-scopes.v1@2.20.36
  - @wso2is/admin.organizations.v1@2.20.36
  - @wso2is/admin.roles.v2@2.20.36
  - @wso2is/admin.secrets.v1@2.20.36
  - @wso2is/admin.server-configurations.v1@2.20.36
  - @wso2is/admin.userstores.v1@2.20.36
  - @wso2is/admin.wsfed-configuration.v1@2.20.36
  - @wso2is/admin.authentication-flow-builder.v1@2.20.36
  - @wso2is/admin.api-resources.v2@2.20.36

## 2.21.5

### Patch Changes

- [#6490](https://github.com/wso2/identity-apps/pull/6490) [`b1e9c3064894e54fce5dcaa9c5afcf3be68cde49`](https://github.com/wso2/identity-apps/commit/b1e9c3064894e54fce5dcaa9c5afcf3be68cde49) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Clean up identity-providers feature

- Updated dependencies [[`b1e9c3064894e54fce5dcaa9c5afcf3be68cde49`](https://github.com/wso2/identity-apps/commit/b1e9c3064894e54fce5dcaa9c5afcf3be68cde49)]:
  - @wso2is/admin.identity-providers.v1@2.20.35
  - @wso2is/admin.connections.v1@2.20.35
  - @wso2is/admin.extensions.v1@2.21.5
  - @wso2is/admin.core.v1@2.21.5
  - @wso2is/admin.authentication-flow-builder.v1@2.20.35
  - @wso2is/admin.console-settings.v1@2.20.35
  - @wso2is/admin.login-flow.ai.v1@2.20.35
  - @wso2is/admin.organizations.v1@2.20.35
  - @wso2is/admin.roles.v2@2.20.35
  - @wso2is/admin.server-configurations.v1@2.20.35
  - @wso2is/admin.oidc-scopes.v1@2.20.35
  - @wso2is/admin.claims.v1@2.20.35
  - @wso2is/admin.userstores.v1@2.20.35
  - @wso2is/admin.api-resources.v2@2.20.35
  - @wso2is/admin.secrets.v1@2.20.35
  - @wso2is/admin.wsfed-configuration.v1@2.20.35
  - @wso2is/admin.authorization.v1@2.20.12
  - @wso2is/react-components@2.2.10
  - @wso2is/form@2.0.69

## 2.21.4

### Patch Changes

- [#6457](https://github.com/wso2/identity-apps/pull/6457) [`724b808017d8ed4649eb672ba53d95dc59251741`](https://github.com/wso2/identity-apps/commit/724b808017d8ed4649eb672ba53d95dc59251741) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Clean up identity-providers feature

- Updated dependencies [[`724b808017d8ed4649eb672ba53d95dc59251741`](https://github.com/wso2/identity-apps/commit/724b808017d8ed4649eb672ba53d95dc59251741)]:
  - @wso2is/admin.authentication-flow-builder.v1@2.20.34
  - @wso2is/admin.identity-providers.v1@2.20.34
  - @wso2is/admin.connections.v1@2.20.34
  - @wso2is/admin.extensions.v1@2.21.4
  - @wso2is/admin.console-settings.v1@2.20.34
  - @wso2is/admin.core.v1@2.21.4
  - @wso2is/admin.login-flow.ai.v1@2.20.34
  - @wso2is/admin.organizations.v1@2.20.34
  - @wso2is/admin.roles.v2@2.20.34
  - @wso2is/admin.server-configurations.v1@2.20.34
  - @wso2is/admin.oidc-scopes.v1@2.20.34
  - @wso2is/admin.claims.v1@2.20.34
  - @wso2is/admin.userstores.v1@2.20.34
  - @wso2is/admin.api-resources.v2@2.20.34
  - @wso2is/admin.secrets.v1@2.20.34
  - @wso2is/admin.wsfed-configuration.v1@2.20.34

## 2.21.3

### Patch Changes

- Updated dependencies [[`6cd6be837b6bee2ba92bb745bf9470f47d080a90`](https://github.com/wso2/identity-apps/commit/6cd6be837b6bee2ba92bb745bf9470f47d080a90)]:
  - @wso2is/admin.extensions.v1@2.21.3
  - @wso2is/admin.authentication-flow-builder.v1@2.20.33
  - @wso2is/admin.claims.v1@2.20.33
  - @wso2is/admin.connections.v1@2.20.33
  - @wso2is/admin.console-settings.v1@2.20.33
  - @wso2is/admin.core.v1@2.21.3
  - @wso2is/admin.identity-providers.v1@2.20.33
  - @wso2is/admin.organizations.v1@2.20.33
  - @wso2is/admin.roles.v2@2.20.33
  - @wso2is/admin.server-configurations.v1@2.20.33
  - @wso2is/admin.userstores.v1@2.20.33
  - @wso2is/admin.login-flow.ai.v1@2.20.33
  - @wso2is/admin.oidc-scopes.v1@2.20.33
  - @wso2is/admin.api-resources.v2@2.20.33
  - @wso2is/admin.secrets.v1@2.20.33
  - @wso2is/admin.wsfed-configuration.v1@2.20.33

## 2.21.2

### Patch Changes

- [#6478](https://github.com/wso2/identity-apps/pull/6478) [`d6a846aec10597470a11ecce90c27cdf0c6b240d`](https://github.com/wso2/identity-apps/commit/d6a846aec10597470a11ecce90c27cdf0c6b240d) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Remove legacyAuthzRuntime config from the codebase

- Updated dependencies [[`d6a846aec10597470a11ecce90c27cdf0c6b240d`](https://github.com/wso2/identity-apps/commit/d6a846aec10597470a11ecce90c27cdf0c6b240d), [`1e59bc54a206b22f49ddeae4ef3645e5ca351188`](https://github.com/wso2/identity-apps/commit/1e59bc54a206b22f49ddeae4ef3645e5ca351188)]:
  - @wso2is/admin.authorization.v1@2.20.11
  - @wso2is/admin.organizations.v1@2.20.32
  - @wso2is/admin.extensions.v1@2.21.2
  - @wso2is/admin.roles.v2@2.20.32
  - @wso2is/admin.core.v1@2.21.2
  - @wso2is/access-control@3.0.10
  - @wso2is/core@2.0.50
  - @wso2is/admin.server-configurations.v1@2.20.32
  - @wso2is/i18n@2.4.2
  - @wso2is/admin.console-settings.v1@2.20.32
  - @wso2is/admin.authentication-flow-builder.v1@2.20.32
  - @wso2is/admin.connections.v1@2.20.32
  - @wso2is/admin.identity-providers.v1@2.20.32
  - @wso2is/admin.login-flow.ai.v1@2.20.32
  - @wso2is/admin.oidc-scopes.v1@2.20.32
  - @wso2is/admin.claims.v1@2.20.32
  - @wso2is/admin.userstores.v1@2.20.32
  - @wso2is/admin.api-resources.v2@2.20.32
  - @wso2is/admin.secrets.v1@2.20.32
  - @wso2is/admin.wsfed-configuration.v1@2.20.32
  - @wso2is/form@2.0.68
  - @wso2is/forms@2.0.40
  - @wso2is/react-components@2.2.9

## 2.21.1

### Patch Changes

- Updated dependencies [[`2539cb9a769fdeedb6c44985dd76fee91114ced6`](https://github.com/wso2/identity-apps/commit/2539cb9a769fdeedb6c44985dd76fee91114ced6), [`0215c1a74a2f8940d7049e54ec2425b996e50d78`](https://github.com/wso2/identity-apps/commit/0215c1a74a2f8940d7049e54ec2425b996e50d78), [`96825bedeec223ce201800cdef1c9bf736770e52`](https://github.com/wso2/identity-apps/commit/96825bedeec223ce201800cdef1c9bf736770e52)]:
  - @wso2is/i18n@2.4.1
  - @wso2is/core@2.0.49
  - @wso2is/admin.api-resources.v2@2.20.31
  - @wso2is/admin.authorization.v1@2.20.10
  - @wso2is/admin.claims.v1@2.20.31
  - @wso2is/admin.connections.v1@2.20.31
  - @wso2is/admin.console-settings.v1@2.20.31
  - @wso2is/admin.core.v1@2.21.1
  - @wso2is/admin.extensions.v1@2.21.1
  - @wso2is/admin.identity-providers.v1@2.20.31
  - @wso2is/admin.login-flow.ai.v1@2.20.31
  - @wso2is/admin.oidc-scopes.v1@2.20.31
  - @wso2is/admin.organizations.v1@2.20.31
  - @wso2is/admin.roles.v2@2.20.31
  - @wso2is/admin.secrets.v1@2.20.31
  - @wso2is/admin.server-configurations.v1@2.20.31
  - @wso2is/admin.userstores.v1@2.20.31
  - @wso2is/admin.wsfed-configuration.v1@2.20.31
  - @wso2is/admin.authentication-flow-builder.v1@2.20.31
  - @wso2is/access-control@3.0.9
  - @wso2is/form@2.0.67
  - @wso2is/forms@2.0.39
  - @wso2is/react-components@2.2.8

## 2.21.0

### Minor Changes

- [#5964](https://github.com/wso2/identity-apps/pull/5964) [`b339d3a607f060015b115a90219989d663ec02bf`](https://github.com/wso2/identity-apps/commit/b339d3a607f060015b115a90219989d663ec02bf) Thanks [@anjuchamantha](https://github.com/anjuchamantha)! - Adding a new page with tenant-wise DCR configurations

### Patch Changes

- Updated dependencies [[`5fb9e9e3037d4f04e586e4fd9c39d577b994c4b1`](https://github.com/wso2/identity-apps/commit/5fb9e9e3037d4f04e586e4fd9c39d577b994c4b1), [`b339d3a607f060015b115a90219989d663ec02bf`](https://github.com/wso2/identity-apps/commit/b339d3a607f060015b115a90219989d663ec02bf)]:
  - @wso2is/admin.extensions.v1@2.21.0
  - @wso2is/admin.core.v1@2.21.0
  - @wso2is/i18n@2.4.0
  - @wso2is/admin.authentication-flow-builder.v1@2.20.30
  - @wso2is/admin.claims.v1@2.20.30
  - @wso2is/admin.connections.v1@2.20.30
  - @wso2is/admin.console-settings.v1@2.20.30
  - @wso2is/admin.identity-providers.v1@2.20.30
  - @wso2is/admin.organizations.v1@2.20.30
  - @wso2is/admin.roles.v2@2.20.30
  - @wso2is/admin.server-configurations.v1@2.20.30
  - @wso2is/admin.userstores.v1@2.20.30
  - @wso2is/admin.login-flow.ai.v1@2.20.30
  - @wso2is/admin.oidc-scopes.v1@2.20.30
  - @wso2is/admin.api-resources.v2@2.20.30
  - @wso2is/admin.secrets.v1@2.20.30
  - @wso2is/admin.wsfed-configuration.v1@2.20.30
  - @wso2is/admin.authorization.v1@2.20.9

## 2.20.29

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.20.29
  - @wso2is/admin.api-resources.v2@2.20.29
  - @wso2is/admin.authentication-flow-builder.v1@2.20.29
  - @wso2is/admin.claims.v1@2.20.29
  - @wso2is/admin.connections.v1@2.20.29
  - @wso2is/admin.console-settings.v1@2.20.29
  - @wso2is/admin.extensions.v1@2.20.29
  - @wso2is/admin.identity-providers.v1@2.20.29
  - @wso2is/admin.login-flow.ai.v1@2.20.29
  - @wso2is/admin.oidc-scopes.v1@2.20.29
  - @wso2is/admin.organizations.v1@2.20.29
  - @wso2is/admin.roles.v2@2.20.29
  - @wso2is/admin.secrets.v1@2.20.29
  - @wso2is/admin.server-configurations.v1@2.20.29
  - @wso2is/admin.userstores.v1@2.20.29
  - @wso2is/admin.wsfed-configuration.v1@2.20.29

## 2.20.28

### Patch Changes

- [#6467](https://github.com/wso2/identity-apps/pull/6467) [`3bd1bdc4d403f3d4cd06a05813394fba91721e85`](https://github.com/wso2/identity-apps/commit/3bd1bdc4d403f3d4cd06a05813394fba91721e85) Thanks [@Avarjana](https://github.com/Avarjana)! - Add m2m and custom application doc links

- Updated dependencies [[`6f31b8cffa067bfd9c6df26ef425375c528985a6`](https://github.com/wso2/identity-apps/commit/6f31b8cffa067bfd9c6df26ef425375c528985a6), [`0d2c754bd252c3933db2709a5220240efa8bdd96`](https://github.com/wso2/identity-apps/commit/0d2c754bd252c3933db2709a5220240efa8bdd96), [`3bd1bdc4d403f3d4cd06a05813394fba91721e85`](https://github.com/wso2/identity-apps/commit/3bd1bdc4d403f3d4cd06a05813394fba91721e85)]:
  - @wso2is/admin.console-settings.v1@2.20.28
  - @wso2is/admin.extensions.v1@2.20.28
  - @wso2is/admin.connections.v1@2.20.28
  - @wso2is/admin.core.v1@2.20.28
  - @wso2is/admin.authentication-flow-builder.v1@2.20.28
  - @wso2is/admin.claims.v1@2.20.28
  - @wso2is/admin.identity-providers.v1@2.20.28
  - @wso2is/admin.organizations.v1@2.20.28
  - @wso2is/admin.roles.v2@2.20.28
  - @wso2is/admin.server-configurations.v1@2.20.28
  - @wso2is/admin.userstores.v1@2.20.28
  - @wso2is/admin.login-flow.ai.v1@2.20.28
  - @wso2is/admin.oidc-scopes.v1@2.20.28
  - @wso2is/admin.api-resources.v2@2.20.28
  - @wso2is/admin.secrets.v1@2.20.28
  - @wso2is/admin.wsfed-configuration.v1@2.20.28

## 2.20.27

### Patch Changes

- Updated dependencies [[`4b2a916ee2a152d9158f2f6746da35c5f0ec1e0d`](https://github.com/wso2/identity-apps/commit/4b2a916ee2a152d9158f2f6746da35c5f0ec1e0d)]:
  - @wso2is/admin.extensions.v1@2.20.27
  - @wso2is/admin.claims.v1@2.20.27
  - @wso2is/admin.console-settings.v1@2.20.27
  - @wso2is/admin.core.v1@2.20.27
  - @wso2is/admin.organizations.v1@2.20.27
  - @wso2is/admin.roles.v2@2.20.27
  - @wso2is/admin.server-configurations.v1@2.20.27
  - @wso2is/admin.authentication-flow-builder.v1@2.20.27
  - @wso2is/admin.connections.v1@2.20.27
  - @wso2is/admin.identity-providers.v1@2.20.27
  - @wso2is/admin.userstores.v1@2.20.27
  - @wso2is/admin.login-flow.ai.v1@2.20.27
  - @wso2is/admin.oidc-scopes.v1@2.20.27
  - @wso2is/admin.api-resources.v2@2.20.27
  - @wso2is/admin.secrets.v1@2.20.27
  - @wso2is/admin.wsfed-configuration.v1@2.20.27

## 2.20.26

### Patch Changes

- [#6446](https://github.com/wso2/identity-apps/pull/6446) [`b5fcdf028e090f8e5cbc589d2d75af0527b2ff49`](https://github.com/wso2/identity-apps/commit/b5fcdf028e090f8e5cbc589d2d75af0527b2ff49) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Fix broken navigation to application roles tab

- Updated dependencies [[`b5fcdf028e090f8e5cbc589d2d75af0527b2ff49`](https://github.com/wso2/identity-apps/commit/b5fcdf028e090f8e5cbc589d2d75af0527b2ff49), [`31d2e8976ff8d02de3409840b979301ae8a2ea27`](https://github.com/wso2/identity-apps/commit/31d2e8976ff8d02de3409840b979301ae8a2ea27), [`70604ae98b23ca3d9c061c56c5bad7a6d144c0f4`](https://github.com/wso2/identity-apps/commit/70604ae98b23ca3d9c061c56c5bad7a6d144c0f4), [`305f37225bcb656a16ce616e0a48b3c27c7da3ab`](https://github.com/wso2/identity-apps/commit/305f37225bcb656a16ce616e0a48b3c27c7da3ab)]:
  - @wso2is/admin.roles.v2@2.20.26
  - @wso2is/admin.server-configurations.v1@2.20.26
  - @wso2is/admin.extensions.v1@2.20.26
  - @wso2is/i18n@2.3.9
  - @wso2is/admin.authentication-flow-builder.v1@2.20.26
  - @wso2is/admin.connections.v1@2.20.26
  - @wso2is/admin.console-settings.v1@2.20.26
  - @wso2is/admin.core.v1@2.20.26
  - @wso2is/admin.identity-providers.v1@2.20.26
  - @wso2is/admin.login-flow.ai.v1@2.20.26
  - @wso2is/admin.oidc-scopes.v1@2.20.26
  - @wso2is/admin.organizations.v1@2.20.26
  - @wso2is/admin.claims.v1@2.20.26
  - @wso2is/admin.userstores.v1@2.20.26
  - @wso2is/admin.authorization.v1@2.20.8
  - @wso2is/admin.secrets.v1@2.20.26
  - @wso2is/admin.wsfed-configuration.v1@2.20.26
  - @wso2is/admin.api-resources.v2@2.20.26

## 2.20.25

### Patch Changes

- Updated dependencies [[`9b3e0fdb829ec2f4bb9000f599ad2b1153a03642`](https://github.com/wso2/identity-apps/commit/9b3e0fdb829ec2f4bb9000f599ad2b1153a03642), [`76d6a48c92070eb6716197c5488f16fce7dc8bf2`](https://github.com/wso2/identity-apps/commit/76d6a48c92070eb6716197c5488f16fce7dc8bf2)]:
  - @wso2is/admin.core.v1@2.20.25
  - @wso2is/admin.api-resources.v2@2.20.25
  - @wso2is/admin.authentication-flow-builder.v1@2.20.25
  - @wso2is/admin.claims.v1@2.20.25
  - @wso2is/admin.connections.v1@2.20.25
  - @wso2is/admin.console-settings.v1@2.20.25
  - @wso2is/admin.extensions.v1@2.20.25
  - @wso2is/admin.identity-providers.v1@2.20.25
  - @wso2is/admin.login-flow.ai.v1@2.20.25
  - @wso2is/admin.oidc-scopes.v1@2.20.25
  - @wso2is/admin.organizations.v1@2.20.25
  - @wso2is/admin.roles.v2@2.20.25
  - @wso2is/admin.secrets.v1@2.20.25
  - @wso2is/admin.server-configurations.v1@2.20.25
  - @wso2is/admin.userstores.v1@2.20.25
  - @wso2is/admin.wsfed-configuration.v1@2.20.25

## 2.20.24

### Patch Changes

- [#6425](https://github.com/wso2/identity-apps/pull/6425) [`1aedc77eff0290d8263e290fef298039e4c98e34`](https://github.com/wso2/identity-apps/commit/1aedc77eff0290d8263e290fef298039e4c98e34) Thanks [@Yasasr1](https://github.com/Yasasr1)! - Enable simplified my account settings by default

- Updated dependencies [[`1aedc77eff0290d8263e290fef298039e4c98e34`](https://github.com/wso2/identity-apps/commit/1aedc77eff0290d8263e290fef298039e4c98e34)]:
  - @wso2is/admin.extensions.v1@2.20.24
  - @wso2is/admin.authentication-flow-builder.v1@2.20.24
  - @wso2is/admin.connections.v1@2.20.24
  - @wso2is/admin.console-settings.v1@2.20.24
  - @wso2is/admin.core.v1@2.20.24
  - @wso2is/admin.identity-providers.v1@2.20.24
  - @wso2is/admin.login-flow.ai.v1@2.20.24
  - @wso2is/admin.oidc-scopes.v1@2.20.24
  - @wso2is/admin.organizations.v1@2.20.24
  - @wso2is/admin.roles.v2@2.20.24
  - @wso2is/admin.claims.v1@2.20.24
  - @wso2is/admin.server-configurations.v1@2.20.24
  - @wso2is/admin.userstores.v1@2.20.24
  - @wso2is/admin.api-resources.v2@2.20.24
  - @wso2is/admin.secrets.v1@2.20.24
  - @wso2is/admin.wsfed-configuration.v1@2.20.24

## 2.20.23

### Patch Changes

- [#6428](https://github.com/wso2/identity-apps/pull/6428) [`08b11da87c09aa0b1cbcd400b4efaef0ca418513`](https://github.com/wso2/identity-apps/commit/08b11da87c09aa0b1cbcd400b4efaef0ca418513) Thanks [@dasuni-30](https://github.com/dasuni-30)! - Fix broken i18n in add authenticator modal

- Updated dependencies []:
  - @wso2is/admin.authentication-flow-builder.v1@2.20.23
  - @wso2is/admin.connections.v1@2.20.23
  - @wso2is/admin.console-settings.v1@2.20.23
  - @wso2is/admin.core.v1@2.20.23
  - @wso2is/admin.extensions.v1@2.20.23
  - @wso2is/admin.identity-providers.v1@2.20.23
  - @wso2is/admin.login-flow.ai.v1@2.20.23
  - @wso2is/admin.oidc-scopes.v1@2.20.23
  - @wso2is/admin.organizations.v1@2.20.23
  - @wso2is/admin.roles.v2@2.20.23
  - @wso2is/admin.api-resources.v2@2.20.23
  - @wso2is/admin.claims.v1@2.20.23
  - @wso2is/admin.secrets.v1@2.20.23
  - @wso2is/admin.server-configurations.v1@2.20.23
  - @wso2is/admin.userstores.v1@2.20.23
  - @wso2is/admin.wsfed-configuration.v1@2.20.23

## 2.20.22

### Patch Changes

- Updated dependencies [[`7b935a53556b71947711536e95f548b28aa69eaf`](https://github.com/wso2/identity-apps/commit/7b935a53556b71947711536e95f548b28aa69eaf), [`226ab7f3e1d7608f4eaa11365841b99de92f5143`](https://github.com/wso2/identity-apps/commit/226ab7f3e1d7608f4eaa11365841b99de92f5143)]:
  - @wso2is/admin.core.v1@2.20.22
  - @wso2is/admin.login-flow.ai.v1@2.20.22
  - @wso2is/admin.api-resources.v2@2.20.22
  - @wso2is/admin.authentication-flow-builder.v1@2.20.22
  - @wso2is/admin.claims.v1@2.20.22
  - @wso2is/admin.connections.v1@2.20.22
  - @wso2is/admin.console-settings.v1@2.20.22
  - @wso2is/admin.extensions.v1@2.20.22
  - @wso2is/admin.identity-providers.v1@2.20.22
  - @wso2is/admin.oidc-scopes.v1@2.20.22
  - @wso2is/admin.organizations.v1@2.20.22
  - @wso2is/admin.roles.v2@2.20.22
  - @wso2is/admin.secrets.v1@2.20.22
  - @wso2is/admin.server-configurations.v1@2.20.22
  - @wso2is/admin.userstores.v1@2.20.22
  - @wso2is/admin.wsfed-configuration.v1@2.20.22

## 2.20.21

### Patch Changes

- [#6420](https://github.com/wso2/identity-apps/pull/6420) [`e6a9e979f4cacc8b83770c374a93b3ae6b5805b8`](https://github.com/wso2/identity-apps/commit/e6a9e979f4cacc8b83770c374a93b3ae6b5805b8) Thanks [@dasuni-30](https://github.com/dasuni-30)! - Enable myaccount status in applications section based on the config

* [#6424](https://github.com/wso2/identity-apps/pull/6424) [`cd34ad60e21e6106d6404c54d7f059c789062dc1`](https://github.com/wso2/identity-apps/commit/cd34ad60e21e6106d6404c54d7f059c789062dc1) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Fix org SSO authenticator not being shown in the login flow when the app is shared

* Updated dependencies [[`16f16d3ed494a488bf5c0cda370371a047c0de3f`](https://github.com/wso2/identity-apps/commit/16f16d3ed494a488bf5c0cda370371a047c0de3f)]:
  - @wso2is/admin.organizations.v1@2.20.21
  - @wso2is/admin.authentication-flow-builder.v1@2.20.21
  - @wso2is/admin.connections.v1@2.20.21
  - @wso2is/admin.console-settings.v1@2.20.21
  - @wso2is/admin.core.v1@2.20.21
  - @wso2is/admin.extensions.v1@2.20.21
  - @wso2is/admin.identity-providers.v1@2.20.21
  - @wso2is/admin.login-flow.ai.v1@2.20.21
  - @wso2is/admin.roles.v2@2.20.21
  - @wso2is/admin.oidc-scopes.v1@2.20.21
  - @wso2is/admin.api-resources.v2@2.20.21
  - @wso2is/admin.claims.v1@2.20.21
  - @wso2is/admin.secrets.v1@2.20.21
  - @wso2is/admin.server-configurations.v1@2.20.21
  - @wso2is/admin.userstores.v1@2.20.21
  - @wso2is/admin.wsfed-configuration.v1@2.20.21

## 2.20.20

### Patch Changes

- Updated dependencies [[`bcbc6964f411192de78ed35f10d8628fa14f2c49`](https://github.com/wso2/identity-apps/commit/bcbc6964f411192de78ed35f10d8628fa14f2c49)]:
  - @wso2is/admin.extensions.v1@2.20.20
  - @wso2is/admin.core.v1@2.20.20
  - @wso2is/admin.authentication-flow-builder.v1@2.20.20
  - @wso2is/admin.claims.v1@2.20.20
  - @wso2is/admin.connections.v1@2.20.20
  - @wso2is/admin.console-settings.v1@2.20.20
  - @wso2is/admin.identity-providers.v1@2.20.20
  - @wso2is/admin.organizations.v1@2.20.20
  - @wso2is/admin.roles.v2@2.20.20
  - @wso2is/admin.server-configurations.v1@2.20.20
  - @wso2is/admin.userstores.v1@2.20.20
  - @wso2is/admin.api-resources.v2@2.20.20
  - @wso2is/admin.login-flow.ai.v1@2.20.20
  - @wso2is/admin.oidc-scopes.v1@2.20.20
  - @wso2is/admin.secrets.v1@2.20.20
  - @wso2is/admin.wsfed-configuration.v1@2.20.20

## 2.20.19

### Patch Changes

- Updated dependencies [[`873362943e2514b84759027c10a555827f12a1ef`](https://github.com/wso2/identity-apps/commit/873362943e2514b84759027c10a555827f12a1ef)]:
  - @wso2is/admin.extensions.v1@2.20.19
  - @wso2is/admin.authentication-flow-builder.v1@2.20.19
  - @wso2is/admin.claims.v1@2.20.19
  - @wso2is/admin.connections.v1@2.20.19
  - @wso2is/admin.console-settings.v1@2.20.19
  - @wso2is/admin.core.v1@2.20.19
  - @wso2is/admin.identity-providers.v1@2.20.19
  - @wso2is/admin.organizations.v1@2.20.19
  - @wso2is/admin.roles.v2@2.20.19
  - @wso2is/admin.server-configurations.v1@2.20.19
  - @wso2is/admin.userstores.v1@2.20.19
  - @wso2is/admin.login-flow.ai.v1@2.20.19
  - @wso2is/admin.oidc-scopes.v1@2.20.19
  - @wso2is/admin.api-resources.v2@2.20.19
  - @wso2is/admin.secrets.v1@2.20.19
  - @wso2is/admin.wsfed-configuration.v1@2.20.19

## 2.20.18

### Patch Changes

- Updated dependencies [[`2ed2890039a51739721918c224da1b0ffc51d7d0`](https://github.com/wso2/identity-apps/commit/2ed2890039a51739721918c224da1b0ffc51d7d0)]:
  - @wso2is/i18n@2.3.8
  - @wso2is/admin.authorization.v1@2.20.7
  - @wso2is/admin.claims.v1@2.20.18
  - @wso2is/admin.connections.v1@2.20.18
  - @wso2is/admin.console-settings.v1@2.20.18
  - @wso2is/admin.core.v1@2.20.18
  - @wso2is/admin.extensions.v1@2.20.18
  - @wso2is/admin.identity-providers.v1@2.20.18
  - @wso2is/admin.login-flow.ai.v1@2.20.18
  - @wso2is/admin.oidc-scopes.v1@2.20.18
  - @wso2is/admin.organizations.v1@2.20.18
  - @wso2is/admin.roles.v2@2.20.18
  - @wso2is/admin.secrets.v1@2.20.18
  - @wso2is/admin.server-configurations.v1@2.20.18
  - @wso2is/admin.userstores.v1@2.20.18
  - @wso2is/admin.wsfed-configuration.v1@2.20.18
  - @wso2is/admin.authentication-flow-builder.v1@2.20.18
  - @wso2is/admin.api-resources.v2@2.20.18

## 2.20.17

### Patch Changes

- Updated dependencies [[`1777f087c138d37bc23104e6fe23302ccd561953`](https://github.com/wso2/identity-apps/commit/1777f087c138d37bc23104e6fe23302ccd561953)]:
  - @wso2is/admin.extensions.v1@2.20.17
  - @wso2is/admin.authentication-flow-builder.v1@2.20.17
  - @wso2is/admin.claims.v1@2.20.17
  - @wso2is/admin.connections.v1@2.20.17
  - @wso2is/admin.console-settings.v1@2.20.17
  - @wso2is/admin.core.v1@2.20.17
  - @wso2is/admin.identity-providers.v1@2.20.17
  - @wso2is/admin.organizations.v1@2.20.17
  - @wso2is/admin.roles.v2@2.20.17
  - @wso2is/admin.server-configurations.v1@2.20.17
  - @wso2is/admin.userstores.v1@2.20.17
  - @wso2is/admin.login-flow.ai.v1@2.20.17
  - @wso2is/admin.oidc-scopes.v1@2.20.17
  - @wso2is/admin.api-resources.v2@2.20.17
  - @wso2is/admin.secrets.v1@2.20.17
  - @wso2is/admin.wsfed-configuration.v1@2.20.17

## 2.20.16

### Patch Changes

- [#6411](https://github.com/wso2/identity-apps/pull/6411) [`e96de7f6afc24c3117a2e833eb5229ca1ebb88e4`](https://github.com/wso2/identity-apps/commit/e96de7f6afc24c3117a2e833eb5229ca1ebb88e4) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Fix issues with feature labels for features introduced with new authz runtime

- Updated dependencies [[`e96de7f6afc24c3117a2e833eb5229ca1ebb88e4`](https://github.com/wso2/identity-apps/commit/e96de7f6afc24c3117a2e833eb5229ca1ebb88e4), [`3777b2553280fd18972e0fc728facfd18a55e160`](https://github.com/wso2/identity-apps/commit/3777b2553280fd18972e0fc728facfd18a55e160), [`5906e411dd31ceb41711159eddfdea025781288d`](https://github.com/wso2/identity-apps/commit/5906e411dd31ceb41711159eddfdea025781288d)]:
  - @wso2is/admin.server-configurations.v1@2.20.16
  - @wso2is/admin.extensions.v1@2.20.16
  - @wso2is/admin.core.v1@2.20.16
  - @wso2is/admin.organizations.v1@2.20.16
  - @wso2is/i18n@2.3.7
  - @wso2is/admin.authentication-flow-builder.v1@2.20.16
  - @wso2is/admin.claims.v1@2.20.16
  - @wso2is/admin.console-settings.v1@2.20.16
  - @wso2is/admin.identity-providers.v1@2.20.16
  - @wso2is/admin.roles.v2@2.20.16
  - @wso2is/admin.connections.v1@2.20.16
  - @wso2is/admin.login-flow.ai.v1@2.20.16
  - @wso2is/admin.oidc-scopes.v1@2.20.16
  - @wso2is/admin.userstores.v1@2.20.16
  - @wso2is/admin.api-resources.v2@2.20.16
  - @wso2is/admin.secrets.v1@2.20.16
  - @wso2is/admin.wsfed-configuration.v1@2.20.16
  - @wso2is/admin.authorization.v1@2.20.6

## 2.20.15

### Patch Changes

- [#6404](https://github.com/wso2/identity-apps/pull/6404) [`e0b02dfaaa438e9ec1e0b7556738b4cafb17edfb`](https://github.com/wso2/identity-apps/commit/e0b02dfaaa438e9ec1e0b7556738b4cafb17edfb) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Show no suborgs message when searching for suborgs in a root org that has no organizations created

* [#6402](https://github.com/wso2/identity-apps/pull/6402) [`d41eba80eed7f054a16278d7bc665b128fe2a220`](https://github.com/wso2/identity-apps/commit/d41eba80eed7f054a16278d7bc665b128fe2a220) Thanks [@brionmario](https://github.com/brionmario)! - Fix Application general tab button loading issue

* Updated dependencies []:
  - @wso2is/admin.console-settings.v1@2.20.15
  - @wso2is/admin.core.v1@2.20.15
  - @wso2is/admin.extensions.v1@2.20.15
  - @wso2is/admin.organizations.v1@2.20.15
  - @wso2is/admin.authentication-flow-builder.v1@2.20.15
  - @wso2is/admin.connections.v1@2.20.15
  - @wso2is/admin.identity-providers.v1@2.20.15
  - @wso2is/admin.login-flow.ai.v1@2.20.15
  - @wso2is/admin.oidc-scopes.v1@2.20.15
  - @wso2is/admin.roles.v2@2.20.15
  - @wso2is/admin.claims.v1@2.20.15
  - @wso2is/admin.server-configurations.v1@2.20.15
  - @wso2is/admin.api-resources.v2@2.20.15
  - @wso2is/admin.secrets.v1@2.20.15
  - @wso2is/admin.userstores.v1@2.20.15
  - @wso2is/admin.wsfed-configuration.v1@2.20.15

## 2.20.14

### Patch Changes

- [#6393](https://github.com/wso2/identity-apps/pull/6393) [`47cfae5172361d9f121d35e332752b26ebeb14a5`](https://github.com/wso2/identity-apps/commit/47cfae5172361d9f121d35e332752b26ebeb14a5) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Hide org SSO authenticator in the add authenticator modal in new runtime

- Updated dependencies []:
  - @wso2is/admin.authentication-flow-builder.v1@2.20.14
  - @wso2is/admin.connections.v1@2.20.14
  - @wso2is/admin.console-settings.v1@2.20.14
  - @wso2is/admin.core.v1@2.20.14
  - @wso2is/admin.extensions.v1@2.20.14
  - @wso2is/admin.identity-providers.v1@2.20.14
  - @wso2is/admin.login-flow.ai.v1@2.20.14
  - @wso2is/admin.oidc-scopes.v1@2.20.14
  - @wso2is/admin.organizations.v1@2.20.14
  - @wso2is/admin.roles.v2@2.20.14
  - @wso2is/admin.api-resources.v2@2.20.14
  - @wso2is/admin.claims.v1@2.20.14
  - @wso2is/admin.secrets.v1@2.20.14
  - @wso2is/admin.server-configurations.v1@2.20.14
  - @wso2is/admin.userstores.v1@2.20.14
  - @wso2is/admin.wsfed-configuration.v1@2.20.14

## 2.20.13

### Patch Changes

- Updated dependencies [[`788230e914a98711b0b8643f0e3a5ce837e3bcb0`](https://github.com/wso2/identity-apps/commit/788230e914a98711b0b8643f0e3a5ce837e3bcb0)]:
  - @wso2is/admin.roles.v2@2.20.13
  - @wso2is/admin.connections.v1@2.20.13
  - @wso2is/admin.console-settings.v1@2.20.13
  - @wso2is/admin.core.v1@2.20.13
  - @wso2is/admin.extensions.v1@2.20.13
  - @wso2is/admin.identity-providers.v1@2.20.13
  - @wso2is/admin.organizations.v1@2.20.13
  - @wso2is/admin.claims.v1@2.20.13
  - @wso2is/admin.server-configurations.v1@2.20.13
  - @wso2is/admin.authentication-flow-builder.v1@2.20.13
  - @wso2is/admin.login-flow.ai.v1@2.20.13
  - @wso2is/admin.oidc-scopes.v1@2.20.13
  - @wso2is/admin.api-resources.v2@2.20.13
  - @wso2is/admin.secrets.v1@2.20.13
  - @wso2is/admin.userstores.v1@2.20.13
  - @wso2is/admin.wsfed-configuration.v1@2.20.13

## 2.20.12

### Patch Changes

- [#6385](https://github.com/wso2/identity-apps/pull/6385) [`4227f15f2ff1d223ce59a1b2643cd375574c751f`](https://github.com/wso2/identity-apps/commit/4227f15f2ff1d223ce59a1b2643cd375574c751f) Thanks [@JeethJJ](https://github.com/JeethJJ)! - Bump admin applications.

- Updated dependencies []:
  - @wso2is/admin.authentication-flow-builder.v1@2.20.12
  - @wso2is/admin.connections.v1@2.20.12
  - @wso2is/admin.console-settings.v1@2.20.12
  - @wso2is/admin.core.v1@2.20.12
  - @wso2is/admin.extensions.v1@2.20.12
  - @wso2is/admin.identity-providers.v1@2.20.12
  - @wso2is/admin.login-flow.ai.v1@2.20.12
  - @wso2is/admin.oidc-scopes.v1@2.20.12
  - @wso2is/admin.organizations.v1@2.20.12
  - @wso2is/admin.roles.v2@2.20.12
  - @wso2is/admin.api-resources.v2@2.20.12
  - @wso2is/admin.claims.v1@2.20.12
  - @wso2is/admin.secrets.v1@2.20.12
  - @wso2is/admin.server-configurations.v1@2.20.12
  - @wso2is/admin.userstores.v1@2.20.12
  - @wso2is/admin.wsfed-configuration.v1@2.20.12

## 2.20.11

### Patch Changes

- Updated dependencies [[`5f2605962390d4a6055d744e138c5daf10f72b91`](https://github.com/wso2/identity-apps/commit/5f2605962390d4a6055d744e138c5daf10f72b91)]:
  - @wso2is/admin.extensions.v1@2.20.11
  - @wso2is/admin.console-settings.v1@2.20.11
  - @wso2is/admin.core.v1@2.20.11
  - @wso2is/admin.organizations.v1@2.20.11
  - @wso2is/admin.authentication-flow-builder.v1@2.20.11
  - @wso2is/admin.claims.v1@2.20.11
  - @wso2is/admin.connections.v1@2.20.11
  - @wso2is/admin.identity-providers.v1@2.20.11
  - @wso2is/admin.roles.v2@2.20.11
  - @wso2is/admin.server-configurations.v1@2.20.11
  - @wso2is/admin.userstores.v1@2.20.11
  - @wso2is/admin.api-resources.v2@2.20.11
  - @wso2is/admin.login-flow.ai.v1@2.20.11
  - @wso2is/admin.oidc-scopes.v1@2.20.11
  - @wso2is/admin.secrets.v1@2.20.11
  - @wso2is/admin.wsfed-configuration.v1@2.20.11

## 2.20.10

### Patch Changes

- Updated dependencies [[`aaee6df156311d50d3852ee332d6894fa5bfd2cf`](https://github.com/wso2/identity-apps/commit/aaee6df156311d50d3852ee332d6894fa5bfd2cf)]:
  - @wso2is/admin.extensions.v1@2.20.10
  - @wso2is/admin.authentication-flow-builder.v1@2.20.10
  - @wso2is/admin.claims.v1@2.20.10
  - @wso2is/admin.connections.v1@2.20.10
  - @wso2is/admin.console-settings.v1@2.20.10
  - @wso2is/admin.core.v1@2.20.10
  - @wso2is/admin.identity-providers.v1@2.20.10
  - @wso2is/admin.organizations.v1@2.20.10
  - @wso2is/admin.roles.v2@2.20.10
  - @wso2is/admin.server-configurations.v1@2.20.10
  - @wso2is/admin.userstores.v1@2.20.10
  - @wso2is/admin.login-flow.ai.v1@2.20.10
  - @wso2is/admin.oidc-scopes.v1@2.20.10
  - @wso2is/admin.api-resources.v2@2.20.10
  - @wso2is/admin.secrets.v1@2.20.10
  - @wso2is/admin.wsfed-configuration.v1@2.20.10

## 2.20.9

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.20.9
  - @wso2is/admin.console-settings.v1@2.20.9
  - @wso2is/admin.extensions.v1@2.20.9
  - @wso2is/admin.organizations.v1@2.20.9
  - @wso2is/admin.api-resources.v2@2.20.9
  - @wso2is/admin.authentication-flow-builder.v1@2.20.9
  - @wso2is/admin.claims.v1@2.20.9
  - @wso2is/admin.connections.v1@2.20.9
  - @wso2is/admin.identity-providers.v1@2.20.9
  - @wso2is/admin.login-flow.ai.v1@2.20.9
  - @wso2is/admin.oidc-scopes.v1@2.20.9
  - @wso2is/admin.roles.v2@2.20.9
  - @wso2is/admin.secrets.v1@2.20.9
  - @wso2is/admin.server-configurations.v1@2.20.9
  - @wso2is/admin.userstores.v1@2.20.9
  - @wso2is/admin.wsfed-configuration.v1@2.20.9

## 2.20.8

### Patch Changes

- [#6368](https://github.com/wso2/identity-apps/pull/6368) [`0ff9cb8e75c69d56465cc7b59e6c1649afe12254`](https://github.com/wso2/identity-apps/commit/0ff9cb8e75c69d56465cc7b59e6c1649afe12254) Thanks [@dasuni-30](https://github.com/dasuni-30)! - Fix myaccount display issue in applications section

- Updated dependencies []:
  - @wso2is/admin.authentication-flow-builder.v1@2.20.8
  - @wso2is/admin.connections.v1@2.20.8
  - @wso2is/admin.console-settings.v1@2.20.8
  - @wso2is/admin.core.v1@2.20.8
  - @wso2is/admin.extensions.v1@2.20.8
  - @wso2is/admin.identity-providers.v1@2.20.8
  - @wso2is/admin.login-flow.ai.v1@2.20.8
  - @wso2is/admin.oidc-scopes.v1@2.20.8
  - @wso2is/admin.organizations.v1@2.20.8
  - @wso2is/admin.roles.v2@2.20.8
  - @wso2is/admin.api-resources.v2@2.20.8
  - @wso2is/admin.claims.v1@2.20.8
  - @wso2is/admin.secrets.v1@2.20.8
  - @wso2is/admin.server-configurations.v1@2.20.8
  - @wso2is/admin.userstores.v1@2.20.8
  - @wso2is/admin.wsfed-configuration.v1@2.20.8

## 2.20.7

### Patch Changes

- [#6360](https://github.com/wso2/identity-apps/pull/6360) [`d538ba34a4c498696755f593a8c79e8cea1838c4`](https://github.com/wso2/identity-apps/commit/d538ba34a4c498696755f593a8c79e8cea1838c4) Thanks [@VivekVinushanth](https://github.com/VivekVinushanth)! - Support myAccount Disable

- Updated dependencies []:
  - @wso2is/admin.authentication-flow-builder.v1@2.20.7
  - @wso2is/admin.connections.v1@2.20.7
  - @wso2is/admin.console-settings.v1@2.20.7
  - @wso2is/admin.core.v1@2.20.7
  - @wso2is/admin.extensions.v1@2.20.7
  - @wso2is/admin.identity-providers.v1@2.20.7
  - @wso2is/admin.login-flow.ai.v1@2.20.7
  - @wso2is/admin.oidc-scopes.v1@2.20.7
  - @wso2is/admin.organizations.v1@2.20.7
  - @wso2is/admin.roles.v2@2.20.7
  - @wso2is/admin.api-resources.v2@2.20.7
  - @wso2is/admin.claims.v1@2.20.7
  - @wso2is/admin.secrets.v1@2.20.7
  - @wso2is/admin.server-configurations.v1@2.20.7
  - @wso2is/admin.userstores.v1@2.20.7
  - @wso2is/admin.wsfed-configuration.v1@2.20.7

## 2.20.6

### Patch Changes

- [#6361](https://github.com/wso2/identity-apps/pull/6361) [`e01cad085da65461dce7337ef71a1ace2fbfff85`](https://github.com/wso2/identity-apps/commit/e01cad085da65461dce7337ef71a1ace2fbfff85) Thanks [@VivekVinushanth](https://github.com/VivekVinushanth)! - add support to enable & disable apps

- Updated dependencies [[`e01cad085da65461dce7337ef71a1ace2fbfff85`](https://github.com/wso2/identity-apps/commit/e01cad085da65461dce7337ef71a1ace2fbfff85)]:
  - @wso2is/i18n@2.3.6
  - @wso2is/admin.authentication-flow-builder.v1@2.20.6
  - @wso2is/admin.connections.v1@2.20.6
  - @wso2is/admin.console-settings.v1@2.20.6
  - @wso2is/admin.core.v1@2.20.6
  - @wso2is/admin.extensions.v1@2.20.6
  - @wso2is/admin.identity-providers.v1@2.20.6
  - @wso2is/admin.login-flow.ai.v1@2.20.6
  - @wso2is/admin.oidc-scopes.v1@2.20.6
  - @wso2is/admin.organizations.v1@2.20.6
  - @wso2is/admin.roles.v2@2.20.6
  - @wso2is/admin.authorization.v1@2.20.5
  - @wso2is/admin.claims.v1@2.20.6
  - @wso2is/admin.secrets.v1@2.20.6
  - @wso2is/admin.server-configurations.v1@2.20.6
  - @wso2is/admin.userstores.v1@2.20.6
  - @wso2is/admin.wsfed-configuration.v1@2.20.6
  - @wso2is/admin.api-resources.v2@2.20.6

## 2.20.5

### Patch Changes

- [#6335](https://github.com/wso2/identity-apps/pull/6335) [`12c6333330c4e22d30f5644800dc9b57b4ca4471`](https://github.com/wso2/identity-apps/commit/12c6333330c4e22d30f5644800dc9b57b4ca4471) Thanks [@VivekVinushanth](https://github.com/VivekVinushanth)! - Add support to change application status

- Updated dependencies [[`12c6333330c4e22d30f5644800dc9b57b4ca4471`](https://github.com/wso2/identity-apps/commit/12c6333330c4e22d30f5644800dc9b57b4ca4471)]:
  - @wso2is/i18n@2.3.5
  - @wso2is/admin.authentication-flow-builder.v1@2.20.5
  - @wso2is/admin.connections.v1@2.20.5
  - @wso2is/admin.console-settings.v1@2.20.5
  - @wso2is/admin.core.v1@2.20.5
  - @wso2is/admin.extensions.v1@2.20.5
  - @wso2is/admin.identity-providers.v1@2.20.5
  - @wso2is/admin.login-flow.ai.v1@2.20.5
  - @wso2is/admin.oidc-scopes.v1@2.20.5
  - @wso2is/admin.organizations.v1@2.20.5
  - @wso2is/admin.roles.v2@2.20.5
  - @wso2is/admin.authorization.v1@2.20.4
  - @wso2is/admin.claims.v1@2.20.5
  - @wso2is/admin.secrets.v1@2.20.5
  - @wso2is/admin.server-configurations.v1@2.20.5
  - @wso2is/admin.userstores.v1@2.20.5
  - @wso2is/admin.wsfed-configuration.v1@2.20.5
  - @wso2is/admin.api-resources.v2@2.20.5

## 2.20.4

### Patch Changes

- [#6353](https://github.com/wso2/identity-apps/pull/6353) [`c1db36e743fa8429a1451980199b2295b3eb9c8a`](https://github.com/wso2/identity-apps/commit/c1db36e743fa8429a1451980199b2295b3eb9c8a) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Fix my account showing in sub orgs even when it's not shared with the suborg

- Updated dependencies [[`d615c10f5fd308dbfc8b5e14149dd29fcec1b99e`](https://github.com/wso2/identity-apps/commit/d615c10f5fd308dbfc8b5e14149dd29fcec1b99e)]:
  - @wso2is/react-components@2.2.7
  - @wso2is/admin.authorization.v1@2.20.3
  - @wso2is/admin.claims.v1@2.20.4
  - @wso2is/admin.connections.v1@2.20.4
  - @wso2is/admin.console-settings.v1@2.20.4
  - @wso2is/admin.extensions.v1@2.20.4
  - @wso2is/admin.identity-providers.v1@2.20.4
  - @wso2is/admin.login-flow.ai.v1@2.20.4
  - @wso2is/admin.oidc-scopes.v1@2.20.4
  - @wso2is/admin.organizations.v1@2.20.4
  - @wso2is/admin.roles.v2@2.20.4
  - @wso2is/admin.secrets.v1@2.20.4
  - @wso2is/admin.server-configurations.v1@2.20.4
  - @wso2is/admin.userstores.v1@2.20.4
  - @wso2is/admin.wsfed-configuration.v1@2.20.4
  - @wso2is/admin.api-resources.v2@2.20.4
  - @wso2is/admin.authentication-flow-builder.v1@2.20.4
  - @wso2is/admin.core.v1@2.20.4
  - @wso2is/form@2.0.66

## 2.20.3

### Patch Changes

- [#6348](https://github.com/wso2/identity-apps/pull/6348) [`de4201d75c779ee49c5bea1a63955f88f4b6b966`](https://github.com/wso2/identity-apps/commit/de4201d75c779ee49c5bea1a63955f88f4b6b966) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Remove unused dependencies and fix version inconsistencies

- Updated dependencies [[`de4201d75c779ee49c5bea1a63955f88f4b6b966`](https://github.com/wso2/identity-apps/commit/de4201d75c779ee49c5bea1a63955f88f4b6b966)]:
  - @wso2is/admin.server-configurations.v1@2.20.3
  - @wso2is/admin.wsfed-configuration.v1@2.20.3
  - @wso2is/admin.identity-providers.v1@2.20.3
  - @wso2is/admin.console-settings.v1@2.20.3
  - @wso2is/admin.api-resources.v2@2.20.3
  - @wso2is/admin.authorization.v1@2.20.2
  - @wso2is/admin.login-flow.ai.v1@2.20.3
  - @wso2is/admin.organizations.v1@2.20.3
  - @wso2is/admin.connections.v1@2.20.3
  - @wso2is/admin.oidc-scopes.v1@2.20.3
  - @wso2is/admin.extensions.v1@2.20.3
  - @wso2is/admin.userstores.v1@2.20.3
  - @wso2is/admin.secrets.v1@2.20.3
  - @wso2is/admin.claims.v1@2.20.3
  - @wso2is/admin.roles.v2@2.20.3
  - @wso2is/admin.core.v1@2.20.3
  - @wso2is/admin.authentication-flow-builder.v1@2.20.3

## 2.20.2

### Patch Changes

- Updated dependencies [[`6cee2b738be4d56d8eba01a78d7e3549ca54b717`](https://github.com/wso2/identity-apps/commit/6cee2b738be4d56d8eba01a78d7e3549ca54b717)]:
  - @wso2is/core@2.0.48
  - @wso2is/admin.api-resources.v2@2.20.2
  - @wso2is/admin.authentication-flow-builder.v1@2.20.2
  - @wso2is/admin.authorization.v1@2.20.1
  - @wso2is/admin.claims.v1@2.20.2
  - @wso2is/admin.connections.v1@2.20.2
  - @wso2is/admin.console-settings.v1@2.20.2
  - @wso2is/admin.core.v1@2.20.2
  - @wso2is/admin.extensions.v1@2.20.2
  - @wso2is/admin.identity-providers.v1@2.20.2
  - @wso2is/admin.login-flow.ai.v1@2.20.2
  - @wso2is/admin.oidc-scopes.v1@2.20.2
  - @wso2is/admin.organizations.v1@2.20.2
  - @wso2is/admin.roles.v2@2.20.2
  - @wso2is/admin.secrets.v1@2.20.2
  - @wso2is/admin.server-configurations.v1@2.20.2
  - @wso2is/admin.userstores.v1@2.20.2
  - @wso2is/admin.wsfed-configuration.v1@2.20.2
  - @wso2is/access-control@3.0.8
  - @wso2is/form@2.0.65
  - @wso2is/forms@2.0.38
  - @wso2is/i18n@2.3.4
  - @wso2is/react-components@2.2.6

## 2.20.1

### Patch Changes

- Updated dependencies [[`92a48d33e80f8090e86f18cedbbae275927a12eb`](https://github.com/wso2/identity-apps/commit/92a48d33e80f8090e86f18cedbbae275927a12eb)]:
  - @wso2is/admin.identity-providers.v1@2.20.1
  - @wso2is/admin.authentication-flow-builder.v1@2.20.1
  - @wso2is/admin.connections.v1@2.20.1
  - @wso2is/admin.console-settings.v1@2.20.1
  - @wso2is/admin.core.v1@2.20.1
  - @wso2is/admin.extensions.v1@2.20.1
  - @wso2is/admin.login-flow.ai.v1@2.20.1
  - @wso2is/admin.organizations.v1@2.20.1
  - @wso2is/admin.roles.v2@2.20.1
  - @wso2is/admin.server-configurations.v1@2.20.1
  - @wso2is/admin.oidc-scopes.v1@2.20.1
  - @wso2is/admin.api-resources.v2@2.20.1
  - @wso2is/admin.claims.v1@2.20.1
  - @wso2is/admin.secrets.v1@2.20.1
  - @wso2is/admin.userstores.v1@2.20.1
  - @wso2is/admin.wsfed-configuration.v1@2.20.1

## 2.20.0

### Minor Changes

- [#6328](https://github.com/wso2/identity-apps/pull/6328) [`a48348d610accf5e6d946579c71475a79bb7a0f8`](https://github.com/wso2/identity-apps/commit/a48348d610accf5e6d946579c71475a79bb7a0f8) Thanks [@jathushan-r](https://github.com/jathushan-r)! - Standardize import paths by changing relative paths to package names for consistency across features.

### Patch Changes

- Updated dependencies [[`a48348d610accf5e6d946579c71475a79bb7a0f8`](https://github.com/wso2/identity-apps/commit/a48348d610accf5e6d946579c71475a79bb7a0f8)]:
  - @wso2is/admin.authentication-flow-builder.v1@2.20.0
  - @wso2is/admin.server-configurations.v1@2.20.0
  - @wso2is/admin.wsfed-configuration.v1@2.20.0
  - @wso2is/admin.identity-providers.v1@2.20.0
  - @wso2is/admin.console-settings.v1@2.20.0
  - @wso2is/admin.api-resources.v2@2.20.0
  - @wso2is/admin.authorization.v1@2.20.0
  - @wso2is/admin.login-flow.ai.v1@2.20.0
  - @wso2is/admin.organizations.v1@2.20.0
  - @wso2is/admin.connections.v1@2.20.0
  - @wso2is/admin.oidc-scopes.v1@2.20.0
  - @wso2is/admin.extensions.v1@2.20.0
  - @wso2is/admin.userstores.v1@2.20.0
  - @wso2is/admin.secrets.v1@2.20.0
  - @wso2is/admin.claims.v1@2.20.0
  - @wso2is/admin.roles.v2@2.20.0
  - @wso2is/admin.core.v1@2.20.0
