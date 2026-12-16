# @wso2is/admin.claims.v1

## 2.31.9

### Patch Changes

- [#11055](https://github.com/wso2/identity-apps/pull/11055) [`3b0f187298dfc6cd6312371541275fae403a9361`](https://github.com/wso2/identity-apps/commit/3b0f187298dfc6cd6312371541275fae403a9361) Thanks [@RovinKYK](https://github.com/RovinKYK)! - Update the attribute configurations description and read-only hint when read-only configurations are enforced on the SCIM APIs

- Updated dependencies [[`3b0f187298dfc6cd6312371541275fae403a9361`](https://github.com/wso2/identity-apps/commit/3b0f187298dfc6cd6312371541275fae403a9361)]:
  - @wso2is/admin.core.v1@2.65.6
  - @wso2is/i18n@2.63.10

## 2.31.8

### Patch Changes

- [#10768](https://github.com/wso2/identity-apps/pull/10768) [`ecd1da6d007f1b889f94490ee9d422de2dad97af`](https://github.com/wso2/identity-apps/commit/ecd1da6d007f1b889f94490ee9d422de2dad97af) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Allow local attribute names containing "/", "-" and more than one "." in the attribute creation wizard, matching what the claim management API accepts, while keeping the identity claim prefix reserved.

- Updated dependencies [[`ecd1da6d007f1b889f94490ee9d422de2dad97af`](https://github.com/wso2/identity-apps/commit/ecd1da6d007f1b889f94490ee9d422de2dad97af)]:
  - @wso2is/i18n@2.48.2

## 2.31.7

### Patch Changes

- [#10764](https://github.com/wso2/identity-apps/pull/10764) [`af9f98110a208b72d0c9191807a07427810fdea0`](https://github.com/wso2/identity-apps/commit/af9f98110a208b72d0c9191807a07427810fdea0) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Filter the attribute mapping edit row with the full dialect list and refresh the mapped attributes after an inline edit.

## 2.31.6

### Patch Changes

- [#10723](https://github.com/wso2/identity-apps/pull/10723) [`a218d70a8b9bfe2f0ddbdab6c06ba3af393610fe`](https://github.com/wso2/identity-apps/commit/a218d70a8b9bfe2f0ddbdab6c06ba3af393610fe) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Hide Enterprise schema attributes that duplicate core User or System schema attributes in user search, user profile and user creation in migrated environments

- Updated dependencies [[`a218d70a8b9bfe2f0ddbdab6c06ba3af393610fe`](https://github.com/wso2/identity-apps/commit/a218d70a8b9bfe2f0ddbdab6c06ba3af393610fe), [`47e361c251f999f5bae3b776368dbcfc600d4b8e`](https://github.com/wso2/identity-apps/commit/47e361c251f999f5bae3b776368dbcfc600d4b8e), [`a291686630952bd31c1a6b605f31790ee99bd364`](https://github.com/wso2/identity-apps/commit/a291686630952bd31c1a6b605f31790ee99bd364)]:
  - @wso2is/admin.users.v1@2.38.55
  - @wso2is/admin.extensions.v1@2.44.1
  - @wso2is/i18n@2.46.3

## 2.31.5

### Patch Changes

- [#10648](https://github.com/wso2/identity-apps/pull/10648) [`fd9aa87db360d2d96fdf310b97a65896324323b1`](https://github.com/wso2/identity-apps/commit/fd9aa87db360d2d96fdf310b97a65896324323b1) Thanks [@AfraHussaindeen](https://github.com/AfraHussaindeen)! - Fix attribute list not refreshing after adding custom SCIM attributes

## 2.31.4

### Patch Changes

- [#10567](https://github.com/wso2/identity-apps/pull/10567) [`71d3731953ced1b39548eee4e8991b0570dce1a8`](https://github.com/wso2/identity-apps/commit/71d3731953ced1b39548eee4e8991b0570dce1a8) Thanks [@KD23243](https://github.com/KD23243)! - Resolve flow extension read-only claims from server configuration and list identity claims in the claim picker

- Updated dependencies [[`bf449562189aaa2ef77bc652b3161316b768efa9`](https://github.com/wso2/identity-apps/commit/bf449562189aaa2ef77bc652b3161316b768efa9), [`71d3731953ced1b39548eee4e8991b0570dce1a8`](https://github.com/wso2/identity-apps/commit/71d3731953ced1b39548eee4e8991b0570dce1a8)]:
  - @wso2is/admin.extensions.v1@2.43.10
  - @wso2is/i18n@2.45.3

## 2.31.3

### Patch Changes

- [#10588](https://github.com/wso2/identity-apps/pull/10588) [`ce3ee2ef547a965e8fe091e0465a63c8566d9718`](https://github.com/wso2/identity-apps/commit/ce3ee2ef547a965e8fe091e0465a63c8566d9718) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Fix the search of the "User Attribute to map to" dropdown in the external attribute mapping edit form always returning "No results found."

## 2.31.2

### Patch Changes

- [#10219](https://github.com/wso2/identity-apps/pull/10219) [`783edc1aa96f58facf455b05d204b3bb066ba65c`](https://github.com/wso2/identity-apps/commit/783edc1aa96f58facf455b05d204b3bb066ba65c) Thanks [@NotoriousTechWorker](https://github.com/NotoriousTechWorker)! - Remove duplicate exports

- Updated dependencies [[`783edc1aa96f58facf455b05d204b3bb066ba65c`](https://github.com/wso2/identity-apps/commit/783edc1aa96f58facf455b05d204b3bb066ba65c)]:
  - @wso2is/admin.server-configurations.v1@2.38.51
  - @wso2is/admin.validation.v1@2.28.4
  - @wso2is/admin.users.v1@2.38.36
  - @wso2is/admin.core.v1@2.57.6
  - @wso2is/forms@2.3.27

## 2.31.1

### Patch Changes

- [#10197](https://github.com/wso2/identity-apps/pull/10197) [`efdbe1f5d9b50bb492883db7f39c8b4c858c6423`](https://github.com/wso2/identity-apps/commit/efdbe1f5d9b50bb492883db7f39c8b4c858c6423) Thanks [@NotoriousTechWorker](https://github.com/NotoriousTechWorker)! - Remove unused dependencies

- Updated dependencies [[`efdbe1f5d9b50bb492883db7f39c8b4c858c6423`](https://github.com/wso2/identity-apps/commit/efdbe1f5d9b50bb492883db7f39c8b4c858c6423)]:
  - @wso2is/admin.organizations.v1@2.28.4
  - @wso2is/admin.extensions.v1@2.43.3
  - @wso2is/admin.core.v1@2.57.3
  - @wso2is/admin.users.v1@2.38.35

## 2.31.0

### Minor Changes

- [#9921](https://github.com/wso2/identity-apps/pull/9921) [`61cd356ee61eaf81e40f4a7118c1af7a66438361`](https://github.com/wso2/identity-apps/commit/61cd356ee61eaf81e40f4a7118c1af7a66438361) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Implement Email OTP verification on claim update

### Patch Changes

- Updated dependencies [[`61cd356ee61eaf81e40f4a7118c1af7a66438361`](https://github.com/wso2/identity-apps/commit/61cd356ee61eaf81e40f4a7118c1af7a66438361)]:
  - @wso2is/admin.claims.v1@2.31.0
  - @wso2is/core@2.12.11
  - @wso2is/form@2.10.2
  - @wso2is/i18n@2.38.2
  - @wso2is/admin.users.v1@2.38.15
  - @wso2is/admin.core.v1@2.55.15
  - @wso2is/admin.server-configurations.v1@2.38.31

## 2.30.6

### Patch Changes

- [#9875](https://github.com/wso2/identity-apps/pull/9875) [`75dc24fe314a0c3e90fba9b52eb2974801bd464d`](https://github.com/wso2/identity-apps/commit/75dc24fe314a0c3e90fba9b52eb2974801bd464d) Thanks [@RavindiFernando](https://github.com/RavindiFernando)! - Revert Axios and SDK version bumps

- Updated dependencies [[`c834b18928cdfc09710c5e7067668206d006e68a`](https://github.com/wso2/identity-apps/commit/c834b18928cdfc09710c5e7067668206d006e68a), [`877d726905edf898c33c615cd887f8ed0a071a0e`](https://github.com/wso2/identity-apps/commit/877d726905edf898c33c615cd887f8ed0a071a0e), [`75dc24fe314a0c3e90fba9b52eb2974801bd464d`](https://github.com/wso2/identity-apps/commit/75dc24fe314a0c3e90fba9b52eb2974801bd464d)]:
  - @wso2is/admin.users.v1@2.38.3
  - @wso2is/i18n@2.37.5
  - @wso2is/admin.server-configurations.v1@2.38.19
  - @wso2is/admin.organizations.v1@2.28.2
  - @wso2is/admin.extensions.v1@2.40.30
  - @wso2is/admin.userstores.v1@2.27.42
  - @wso2is/admin.validation.v1@2.28.3
  - @wso2is/admin.claims.v1@2.30.6
  - @wso2is/admin.core.v1@2.55.3
  - @wso2is/access-control@3.5.3
  - @wso2is/theme@2.9.5
  - @wso2is/core@2.12.10
  - @wso2is/form@2.10.1

## 2.30.5

### Patch Changes

- [#9802](https://github.com/wso2/identity-apps/pull/9802) [`d017740b584334c955953a9a8c99608040decd9c`](https://github.com/wso2/identity-apps/commit/d017740b584334c955953a9a8c99608040decd9c) Thanks [@ImalshaD](https://github.com/ImalshaD)! - Add Individual config based legacy flow enablement capabilities.

- Updated dependencies [[`d017740b584334c955953a9a8c99608040decd9c`](https://github.com/wso2/identity-apps/commit/d017740b584334c955953a9a8c99608040decd9c)]:
  - @wso2is/admin.server-configurations.v1@2.38.10
  - @wso2is/admin.claims.v1@2.30.5
  - @wso2is/admin.users.v1@2.37.18
  - @wso2is/admin.core.v1@2.54.27

## 2.30.4

### Patch Changes

- [#9786](https://github.com/wso2/identity-apps/pull/9786) [`c1fabf4ef861da56adba0ed0fc10aa65638471fc`](https://github.com/wso2/identity-apps/commit/c1fabf4ef861da56adba0ed0fc10aa65638471fc) Thanks [@shashimalcse](https://github.com/shashimalcse)! - Hide VC attributes from sub orgs

- Updated dependencies [[`25ca6cf9e8fc5f1219728aa73e1abe61c1044aca`](https://github.com/wso2/identity-apps/commit/25ca6cf9e8fc5f1219728aa73e1abe61c1044aca), [`c1fabf4ef861da56adba0ed0fc10aa65638471fc`](https://github.com/wso2/identity-apps/commit/c1fabf4ef861da56adba0ed0fc10aa65638471fc)]:
  - @wso2is/i18n@2.37.1
  - @wso2is/admin.claims.v1@2.30.4
  - @wso2is/admin.core.v1@2.54.26
  - @wso2is/admin.server-configurations.v1@2.38.9
  - @wso2is/admin.users.v1@2.37.17

## 2.30.3

### Patch Changes

- [#9732](https://github.com/wso2/identity-apps/pull/9732) [`22331b80b5ca8b15d5e3b52abd5a5bb46b069640`](https://github.com/wso2/identity-apps/commit/22331b80b5ca8b15d5e3b52abd5a5bb46b069640) Thanks [@shashimalcse](https://github.com/shashimalcse)! - Add VC claim dialect to SYSTEM_DIALECTS

- Updated dependencies [[`4d6a03e28d19248a2a24ae1ddafbc41e41f6b917`](https://github.com/wso2/identity-apps/commit/4d6a03e28d19248a2a24ae1ddafbc41e41f6b917), [`22331b80b5ca8b15d5e3b52abd5a5bb46b069640`](https://github.com/wso2/identity-apps/commit/22331b80b5ca8b15d5e3b52abd5a5bb46b069640)]:
  - @wso2is/admin.server-configurations.v1@2.37.25
  - @wso2is/admin.claims.v1@2.30.3

## 2.30.2

### Patch Changes

- [#9686](https://github.com/wso2/identity-apps/pull/9686) [`11f78e74d83aa13af412513cf1010ab92f9989ad`](https://github.com/wso2/identity-apps/commit/11f78e74d83aa13af412513cf1010ab92f9989ad) Thanks [@ImalshaD](https://github.com/ImalshaD)! - Add Compatibility Settings UI support.

- Updated dependencies [[`11f78e74d83aa13af412513cf1010ab92f9989ad`](https://github.com/wso2/identity-apps/commit/11f78e74d83aa13af412513cf1010ab92f9989ad), [`bbdc05651633f04305710158afc355ea6f16d8c0`](https://github.com/wso2/identity-apps/commit/bbdc05651633f04305710158afc355ea6f16d8c0)]:
  - @wso2is/admin.server-configurations.v1@2.37.16
  - @wso2is/admin.claims.v1@2.30.2
  - @wso2is/admin.users.v1@2.36.125
  - @wso2is/admin.core.v1@2.54.6
  - @wso2is/i18n@2.34.6

## 2.30.1

### Patch Changes

- [#9551](https://github.com/wso2/identity-apps/pull/9551) [`e55860bfd704400196f590ad8153a8abe795a803`](https://github.com/wso2/identity-apps/commit/e55860bfd704400196f590ad8153a8abe795a803) Thanks [@shashimalcse](https://github.com/shashimalcse)! - Add VC claims UI

* [#9560](https://github.com/wso2/identity-apps/pull/9560) [`69bd0fae1c4407b03856f4d2ff8607b3bf026940`](https://github.com/wso2/identity-apps/commit/69bd0fae1c4407b03856f4d2ff8607b3bf026940) Thanks [@ImalshaD](https://github.com/ImalshaD)! - Hide registration profile based on enable legacy flow config.

* Updated dependencies [[`e55860bfd704400196f590ad8153a8abe795a803`](https://github.com/wso2/identity-apps/commit/e55860bfd704400196f590ad8153a8abe795a803), [`69bd0fae1c4407b03856f4d2ff8607b3bf026940`](https://github.com/wso2/identity-apps/commit/69bd0fae1c4407b03856f4d2ff8607b3bf026940)]:
  - @wso2is/admin.claims.v1@2.30.1
  - @wso2is/admin.core.v1@2.49.128
  - @wso2is/theme@2.8.9
  - @wso2is/i18n@2.31.6
  - @wso2is/admin.server-configurations.v1@2.35.142
  - @wso2is/admin.users.v1@2.36.95

## 2.30.0

### Minor Changes

- [#9519](https://github.com/wso2/identity-apps/pull/9519) [`3f87a4388d00676d4f78206edce7f353cf63c0e8`](https://github.com/wso2/identity-apps/commit/3f87a4388d00676d4f78206edce7f353cf63c0e8) Thanks [@AmshikaH](https://github.com/AmshikaH)! - Enable Attribute Update Verification Settings in V1 Sub-Orgs

### Patch Changes

- Updated dependencies [[`3f87a4388d00676d4f78206edce7f353cf63c0e8`](https://github.com/wso2/identity-apps/commit/3f87a4388d00676d4f78206edce7f353cf63c0e8)]:
  - @wso2is/admin.organizations.v1@2.28.0
  - @wso2is/admin.claims.v1@2.30.0
  - @wso2is/admin.core.v1@2.49.117
  - @wso2is/admin.server-configurations.v1@2.35.131
  - @wso2is/admin.users.v1@2.36.84

## 2.29.15

### Patch Changes

- [#9419](https://github.com/wso2/identity-apps/pull/9419) [`caaf2a112a77d03004170326307d8a706f8ea07e`](https://github.com/wso2/identity-apps/commit/caaf2a112a77d03004170326307d8a706f8ea07e) Thanks [@PasinduYeshan](https://github.com/PasinduYeshan)! - Implement managed in user store attribute property.

- Updated dependencies [[`caaf2a112a77d03004170326307d8a706f8ea07e`](https://github.com/wso2/identity-apps/commit/caaf2a112a77d03004170326307d8a706f8ea07e), [`d8da0f3e69015ce94b4b2686408e30c6b56d8ae8`](https://github.com/wso2/identity-apps/commit/d8da0f3e69015ce94b4b2686408e30c6b56d8ae8), [`280eda61f7401701cf5557c549856f10cab9c554`](https://github.com/wso2/identity-apps/commit/280eda61f7401701cf5557c549856f10cab9c554)]:
  - @wso2is/admin.claims.v1@2.29.15
  - @wso2is/core@2.12.6
  - @wso2is/i18n@2.30.57
  - @wso2is/admin.core.v1@2.49.104
  - @wso2is/admin.server-configurations.v1@2.35.118
  - @wso2is/admin.users.v1@2.36.71

## 2.29.14

### Patch Changes

- [#9366](https://github.com/wso2/identity-apps/pull/9366) [`d87ae1a2408120ed149b22f69851c3a79a579e29`](https://github.com/wso2/identity-apps/commit/d87ae1a2408120ed149b22f69851c3a79a579e29) Thanks [@s-vamshi](https://github.com/s-vamshi)! - Replaced **Moment.js** with **day.js** in `console` and `myaccount` apps to reduce bundle size and improve performance

- Updated dependencies [[`d87ae1a2408120ed149b22f69851c3a79a579e29`](https://github.com/wso2/identity-apps/commit/d87ae1a2408120ed149b22f69851c3a79a579e29)]:
  - @wso2is/admin.server-configurations.v1@2.35.109
  - @wso2is/admin.organizations.v1@2.27.11
  - @wso2is/admin.extensions.v1@2.40.10
  - @wso2is/admin.userstores.v1@2.27.40
  - @wso2is/admin.validation.v1@2.27.148
  - @wso2is/admin.claims.v1@2.29.14
  - @wso2is/admin.users.v1@2.36.62
  - @wso2is/admin.core.v1@2.49.95

## 2.29.13

### Patch Changes

- [#9327](https://github.com/wso2/identity-apps/pull/9327) [`840275cc3311ec4dd4aadc7bc1eb3d4e6cc6ca7b`](https://github.com/wso2/identity-apps/commit/840275cc3311ec4dd4aadc7bc1eb3d4e6cc6ca7b) Thanks [@mmafrar](https://github.com/mmafrar)! - fix: Remove index files in `@wso2is/admin.server-configurations.v1` package

- Updated dependencies [[`840275cc3311ec4dd4aadc7bc1eb3d4e6cc6ca7b`](https://github.com/wso2/identity-apps/commit/840275cc3311ec4dd4aadc7bc1eb3d4e6cc6ca7b), [`b8313765f91801be5caeaf8e94b8f88e4d7fe27b`](https://github.com/wso2/identity-apps/commit/b8313765f91801be5caeaf8e94b8f88e4d7fe27b)]:
  - @wso2is/admin.server-configurations.v1@2.35.104
  - @wso2is/admin.extensions.v1@2.40.9
  - @wso2is/admin.validation.v1@2.27.147
  - @wso2is/admin.claims.v1@2.29.13
  - @wso2is/admin.users.v1@2.36.57
  - @wso2is/admin.core.v1@2.49.90
  - @wso2is/i18n@2.30.53

## 2.29.12

### Patch Changes

- [#9330](https://github.com/wso2/identity-apps/pull/9330) [`c06595150af8b9756f5d165c0b534dbef4341ce5`](https://github.com/wso2/identity-apps/commit/c06595150af8b9756f5d165c0b534dbef4341ce5) Thanks [@mmafrar](https://github.com/mmafrar)! - fix: Remove index files in `@wso2is/common.userstores.v1` package

- Updated dependencies [[`83c0f480bd104adb25b519b6137c49d6642f6723`](https://github.com/wso2/identity-apps/commit/83c0f480bd104adb25b519b6137c49d6642f6723), [`c06595150af8b9756f5d165c0b534dbef4341ce5`](https://github.com/wso2/identity-apps/commit/c06595150af8b9756f5d165c0b534dbef4341ce5)]:
  - @wso2is/i18n@2.30.52
  - @wso2is/admin.extensions.v1@2.40.8
  - @wso2is/admin.userstores.v1@2.27.39
  - @wso2is/admin.claims.v1@2.29.12
  - @wso2is/admin.users.v1@2.36.56
  - @wso2is/admin.core.v1@2.49.89
  - @wso2is/admin.server-configurations.v1@2.35.103

## 2.29.11

### Patch Changes

- [#9225](https://github.com/wso2/identity-apps/pull/9225) [`228c95fc49c0af6c336fac509a7e061a14a92145`](https://github.com/wso2/identity-apps/commit/228c95fc49c0af6c336fac509a7e061a14a92145) Thanks [@savindi7](https://github.com/savindi7)! - Fix condition in local claim edit page.

- Updated dependencies [[`228c95fc49c0af6c336fac509a7e061a14a92145`](https://github.com/wso2/identity-apps/commit/228c95fc49c0af6c336fac509a7e061a14a92145), [`c7ecb39111237521f9fff348cc23d84abb386ccc`](https://github.com/wso2/identity-apps/commit/c7ecb39111237521f9fff348cc23d84abb386ccc)]:
  - @wso2is/admin.claims.v1@2.29.11
  - @wso2is/i18n@2.30.36
  - @wso2is/admin.core.v1@2.49.66
  - @wso2is/admin.server-configurations.v1@2.35.80
  - @wso2is/admin.users.v1@2.36.33

## 2.29.10

### Patch Changes

- [#9170](https://github.com/wso2/identity-apps/pull/9170) [`927376ddec142bf893c71a193c4f15bb2524678f`](https://github.com/wso2/identity-apps/commit/927376ddec142bf893c71a193c4f15bb2524678f) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Fix claim add wizard showing mapping step with empty content when hidden userstores are present

- Updated dependencies [[`927376ddec142bf893c71a193c4f15bb2524678f`](https://github.com/wso2/identity-apps/commit/927376ddec142bf893c71a193c4f15bb2524678f), [`9e68efc9f315b7d3c8687206af7fb60f68b399b3`](https://github.com/wso2/identity-apps/commit/9e68efc9f315b7d3c8687206af7fb60f68b399b3)]:
  - @wso2is/admin.claims.v1@2.29.10
  - @wso2is/admin.users.v1@2.36.23
  - @wso2is/admin.core.v1@2.49.53
  - @wso2is/admin.server-configurations.v1@2.35.67

## 2.29.9

### Patch Changes

- [#9119](https://github.com/wso2/identity-apps/pull/9119) [`b49e8895d237320120338da44ca8572f11524004`](https://github.com/wso2/identity-apps/commit/b49e8895d237320120338da44ca8572f11524004) Thanks [@NutharaNR](https://github.com/NutharaNR)! - Remove unnecessary API call on directing to attributes page.

- Updated dependencies [[`b49e8895d237320120338da44ca8572f11524004`](https://github.com/wso2/identity-apps/commit/b49e8895d237320120338da44ca8572f11524004), [`2415d7ee6cfe5d7d78fc15df969ae810711c398d`](https://github.com/wso2/identity-apps/commit/2415d7ee6cfe5d7d78fc15df969ae810711c398d), [`1d9bd91e49741883089899102aab2c8ba143e935`](https://github.com/wso2/identity-apps/commit/1d9bd91e49741883089899102aab2c8ba143e935)]:
  - @wso2is/admin.claims.v1@2.29.9
  - @wso2is/admin.users.v1@2.36.18
  - @wso2is/admin.core.v1@2.49.45
  - @wso2is/core@2.12.2
  - @wso2is/admin.server-configurations.v1@2.35.59

## 2.29.8

### Patch Changes

- [#9090](https://github.com/wso2/identity-apps/pull/9090) [`55d51174f90c6b2d8c908862a643a1e1fa0e1d7c`](https://github.com/wso2/identity-apps/commit/55d51174f90c6b2d8c908862a643a1e1fa0e1d7c) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Hide agent schema and claims for sub organizations

- Updated dependencies [[`55d51174f90c6b2d8c908862a643a1e1fa0e1d7c`](https://github.com/wso2/identity-apps/commit/55d51174f90c6b2d8c908862a643a1e1fa0e1d7c)]:
  - @wso2is/admin.claims.v1@2.29.8

## 2.29.7

### Patch Changes

- [#9044](https://github.com/wso2/identity-apps/pull/9044) [`dbb426ffe2e66c56d9f49ad2f9ed733651cc56ba`](https://github.com/wso2/identity-apps/commit/dbb426ffe2e66c56d9f49ad2f9ed733651cc56ba) Thanks [@sadilchamishka](https://github.com/sadilchamishka)! - Provide the date and epoch data type support

- Updated dependencies [[`dbb426ffe2e66c56d9f49ad2f9ed733651cc56ba`](https://github.com/wso2/identity-apps/commit/dbb426ffe2e66c56d9f49ad2f9ed733651cc56ba)]:
  - @wso2is/admin.claims.v1@2.29.7
  - @wso2is/core@2.12.1
  - @wso2is/i18n@2.30.23

## 2.29.6

### Patch Changes

- [#9060](https://github.com/wso2/identity-apps/pull/9060) [`518532e0263494dda9ca5c7bc76876e459e5d9d0`](https://github.com/wso2/identity-apps/commit/518532e0263494dda9ca5c7bc76876e459e5d9d0) Thanks [@savindi7](https://github.com/savindi7)! - Add support to reflect display name and display order of basic details.

- Updated dependencies [[`518532e0263494dda9ca5c7bc76876e459e5d9d0`](https://github.com/wso2/identity-apps/commit/518532e0263494dda9ca5c7bc76876e459e5d9d0), [`f44b9a13a8d53b9dfeb01046b320e9e327ab2b51`](https://github.com/wso2/identity-apps/commit/f44b9a13a8d53b9dfeb01046b320e9e327ab2b51)]:
  - @wso2is/admin.claims.v1@2.29.6
  - @wso2is/admin.users.v1@2.36.17
  - @wso2is/admin.core.v1@2.49.42
  - @wso2is/admin.server-configurations.v1@2.35.55

## 2.29.5

### Patch Changes

- [#8966](https://github.com/wso2/identity-apps/pull/8966) [`71f768b8146f5c9d6bf6f7aa6b0d92785b3f44cb`](https://github.com/wso2/identity-apps/commit/71f768b8146f5c9d6bf6f7aa6b0d92785b3f44cb) Thanks [@PasinduYeshan](https://github.com/PasinduYeshan)! - Honor claim input formats in complete your profile page

- Updated dependencies [[`71f768b8146f5c9d6bf6f7aa6b0d92785b3f44cb`](https://github.com/wso2/identity-apps/commit/71f768b8146f5c9d6bf6f7aa6b0d92785b3f44cb), [`00860d487e6a193e990def381194598ebe326452`](https://github.com/wso2/identity-apps/commit/00860d487e6a193e990def381194598ebe326452)]:
  - @wso2is/admin.claims.v1@2.29.5
  - @wso2is/admin.users.v1@2.36.16
  - @wso2is/admin.core.v1@2.49.41
  - @wso2is/admin.server-configurations.v1@2.35.54

## 2.29.4

### Patch Changes

- [#9042](https://github.com/wso2/identity-apps/pull/9042) [`5beb8d0682573cdd09dd83a16b213a34b47831f1`](https://github.com/wso2/identity-apps/commit/5beb8d0682573cdd09dd83a16b213a34b47831f1) Thanks [@NutharaNR](https://github.com/NutharaNR)! - Add checkbox instead of input format for delete confimation modal.

- Updated dependencies [[`5beb8d0682573cdd09dd83a16b213a34b47831f1`](https://github.com/wso2/identity-apps/commit/5beb8d0682573cdd09dd83a16b213a34b47831f1), [`b39c23eb0446afefdbea872ee3b0cf6d5370671f`](https://github.com/wso2/identity-apps/commit/b39c23eb0446afefdbea872ee3b0cf6d5370671f)]:
  - @wso2is/admin.claims.v1@2.29.4
  - @wso2is/i18n@2.30.21
  - @wso2is/admin.extensions.v1@2.40.3
  - @wso2is/react-components@2.9.22
  - @wso2is/admin.users.v1@2.36.14
  - @wso2is/admin.core.v1@2.49.39
  - @wso2is/admin.server-configurations.v1@2.35.52

## 2.29.3

### Patch Changes

- [#8956](https://github.com/wso2/identity-apps/pull/8956) [`e5510759b56c76ec6284450f654d2ac975b5f6e1`](https://github.com/wso2/identity-apps/commit/e5510759b56c76ec6284450f654d2ac975b5f6e1) Thanks [@Malith-19](https://github.com/Malith-19)! - Fix the inconsistent padding in the claims, additional property tab.

- Updated dependencies [[`e5510759b56c76ec6284450f654d2ac975b5f6e1`](https://github.com/wso2/identity-apps/commit/e5510759b56c76ec6284450f654d2ac975b5f6e1)]:
  - @wso2is/admin.claims.v1@2.29.3

## 2.29.2

### Patch Changes

- [#8892](https://github.com/wso2/identity-apps/pull/8892) [`af9ea53232a82c7a61c8bc4f2c32ff7c3d65d2e9`](https://github.com/wso2/identity-apps/commit/af9ea53232a82c7a61c8bc4f2c32ff7c3d65d2e9) Thanks [@sadilchamishka](https://github.com/sadilchamishka)! - Disable the attribute profile configuration view for the complex data type attributes

- Updated dependencies [[`af9ea53232a82c7a61c8bc4f2c32ff7c3d65d2e9`](https://github.com/wso2/identity-apps/commit/af9ea53232a82c7a61c8bc4f2c32ff7c3d65d2e9)]:
  - @wso2is/admin.claims.v1@2.29.2
  - @wso2is/i18n@2.30.11

## 2.29.1

### Patch Changes

- [#8858](https://github.com/wso2/identity-apps/pull/8858) [`3ccedd1242a9f8a16a0b86e95c4f118bf0ca1282`](https://github.com/wso2/identity-apps/commit/3ccedd1242a9f8a16a0b86e95c4f118bf0ca1282) Thanks [@NutharaNR](https://github.com/NutharaNR)! - Fix attribute mapping addition not showing entirely issue.

- Updated dependencies [[`f50873a66b47737ba9dc6defb0fc2755af30076b`](https://github.com/wso2/identity-apps/commit/f50873a66b47737ba9dc6defb0fc2755af30076b), [`3ccedd1242a9f8a16a0b86e95c4f118bf0ca1282`](https://github.com/wso2/identity-apps/commit/3ccedd1242a9f8a16a0b86e95c4f118bf0ca1282), [`4675a05c096477c15fc2ef512a3d5fdf2859ae30`](https://github.com/wso2/identity-apps/commit/4675a05c096477c15fc2ef512a3d5fdf2859ae30), [`32b0012ca4b7c1e8cd4fbc4b7ef384d506ebc201`](https://github.com/wso2/identity-apps/commit/32b0012ca4b7c1e8cd4fbc4b7ef384d506ebc201)]:
  - @wso2is/i18n@2.30.7
  - @wso2is/admin.claims.v1@2.29.1
  - @wso2is/admin.users.v1@2.36.6
  - @wso2is/admin.server-configurations.v1@2.35.36
  - @wso2is/admin.core.v1@2.49.23

## 2.29.0

### Minor Changes

- [#8729](https://github.com/wso2/identity-apps/pull/8729) [`1643c8e6b1f79225ffa150c40e80d7c85f9372d3`](https://github.com/wso2/identity-apps/commit/1643c8e6b1f79225ffa150c40e80d7c85f9372d3) Thanks [@AmshikaH](https://github.com/AmshikaH)! - Support claim inheritance in the console

### Patch Changes

- Updated dependencies [[`1643c8e6b1f79225ffa150c40e80d7c85f9372d3`](https://github.com/wso2/identity-apps/commit/1643c8e6b1f79225ffa150c40e80d7c85f9372d3), [`edccbba95dd635e0a6f016e2e99f037594cc4196`](https://github.com/wso2/identity-apps/commit/edccbba95dd635e0a6f016e2e99f037594cc4196), [`edccbba95dd635e0a6f016e2e99f037594cc4196`](https://github.com/wso2/identity-apps/commit/edccbba95dd635e0a6f016e2e99f037594cc4196)]:
  - @wso2is/admin.claims.v1@2.29.0
  - @wso2is/i18n@2.29.0
  - @wso2is/admin.users.v1@2.35.0
  - @wso2is/theme@2.8.5
  - @wso2is/admin.core.v1@2.49.7

## 2.28.11

### Patch Changes

- [#8669](https://github.com/wso2/identity-apps/pull/8669) [`a8d5223bcc5a6505b14f95ac9282f6bd65e60e92`](https://github.com/wso2/identity-apps/commit/a8d5223bcc5a6505b14f95ac9282f6bd65e60e92) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Conditionally display AGENT userstore and other UI bug fixes

- Updated dependencies [[`a8d5223bcc5a6505b14f95ac9282f6bd65e60e92`](https://github.com/wso2/identity-apps/commit/a8d5223bcc5a6505b14f95ac9282f6bd65e60e92)]:
  - @wso2is/admin.claims.v1@2.28.11
  - @wso2is/admin.users.v1@2.34.4
  - @wso2is/admin.core.v1@2.46.43

## 2.28.10

### Patch Changes

- [#8642](https://github.com/wso2/identity-apps/pull/8642) [`347cdeeb523ee6112d66328c87416b5db7a09d37`](https://github.com/wso2/identity-apps/commit/347cdeeb523ee6112d66328c87416b5db7a09d37) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Minor agent ux fixes

- Updated dependencies [[`8e6d88e654e91569695162a888adfac2d12ef576`](https://github.com/wso2/identity-apps/commit/8e6d88e654e91569695162a888adfac2d12ef576), [`347cdeeb523ee6112d66328c87416b5db7a09d37`](https://github.com/wso2/identity-apps/commit/347cdeeb523ee6112d66328c87416b5db7a09d37)]:
  - @wso2is/admin.core.v1@2.46.36
  - @wso2is/admin.claims.v1@2.28.10

## 2.28.9

### Patch Changes

- [#8597](https://github.com/wso2/identity-apps/pull/8597) [`a858a85e2fcd93f70936ffd1da005d3d06c5f0b1`](https://github.com/wso2/identity-apps/commit/a858a85e2fcd93f70936ffd1da005d3d06c5f0b1) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - UI fixes and improvements to address agent feature demo suggestions

- Updated dependencies [[`a858a85e2fcd93f70936ffd1da005d3d06c5f0b1`](https://github.com/wso2/identity-apps/commit/a858a85e2fcd93f70936ffd1da005d3d06c5f0b1)]:
  - @wso2is/admin.claims.v1@2.28.9
  - @wso2is/i18n@2.25.2
  - @wso2is/admin.core.v1@2.46.28

## 2.28.8

### Patch Changes

- [#8551](https://github.com/wso2/identity-apps/pull/8551) [`6c6bee5696d3e1f675cfbb3bc1df4e5694ea0aaa`](https://github.com/wso2/identity-apps/commit/6c6bee5696d3e1f675cfbb3bc1df4e5694ea0aaa) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Hide system reserved user stores in groups list & other minor bug fixes

- Updated dependencies [[`6c6bee5696d3e1f675cfbb3bc1df4e5694ea0aaa`](https://github.com/wso2/identity-apps/commit/6c6bee5696d3e1f675cfbb3bc1df4e5694ea0aaa)]:
  - @wso2is/admin.claims.v1@2.28.8
  - @wso2is/admin.users.v1@2.33.9
  - @wso2is/admin.core.v1@2.46.14

## 2.28.7

### Patch Changes

- [#8540](https://github.com/wso2/identity-apps/pull/8540) [`da3d9e07eb5b80dac59bde32117c86e77b29f9d5`](https://github.com/wso2/identity-apps/commit/da3d9e07eb5b80dac59bde32117c86e77b29f9d5) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - UI improvements to agent management

- Updated dependencies [[`da3d9e07eb5b80dac59bde32117c86e77b29f9d5`](https://github.com/wso2/identity-apps/commit/da3d9e07eb5b80dac59bde32117c86e77b29f9d5)]:
  - @wso2is/admin.userstores.v1@2.27.37
  - @wso2is/admin.claims.v1@2.28.7
  - @wso2is/admin.users.v1@2.33.8
  - @wso2is/i18n@2.24.16
  - @wso2is/admin.core.v1@2.46.12

## 2.28.6

### Patch Changes

- [#8511](https://github.com/wso2/identity-apps/pull/8511) [`90acfab75f677280eb39db0fc26d4e8e63024985`](https://github.com/wso2/identity-apps/commit/90acfab75f677280eb39db0fc26d4e8e63024985) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - UI improvements to the agents feature

- Updated dependencies [[`90acfab75f677280eb39db0fc26d4e8e63024985`](https://github.com/wso2/identity-apps/commit/90acfab75f677280eb39db0fc26d4e8e63024985)]:
  - @wso2is/admin.extensions.v1@2.39.7
  - @wso2is/admin.userstores.v1@2.27.36
  - @wso2is/admin.claims.v1@2.28.6
  - @wso2is/admin.core.v1@2.46.7
  - @wso2is/i18n@2.24.14

## 2.28.5

### Patch Changes

- [#8513](https://github.com/wso2/identity-apps/pull/8513) [`7d2478f0f706e8eb01b8dfea5ba5080cf7b57811`](https://github.com/wso2/identity-apps/commit/7d2478f0f706e8eb01b8dfea5ba5080cf7b57811) Thanks [@sadilchamishka](https://github.com/sadilchamishka)! - Fix input format change when selecting the multi valued property

- Updated dependencies [[`7d2478f0f706e8eb01b8dfea5ba5080cf7b57811`](https://github.com/wso2/identity-apps/commit/7d2478f0f706e8eb01b8dfea5ba5080cf7b57811)]:
  - @wso2is/admin.claims.v1@2.28.5

## 2.28.4

### Patch Changes

- [#8077](https://github.com/wso2/identity-apps/pull/8077) [`4c0d987daf1267aa5cdd2b4b5d1ef2f9f17a53b1`](https://github.com/wso2/identity-apps/commit/4c0d987daf1267aa5cdd2b4b5d1ef2f9f17a53b1) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Add assets, i18n and util methods required for AI agent management

- Updated dependencies [[`4c0d987daf1267aa5cdd2b4b5d1ef2f9f17a53b1`](https://github.com/wso2/identity-apps/commit/4c0d987daf1267aa5cdd2b4b5d1ef2f9f17a53b1), [`b6f5db8cd4722cb06c1608b0698c31ae5f6a5204`](https://github.com/wso2/identity-apps/commit/b6f5db8cd4722cb06c1608b0698c31ae5f6a5204)]:
  - @wso2is/admin.claims.v1@2.28.4
  - @wso2is/admin.users.v1@2.33.5
  - @wso2is/admin.core.v1@2.46.4
  - @wso2is/theme@2.8.3
  - @wso2is/i18n@2.24.11
  - @wso2is/admin.userstores.v1@2.27.35
  - @wso2is/core@2.9.3

## 2.28.3

### Patch Changes

- [#8432](https://github.com/wso2/identity-apps/pull/8432) [`df31404b3cbfcf8a51ea8aae97f4fae6e165a7cb`](https://github.com/wso2/identity-apps/commit/df31404b3cbfcf8a51ea8aae97f4fae6e165a7cb) Thanks [@sadilchamishka](https://github.com/sadilchamishka)! - Disable multi valued property for boolean and complex data types

- Updated dependencies [[`df31404b3cbfcf8a51ea8aae97f4fae6e165a7cb`](https://github.com/wso2/identity-apps/commit/df31404b3cbfcf8a51ea8aae97f4fae6e165a7cb)]:
  - @wso2is/admin.claims.v1@2.28.3

## 2.28.2

### Patch Changes

- [#8378](https://github.com/wso2/identity-apps/pull/8378) [`f8c18f0cc7868399735ffc30391741b86cc80126`](https://github.com/wso2/identity-apps/commit/f8c18f0cc7868399735ffc30391741b86cc80126) Thanks [@sadilchamishka](https://github.com/sadilchamishka)! - Attribute level input format support

- Updated dependencies [[`edd0e0eae566daddfadff7877e1fba13f1daeba9`](https://github.com/wso2/identity-apps/commit/edd0e0eae566daddfadff7877e1fba13f1daeba9), [`f8c18f0cc7868399735ffc30391741b86cc80126`](https://github.com/wso2/identity-apps/commit/f8c18f0cc7868399735ffc30391741b86cc80126)]:
  - @wso2is/core@2.9.1
  - @wso2is/admin.claims.v1@2.28.2
  - @wso2is/i18n@2.24.2

## 2.28.1

### Patch Changes

- [#8350](https://github.com/wso2/identity-apps/pull/8350) [`de96d36e86d954e9f55591c9adf2fdcde6ba5917`](https://github.com/wso2/identity-apps/commit/de96d36e86d954e9f55591c9adf2fdcde6ba5917) Thanks [@sadilchamishka](https://github.com/sadilchamishka)! - Change date data type to dateTime

- Updated dependencies [[`de96d36e86d954e9f55591c9adf2fdcde6ba5917`](https://github.com/wso2/identity-apps/commit/de96d36e86d954e9f55591c9adf2fdcde6ba5917), [`6f7979d5efcde8fcc76fba3b66649e71302f8e32`](https://github.com/wso2/identity-apps/commit/6f7979d5efcde8fcc76fba3b66649e71302f8e32)]:
  - @wso2is/admin.claims.v1@2.28.1
  - @wso2is/i18n@2.23.12

## 2.28.0

### Minor Changes

- [#8309](https://github.com/wso2/identity-apps/pull/8309) [`238533137505979cccd4f75d9de2c26ce8d20b50`](https://github.com/wso2/identity-apps/commit/238533137505979cccd4f75d9de2c26ce8d20b50) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Add data types support for user profile UI and refactor user profile codebase

### Patch Changes

- Updated dependencies [[`238533137505979cccd4f75d9de2c26ce8d20b50`](https://github.com/wso2/identity-apps/commit/238533137505979cccd4f75d9de2c26ce8d20b50)]:
  - @wso2is/admin.claims.v1@2.28.0
  - @wso2is/admin.users.v1@2.33.0
  - @wso2is/core@2.9.0
  - @wso2is/form@2.8.0

## 2.27.126

### Patch Changes

- [#8269](https://github.com/wso2/identity-apps/pull/8269) [`b108cde0b3aa77d8943ce0a7075db13c2ee5d9fd`](https://github.com/wso2/identity-apps/commit/b108cde0b3aa77d8943ce0a7075db13c2ee5d9fd) Thanks [@sadilchamishka](https://github.com/sadilchamishka)! - Fix attributes view page issue

- Updated dependencies [[`b108cde0b3aa77d8943ce0a7075db13c2ee5d9fd`](https://github.com/wso2/identity-apps/commit/b108cde0b3aa77d8943ce0a7075db13c2ee5d9fd)]:
  - @wso2is/admin.claims.v1@2.27.126

## 2.27.125

### Patch Changes

- [#8267](https://github.com/wso2/identity-apps/pull/8267) [`8330b84a7033ee46c1fd13f2e6de58a6ecab93e7`](https://github.com/wso2/identity-apps/commit/8330b84a7033ee46c1fd13f2e6de58a6ecab93e7) Thanks [@sadilchamishka](https://github.com/sadilchamishka)! - Fix attributes issue

- Updated dependencies [[`8330b84a7033ee46c1fd13f2e6de58a6ecab93e7`](https://github.com/wso2/identity-apps/commit/8330b84a7033ee46c1fd13f2e6de58a6ecab93e7)]:
  - @wso2is/admin.claims.v1@2.27.125
  - @wso2is/admin.core.v1@2.45.5

## 2.27.124

### Patch Changes

- [#8111](https://github.com/wso2/identity-apps/pull/8111) [`4b3b589d2b0dbbe651855efe39ab64d8da1adc31`](https://github.com/wso2/identity-apps/commit/4b3b589d2b0dbbe651855efe39ab64d8da1adc31) Thanks [@sadilchamishka](https://github.com/sadilchamishka)! - Data Type support for the attributes

- Updated dependencies [[`4b3b589d2b0dbbe651855efe39ab64d8da1adc31`](https://github.com/wso2/identity-apps/commit/4b3b589d2b0dbbe651855efe39ab64d8da1adc31)]:
  - @wso2is/admin.claims.v1@2.27.124
  - @wso2is/i18n@2.23.5

## 2.27.123

### Patch Changes

- [#8238](https://github.com/wso2/identity-apps/pull/8238) [`c051cd60349a962f1d9a4e988611a5b9cc63872f`](https://github.com/wso2/identity-apps/commit/c051cd60349a962f1d9a4e988611a5b9cc63872f) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Bump oxygen-ui version to 2.4.2

- Updated dependencies [[`89e33fb2f5ebc6ae39c965d616aa7d7841a6ad1f`](https://github.com/wso2/identity-apps/commit/89e33fb2f5ebc6ae39c965d616aa7d7841a6ad1f), [`c051cd60349a962f1d9a4e988611a5b9cc63872f`](https://github.com/wso2/identity-apps/commit/c051cd60349a962f1d9a4e988611a5b9cc63872f)]:
  - @wso2is/admin.core.v1@2.45.2
  - @wso2is/admin.server-configurations.v1@2.35.1
  - @wso2is/admin.organizations.v1@2.26.205
  - @wso2is/admin.extensions.v1@2.38.2
  - @wso2is/admin.userstores.v1@2.27.33
  - @wso2is/admin.validation.v1@2.27.144
  - @wso2is/admin.claims.v1@2.27.123
  - @wso2is/react-components@2.9.16
  - @wso2is/admin.users.v1@2.32.5
  - @wso2is/dynamic-forms@2.4.41
  - @wso2is/form@2.7.1

## 2.27.122

### Patch Changes

- [#8159](https://github.com/wso2/identity-apps/pull/8159) [`c2c860870f95ebb57e71f0cbe2383df5102345c1`](https://github.com/wso2/identity-apps/commit/c2c860870f95ebb57e71f0cbe2383df5102345c1) Thanks [@amanda-ariyaratne](https://github.com/amanda-ariyaratne)! - Show identity claims in SCIM mapping

- Updated dependencies [[`09d8b338d4b54547c052364326779f2575ac365f`](https://github.com/wso2/identity-apps/commit/09d8b338d4b54547c052364326779f2575ac365f), [`c2c860870f95ebb57e71f0cbe2383df5102345c1`](https://github.com/wso2/identity-apps/commit/c2c860870f95ebb57e71f0cbe2383df5102345c1)]:
  - @wso2is/react-components@2.9.14
  - @wso2is/admin.users.v1@2.31.5
  - @wso2is/theme@2.7.8
  - @wso2is/core@2.7.8
  - @wso2is/i18n@2.22.19
  - @wso2is/admin.claims.v1@2.27.122

## 2.27.121

### Patch Changes

- [#8118](https://github.com/wso2/identity-apps/pull/8118) [`c4aee527f3dad357cd7a62293d67ef6e884d927a`](https://github.com/wso2/identity-apps/commit/c4aee527f3dad357cd7a62293d67ef6e884d927a) Thanks [@amanda-ariyaratne](https://github.com/amanda-ariyaratne)! - Fix identity claims display based on config

- Updated dependencies [[`b279be403444037048c9bff8cfdfe881ee97ec15`](https://github.com/wso2/identity-apps/commit/b279be403444037048c9bff8cfdfe881ee97ec15), [`c4aee527f3dad357cd7a62293d67ef6e884d927a`](https://github.com/wso2/identity-apps/commit/c4aee527f3dad357cd7a62293d67ef6e884d927a)]:
  - @wso2is/admin.users.v1@2.31.2
  - @wso2is/admin.claims.v1@2.27.121
  - @wso2is/core@2.7.6

## 2.27.120

### Patch Changes

- [#8105](https://github.com/wso2/identity-apps/pull/8105) [`0657f736d806026521afa9d909f9daca000be7b2`](https://github.com/wso2/identity-apps/commit/0657f736d806026521afa9d909f9daca000be7b2) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Fix attributes view for sub organizations

- Updated dependencies [[`0657f736d806026521afa9d909f9daca000be7b2`](https://github.com/wso2/identity-apps/commit/0657f736d806026521afa9d909f9daca000be7b2)]:
  - @wso2is/admin.userstores.v1@2.27.32
  - @wso2is/admin.claims.v1@2.27.120

## 2.27.119

### Patch Changes

- [#8090](https://github.com/wso2/identity-apps/pull/8090) [`e4c1e6cb46bf7aa7a12b555aea9bf53c7ead99af`](https://github.com/wso2/identity-apps/commit/e4c1e6cb46bf7aa7a12b555aea9bf53c7ead99af) Thanks [@sadilchamishka](https://github.com/sadilchamishka)! - Disable the multi valued check box for the system claims

- Updated dependencies [[`e4c1e6cb46bf7aa7a12b555aea9bf53c7ead99af`](https://github.com/wso2/identity-apps/commit/e4c1e6cb46bf7aa7a12b555aea9bf53c7ead99af)]:
  - @wso2is/admin.claims.v1@2.27.119
  - @wso2is/i18n@2.22.14

## 2.27.118

### Patch Changes

- [#8074](https://github.com/wso2/identity-apps/pull/8074) [`eb86becc810ef24d64c36ef6cdbbe4d35eca33ef`](https://github.com/wso2/identity-apps/commit/eb86becc810ef24d64c36ef6cdbbe4d35eca33ef) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Revert "Fix attributes view for sub organizations"

- Updated dependencies [[`eb86becc810ef24d64c36ef6cdbbe4d35eca33ef`](https://github.com/wso2/identity-apps/commit/eb86becc810ef24d64c36ef6cdbbe4d35eca33ef)]:
  - @wso2is/admin.claims.v1@2.27.118

## 2.27.117

### Patch Changes

- [#7968](https://github.com/wso2/identity-apps/pull/7968) [`43bde29076aefa01ee70595cb7d63588034d750e`](https://github.com/wso2/identity-apps/commit/43bde29076aefa01ee70595cb7d63588034d750e) Thanks [@sadilchamishka](https://github.com/sadilchamishka)! - Provide first class support to configure claims as multi valued

- Updated dependencies [[`43bde29076aefa01ee70595cb7d63588034d750e`](https://github.com/wso2/identity-apps/commit/43bde29076aefa01ee70595cb7d63588034d750e)]:
  - @wso2is/admin.claims.v1@2.27.117
  - @wso2is/core@2.7.3
  - @wso2is/i18n@2.22.11

## 2.27.116

### Patch Changes

- [#8048](https://github.com/wso2/identity-apps/pull/8048) [`48a4e368d93a2338f39e78e8257ed339cba1896c`](https://github.com/wso2/identity-apps/commit/48a4e368d93a2338f39e78e8257ed339cba1896c) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Fix attributes view for sub organizations

- Updated dependencies [[`48a4e368d93a2338f39e78e8257ed339cba1896c`](https://github.com/wso2/identity-apps/commit/48a4e368d93a2338f39e78e8257ed339cba1896c)]:
  - @wso2is/admin.claims.v1@2.27.116

## 2.27.115

### Patch Changes

- [#8037](https://github.com/wso2/identity-apps/pull/8037) [`e09f6aac4d52f5385c2ebb62ec859decf86981ab`](https://github.com/wso2/identity-apps/commit/e09f6aac4d52f5385c2ebb62ec859decf86981ab) Thanks [@ashanthamara](https://github.com/ashanthamara)! - Allow "." in claim uri from UI

- Updated dependencies [[`f44217d609d530a8588ffcc0c2684569852e7c35`](https://github.com/wso2/identity-apps/commit/f44217d609d530a8588ffcc0c2684569852e7c35), [`e09f6aac4d52f5385c2ebb62ec859decf86981ab`](https://github.com/wso2/identity-apps/commit/e09f6aac4d52f5385c2ebb62ec859decf86981ab), [`5755f6304a3829c8a9d0ed277f18b9d7748f28f4`](https://github.com/wso2/identity-apps/commit/5755f6304a3829c8a9d0ed277f18b9d7748f28f4)]:
  - @wso2is/i18n@2.22.9
  - @wso2is/admin.claims.v1@2.27.115
  - @wso2is/admin.users.v1@2.30.122

## 2.27.114

### Patch Changes

- [#7926](https://github.com/wso2/identity-apps/pull/7926) [`598951c6131d3f9b420341a4ea7f70931966eb90`](https://github.com/wso2/identity-apps/commit/598951c6131d3f9b420341a4ea7f70931966eb90) Thanks [@JeethJJ](https://github.com/JeethJJ)! - Remove attribute name validation.

- Updated dependencies [[`598951c6131d3f9b420341a4ea7f70931966eb90`](https://github.com/wso2/identity-apps/commit/598951c6131d3f9b420341a4ea7f70931966eb90)]:
  - @wso2is/admin.claims.v1@2.27.114

## 2.27.113

### Patch Changes

- Updated dependencies [[`c78a6b3b4b54342fed9f06fceaef9aab27c53803`](https://github.com/wso2/identity-apps/commit/c78a6b3b4b54342fed9f06fceaef9aab27c53803)]:
  - @wso2is/admin.extensions.v1@2.36.128
  - @wso2is/admin.core.v1@2.40.6
  - @wso2is/admin.organizations.v1@2.26.203
  - @wso2is/admin.claims.v1@2.27.113
  - @wso2is/admin.server-configurations.v1@2.32.128
  - @wso2is/admin.users.v1@2.30.113
  - @wso2is/admin.userstores.v1@2.27.29
  - @wso2is/admin.validation.v1@2.27.141

## 2.27.112

### Patch Changes

- [#7759](https://github.com/wso2/identity-apps/pull/7759) [`281011fd2fd4b725d41dfc37e1747f3688d6b0f1`](https://github.com/wso2/identity-apps/commit/281011fd2fd4b725d41dfc37e1747f3688d6b0f1) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Replace userstore fetch API with UserStoreProvider in the console

- Updated dependencies [[`281011fd2fd4b725d41dfc37e1747f3688d6b0f1`](https://github.com/wso2/identity-apps/commit/281011fd2fd4b725d41dfc37e1747f3688d6b0f1), [`725295582b41eab8705a4e821d169499ced1c647`](https://github.com/wso2/identity-apps/commit/725295582b41eab8705a4e821d169499ced1c647)]:
  - @wso2is/admin.userstores.v1@2.27.28
  - @wso2is/admin.claims.v1@2.27.112
  - @wso2is/admin.users.v1@2.30.112
  - @wso2is/i18n@2.21.2
  - @wso2is/admin.extensions.v1@2.36.127
  - @wso2is/admin.core.v1@2.40.5
  - @wso2is/admin.organizations.v1@2.26.202
  - @wso2is/admin.validation.v1@2.27.140
  - @wso2is/admin.server-configurations.v1@2.32.127

## 2.27.111

### Patch Changes

- [#7772](https://github.com/wso2/identity-apps/pull/7772) [`ed9bf0a5a399bc0dd95a3219bf20eb81399ebcd3`](https://github.com/wso2/identity-apps/commit/ed9bf0a5a399bc0dd95a3219bf20eb81399ebcd3) Thanks [@JeethJJ](https://github.com/JeethJJ)! - Remove attribute name validation.

- Updated dependencies [[`ed9bf0a5a399bc0dd95a3219bf20eb81399ebcd3`](https://github.com/wso2/identity-apps/commit/ed9bf0a5a399bc0dd95a3219bf20eb81399ebcd3), [`152e91a6dd4848fe0fb0a0728a1e78fa97a88e12`](https://github.com/wso2/identity-apps/commit/152e91a6dd4848fe0fb0a0728a1e78fa97a88e12), [`b9163e60298aecf2d38e64752a00990387d3e512`](https://github.com/wso2/identity-apps/commit/b9163e60298aecf2d38e64752a00990387d3e512)]:
  - @wso2is/admin.claims.v1@2.27.111
  - @wso2is/i18n@2.21.1
  - @wso2is/admin.users.v1@2.30.111
  - @wso2is/admin.core.v1@2.40.4
  - @wso2is/admin.extensions.v1@2.36.126
  - @wso2is/admin.organizations.v1@2.26.201
  - @wso2is/admin.server-configurations.v1@2.32.126
  - @wso2is/admin.userstores.v1@2.27.27
  - @wso2is/admin.validation.v1@2.27.139

## 2.27.110

### Patch Changes

- Updated dependencies [[`782800184a6f99a2c0f4d0bc2c6bcc857d063c5c`](https://github.com/wso2/identity-apps/commit/782800184a6f99a2c0f4d0bc2c6bcc857d063c5c)]:
  - @wso2is/admin.users.v1@2.30.110
  - @wso2is/admin.core.v1@2.40.3
  - @wso2is/admin.claims.v1@2.27.110
  - @wso2is/admin.extensions.v1@2.36.125
  - @wso2is/admin.organizations.v1@2.26.200
  - @wso2is/admin.server-configurations.v1@2.32.125
  - @wso2is/admin.validation.v1@2.27.138
  - @wso2is/admin.userstores.v1@2.27.26

## 2.27.109

### Patch Changes

- Updated dependencies [[`8f5a1aff4e9e2f833fbdfd26c267149980ab713c`](https://github.com/wso2/identity-apps/commit/8f5a1aff4e9e2f833fbdfd26c267149980ab713c)]:
  - @wso2is/admin.core.v1@2.40.2
  - @wso2is/admin.claims.v1@2.27.109
  - @wso2is/admin.extensions.v1@2.36.124
  - @wso2is/admin.organizations.v1@2.26.199
  - @wso2is/admin.server-configurations.v1@2.32.124
  - @wso2is/admin.users.v1@2.30.109
  - @wso2is/admin.userstores.v1@2.27.25
  - @wso2is/admin.validation.v1@2.27.137

## 2.27.108

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.40.1
  - @wso2is/admin.extensions.v1@2.36.123
  - @wso2is/admin.organizations.v1@2.26.198
  - @wso2is/admin.claims.v1@2.27.108
  - @wso2is/admin.server-configurations.v1@2.32.123
  - @wso2is/admin.users.v1@2.30.108
  - @wso2is/admin.userstores.v1@2.27.24
  - @wso2is/admin.validation.v1@2.27.136

## 2.27.107

### Patch Changes

- [#7761](https://github.com/wso2/identity-apps/pull/7761) [`38613183948d20e9c77dfb157c6e8670cec9115a`](https://github.com/wso2/identity-apps/commit/38613183948d20e9c77dfb157c6e8670cec9115a) Thanks [@PasinduYeshan](https://github.com/PasinduYeshan)! - Update schemas list after updating the excluded user stores.

- Updated dependencies [[`04fdeac1d019db974616a0845dfda84aa353d582`](https://github.com/wso2/identity-apps/commit/04fdeac1d019db974616a0845dfda84aa353d582), [`38613183948d20e9c77dfb157c6e8670cec9115a`](https://github.com/wso2/identity-apps/commit/38613183948d20e9c77dfb157c6e8670cec9115a), [`6af3d7e6d134a33af3d3c78db354ad582b4e042b`](https://github.com/wso2/identity-apps/commit/6af3d7e6d134a33af3d3c78db354ad582b4e042b), [`197e2f76c9ec89c5080c1e52f74aa34a93931125`](https://github.com/wso2/identity-apps/commit/197e2f76c9ec89c5080c1e52f74aa34a93931125)]:
  - @wso2is/admin.core.v1@2.40.0
  - @wso2is/core@2.7.0
  - @wso2is/i18n@2.21.0
  - @wso2is/admin.claims.v1@2.27.107
  - @wso2is/admin.extensions.v1@2.36.122
  - @wso2is/admin.organizations.v1@2.26.197
  - @wso2is/admin.users.v1@2.30.107
  - @wso2is/admin.server-configurations.v1@2.32.122
  - @wso2is/admin.userstores.v1@2.27.23
  - @wso2is/admin.validation.v1@2.27.135
  - @wso2is/access-control@3.3.20
  - @wso2is/dynamic-forms@2.4.40
  - @wso2is/form@2.6.35
  - @wso2is/forms@2.3.22
  - @wso2is/react-components@2.9.12

## 2.27.106

### Patch Changes

- Updated dependencies [[`7e3fe5ae0d4985f1e72d02cb32cd76664d6bb2c6`](https://github.com/wso2/identity-apps/commit/7e3fe5ae0d4985f1e72d02cb32cd76664d6bb2c6)]:
  - @wso2is/admin.server-configurations.v1@2.32.121
  - @wso2is/admin.extensions.v1@2.36.121
  - @wso2is/admin.claims.v1@2.27.106
  - @wso2is/admin.core.v1@2.39.22
  - @wso2is/admin.users.v1@2.30.106
  - @wso2is/admin.validation.v1@2.27.134
  - @wso2is/admin.organizations.v1@2.26.196
  - @wso2is/admin.userstores.v1@2.27.22

## 2.27.105

### Patch Changes

- [#7746](https://github.com/wso2/identity-apps/pull/7746) [`3d2355ed161bed5a218f456c5ee85406b0d9bd58`](https://github.com/wso2/identity-apps/commit/3d2355ed161bed5a218f456c5ee85406b0d9bd58) Thanks [@amanda-ariyaratne](https://github.com/amanda-ariyaratne)! - Show SCIM2 custom schema tab by default

- Updated dependencies [[`0d61257ef6c3cae8be7b9bd7be7cc6b54654b243`](https://github.com/wso2/identity-apps/commit/0d61257ef6c3cae8be7b9bd7be7cc6b54654b243), [`3d2355ed161bed5a218f456c5ee85406b0d9bd58`](https://github.com/wso2/identity-apps/commit/3d2355ed161bed5a218f456c5ee85406b0d9bd58)]:
  - @wso2is/i18n@2.20.4
  - @wso2is/admin.claims.v1@2.27.105
  - @wso2is/admin.core.v1@2.39.21
  - @wso2is/admin.extensions.v1@2.36.120
  - @wso2is/admin.organizations.v1@2.26.195
  - @wso2is/admin.server-configurations.v1@2.32.120
  - @wso2is/admin.users.v1@2.30.105
  - @wso2is/admin.userstores.v1@2.27.21
  - @wso2is/admin.validation.v1@2.27.133

## 2.27.104

### Patch Changes

- Updated dependencies [[`ea321ccbcbb8a40339794b420fa8d9efee5deb67`](https://github.com/wso2/identity-apps/commit/ea321ccbcbb8a40339794b420fa8d9efee5deb67)]:
  - @wso2is/admin.validation.v1@2.27.132
  - @wso2is/admin.claims.v1@2.27.104
  - @wso2is/admin.core.v1@2.39.20
  - @wso2is/admin.extensions.v1@2.36.119
  - @wso2is/admin.server-configurations.v1@2.32.119
  - @wso2is/admin.users.v1@2.30.104
  - @wso2is/admin.organizations.v1@2.26.194
  - @wso2is/admin.userstores.v1@2.27.20

## 2.27.103

### Patch Changes

- Updated dependencies [[`1bb85bae9a71a678d1a955d4ae4ab9ff4b9375bc`](https://github.com/wso2/identity-apps/commit/1bb85bae9a71a678d1a955d4ae4ab9ff4b9375bc)]:
  - @wso2is/admin.users.v1@2.30.103
  - @wso2is/admin.claims.v1@2.27.103
  - @wso2is/admin.core.v1@2.39.19
  - @wso2is/admin.extensions.v1@2.36.118
  - @wso2is/admin.organizations.v1@2.26.193
  - @wso2is/admin.server-configurations.v1@2.32.118
  - @wso2is/admin.validation.v1@2.27.131
  - @wso2is/admin.userstores.v1@2.27.19

## 2.27.102

### Patch Changes

- Updated dependencies [[`b9724d43eb1b3ca457161f35d92944df1ba7649a`](https://github.com/wso2/identity-apps/commit/b9724d43eb1b3ca457161f35d92944df1ba7649a), [`6f2881510fbf5f6cf66e8cdbda001a8b3daa7887`](https://github.com/wso2/identity-apps/commit/6f2881510fbf5f6cf66e8cdbda001a8b3daa7887), [`698a0f90286bd0621ee7cdbd8209c68e7fcc5120`](https://github.com/wso2/identity-apps/commit/698a0f90286bd0621ee7cdbd8209c68e7fcc5120), [`1724eb611da9ff3d985ea8edd68047c97d75941b`](https://github.com/wso2/identity-apps/commit/1724eb611da9ff3d985ea8edd68047c97d75941b)]:
  - @wso2is/i18n@2.20.3
  - @wso2is/admin.core.v1@2.39.18
  - @wso2is/admin.claims.v1@2.27.102
  - @wso2is/admin.extensions.v1@2.36.117
  - @wso2is/admin.organizations.v1@2.26.192
  - @wso2is/admin.server-configurations.v1@2.32.117
  - @wso2is/admin.users.v1@2.30.102
  - @wso2is/admin.userstores.v1@2.27.18
  - @wso2is/admin.validation.v1@2.27.130

## 2.27.101

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.39.17
  - @wso2is/admin.extensions.v1@2.36.116
  - @wso2is/admin.organizations.v1@2.26.191
  - @wso2is/admin.claims.v1@2.27.101
  - @wso2is/admin.server-configurations.v1@2.32.116
  - @wso2is/admin.users.v1@2.30.101
  - @wso2is/admin.userstores.v1@2.27.17
  - @wso2is/admin.validation.v1@2.27.129

## 2.27.100

### Patch Changes

- [#7725](https://github.com/wso2/identity-apps/pull/7725) [`6c571c3244bd863c9bd6d02bd7e6383ebf98b5fc`](https://github.com/wso2/identity-apps/commit/6c571c3244bd863c9bd6d02bd7e6383ebf98b5fc) Thanks [@amanda-ariyaratne](https://github.com/amanda-ariyaratne)! - add scim attribute button to custom schema

- Updated dependencies [[`6c571c3244bd863c9bd6d02bd7e6383ebf98b5fc`](https://github.com/wso2/identity-apps/commit/6c571c3244bd863c9bd6d02bd7e6383ebf98b5fc), [`0e488f4fe3a8e1c080e19b097deed1c0cdc5bc90`](https://github.com/wso2/identity-apps/commit/0e488f4fe3a8e1c080e19b097deed1c0cdc5bc90)]:
  - @wso2is/admin.claims.v1@2.27.100
  - @wso2is/admin.extensions.v1@2.36.115
  - @wso2is/admin.users.v1@2.30.100
  - @wso2is/i18n@2.20.2
  - @wso2is/admin.core.v1@2.39.16
  - @wso2is/admin.organizations.v1@2.26.190
  - @wso2is/admin.server-configurations.v1@2.32.115
  - @wso2is/admin.userstores.v1@2.27.16
  - @wso2is/admin.validation.v1@2.27.128

## 2.27.99

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.39.15
  - @wso2is/admin.extensions.v1@2.36.114
  - @wso2is/admin.organizations.v1@2.26.189
  - @wso2is/admin.claims.v1@2.27.99
  - @wso2is/admin.server-configurations.v1@2.32.114
  - @wso2is/admin.users.v1@2.30.99
  - @wso2is/admin.userstores.v1@2.27.15
  - @wso2is/admin.validation.v1@2.27.127

## 2.27.98

### Patch Changes

- [#7720](https://github.com/wso2/identity-apps/pull/7720) [`271ec1b0f62c2314ac51477064796840ae154541`](https://github.com/wso2/identity-apps/commit/271ec1b0f62c2314ac51477064796840ae154541) Thanks [@amanda-ariyaratne](https://github.com/amanda-ariyaratne)! - Fix add attribute button in scim2 custom schema

- Updated dependencies [[`271ec1b0f62c2314ac51477064796840ae154541`](https://github.com/wso2/identity-apps/commit/271ec1b0f62c2314ac51477064796840ae154541)]:
  - @wso2is/admin.claims.v1@2.27.98
  - @wso2is/admin.core.v1@2.39.14
  - @wso2is/admin.extensions.v1@2.36.113
  - @wso2is/admin.users.v1@2.30.98
  - @wso2is/admin.organizations.v1@2.26.188
  - @wso2is/admin.server-configurations.v1@2.32.113
  - @wso2is/admin.userstores.v1@2.27.14
  - @wso2is/admin.validation.v1@2.27.126

## 2.27.97

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.39.13
  - @wso2is/admin.extensions.v1@2.36.112
  - @wso2is/admin.organizations.v1@2.26.187
  - @wso2is/admin.claims.v1@2.27.97
  - @wso2is/admin.server-configurations.v1@2.32.112
  - @wso2is/admin.users.v1@2.30.97
  - @wso2is/admin.userstores.v1@2.27.13
  - @wso2is/admin.validation.v1@2.27.125

## 2.27.96

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.39.12
  - @wso2is/admin.extensions.v1@2.36.111
  - @wso2is/admin.organizations.v1@2.26.186
  - @wso2is/admin.claims.v1@2.27.96
  - @wso2is/admin.server-configurations.v1@2.32.111
  - @wso2is/admin.users.v1@2.30.96
  - @wso2is/admin.userstores.v1@2.27.12
  - @wso2is/admin.validation.v1@2.27.124

## 2.27.95

### Patch Changes

- Updated dependencies [[`550d087571863f97af85e1f37a84582d230bbe94`](https://github.com/wso2/identity-apps/commit/550d087571863f97af85e1f37a84582d230bbe94), [`063fe9d369c650df20207653449962881bb3e963`](https://github.com/wso2/identity-apps/commit/063fe9d369c650df20207653449962881bb3e963), [`ae40c90f3a834fcbd18e7443ff348088e46457be`](https://github.com/wso2/identity-apps/commit/ae40c90f3a834fcbd18e7443ff348088e46457be)]:
  - @wso2is/form@2.6.34
  - @wso2is/i18n@2.20.1
  - @wso2is/admin.core.v1@2.39.11
  - @wso2is/admin.extensions.v1@2.36.110
  - @wso2is/admin.organizations.v1@2.26.185
  - @wso2is/admin.claims.v1@2.27.95
  - @wso2is/admin.server-configurations.v1@2.32.110
  - @wso2is/admin.users.v1@2.30.95
  - @wso2is/admin.userstores.v1@2.27.11
  - @wso2is/admin.validation.v1@2.27.123

## 2.27.94

### Patch Changes

- Updated dependencies [[`6e3c598e5c4d2b2bbd8cb5543ab3eea0fa4243df`](https://github.com/wso2/identity-apps/commit/6e3c598e5c4d2b2bbd8cb5543ab3eea0fa4243df)]:
  - @wso2is/i18n@2.20.0
  - @wso2is/admin.core.v1@2.39.10
  - @wso2is/admin.claims.v1@2.27.94
  - @wso2is/admin.extensions.v1@2.36.109
  - @wso2is/admin.organizations.v1@2.26.184
  - @wso2is/admin.server-configurations.v1@2.32.109
  - @wso2is/admin.users.v1@2.30.94
  - @wso2is/admin.userstores.v1@2.27.10
  - @wso2is/admin.validation.v1@2.27.122

## 2.27.93

### Patch Changes

- Updated dependencies [[`d692c742aca6c9349ff7349b98e528cc5083803d`](https://github.com/wso2/identity-apps/commit/d692c742aca6c9349ff7349b98e528cc5083803d)]:
  - @wso2is/admin.users.v1@2.30.93
  - @wso2is/admin.claims.v1@2.27.93
  - @wso2is/admin.core.v1@2.39.9
  - @wso2is/admin.extensions.v1@2.36.108
  - @wso2is/admin.organizations.v1@2.26.183
  - @wso2is/admin.server-configurations.v1@2.32.108
  - @wso2is/admin.validation.v1@2.27.121
  - @wso2is/admin.userstores.v1@2.27.9

## 2.27.92

### Patch Changes

- [#7701](https://github.com/wso2/identity-apps/pull/7701) [`f9752f1420e185f1a37ea267fb7edd336b8722ce`](https://github.com/wso2/identity-apps/commit/f9752f1420e185f1a37ea267fb7edd336b8722ce) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Trigger patch release to all packages to prepare for RC

- Updated dependencies [[`f9752f1420e185f1a37ea267fb7edd336b8722ce`](https://github.com/wso2/identity-apps/commit/f9752f1420e185f1a37ea267fb7edd336b8722ce)]:
  - @wso2is/admin.claims.v1@2.27.92
  - @wso2is/admin.core.v1@2.39.8
  - @wso2is/admin.extensions.v1@2.36.107
  - @wso2is/admin.organizations.v1@2.26.182
  - @wso2is/admin.server-configurations.v1@2.32.107
  - @wso2is/admin.users.v1@2.30.92
  - @wso2is/admin.userstores.v1@2.27.8
  - @wso2is/admin.validation.v1@2.27.120
  - @wso2is/access-control@3.3.19
  - @wso2is/core@2.6.5
  - @wso2is/dynamic-forms@2.4.39
  - @wso2is/form@2.6.33
  - @wso2is/forms@2.3.21
  - @wso2is/i18n@2.19.21
  - @wso2is/react-components@2.9.11
  - @wso2is/theme@2.6.11
  - @wso2is/validation@2.4.1

## 2.27.91

### Patch Changes

- [#7696](https://github.com/wso2/identity-apps/pull/7696) [`fe2ddf488812e6211d5b677e691f3d2bb2663ba7`](https://github.com/wso2/identity-apps/commit/fe2ddf488812e6211d5b677e691f3d2bb2663ba7) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Fix attribute settings reverting back to default state in uniquness property

- Updated dependencies [[`fe2ddf488812e6211d5b677e691f3d2bb2663ba7`](https://github.com/wso2/identity-apps/commit/fe2ddf488812e6211d5b677e691f3d2bb2663ba7), [`bc745eb2efbeee6f3ccc4356027a4d9f7b23e78d`](https://github.com/wso2/identity-apps/commit/bc745eb2efbeee6f3ccc4356027a4d9f7b23e78d)]:
  - @wso2is/admin.claims.v1@2.27.91
  - @wso2is/admin.users.v1@2.30.91
  - @wso2is/admin.core.v1@2.39.7
  - @wso2is/admin.extensions.v1@2.36.106
  - @wso2is/admin.organizations.v1@2.26.181
  - @wso2is/admin.server-configurations.v1@2.32.106
  - @wso2is/admin.validation.v1@2.27.119
  - @wso2is/admin.userstores.v1@2.27.7

## 2.27.90

### Patch Changes

- Updated dependencies [[`1166cdeb139983e4920a31dc43896628a869a5ef`](https://github.com/wso2/identity-apps/commit/1166cdeb139983e4920a31dc43896628a869a5ef)]:
  - @wso2is/i18n@2.19.20
  - @wso2is/admin.core.v1@2.39.6
  - @wso2is/admin.claims.v1@2.27.90
  - @wso2is/admin.extensions.v1@2.36.105
  - @wso2is/admin.organizations.v1@2.26.180
  - @wso2is/admin.server-configurations.v1@2.32.105
  - @wso2is/admin.users.v1@2.30.90
  - @wso2is/admin.userstores.v1@2.27.6
  - @wso2is/admin.validation.v1@2.27.118

## 2.27.89

### Patch Changes

- Updated dependencies [[`27fcd8492da2d6dcf7ea022093bc5848232eb170`](https://github.com/wso2/identity-apps/commit/27fcd8492da2d6dcf7ea022093bc5848232eb170), [`d7fe5b9e9df9f8b23d71c04df5678c400e8e8498`](https://github.com/wso2/identity-apps/commit/d7fe5b9e9df9f8b23d71c04df5678c400e8e8498), [`864badf8609514cf84fafc6b43e75836db537f2c`](https://github.com/wso2/identity-apps/commit/864badf8609514cf84fafc6b43e75836db537f2c)]:
  - @wso2is/admin.users.v1@2.30.89
  - @wso2is/admin.validation.v1@2.27.117
  - @wso2is/admin.core.v1@2.39.5
  - @wso2is/admin.extensions.v1@2.36.104
  - @wso2is/admin.organizations.v1@2.26.179
  - @wso2is/admin.claims.v1@2.27.89
  - @wso2is/admin.server-configurations.v1@2.32.104
  - @wso2is/admin.userstores.v1@2.27.5

## 2.27.88

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.39.4
  - @wso2is/admin.extensions.v1@2.36.103
  - @wso2is/admin.organizations.v1@2.26.178
  - @wso2is/admin.claims.v1@2.27.88
  - @wso2is/admin.server-configurations.v1@2.32.103
  - @wso2is/admin.users.v1@2.30.88
  - @wso2is/admin.userstores.v1@2.27.4
  - @wso2is/admin.validation.v1@2.27.116

## 2.27.87

### Patch Changes

- [#7651](https://github.com/wso2/identity-apps/pull/7651) [`7307019fcddc8f82f59cf236a2ac4d698ae3d992`](https://github.com/wso2/identity-apps/commit/7307019fcddc8f82f59cf236a2ac4d698ae3d992) Thanks [@amanda-ariyaratne](https://github.com/amanda-ariyaratne)! - Fix SCIM2 "Add Attribute Mapping" button

- Updated dependencies [[`7307019fcddc8f82f59cf236a2ac4d698ae3d992`](https://github.com/wso2/identity-apps/commit/7307019fcddc8f82f59cf236a2ac4d698ae3d992)]:
  - @wso2is/admin.extensions.v1@2.36.102
  - @wso2is/admin.claims.v1@2.27.87
  - @wso2is/admin.core.v1@2.39.3
  - @wso2is/admin.organizations.v1@2.26.177
  - @wso2is/admin.server-configurations.v1@2.32.102
  - @wso2is/admin.users.v1@2.30.87
  - @wso2is/admin.userstores.v1@2.27.3
  - @wso2is/admin.validation.v1@2.27.115

## 2.27.86

### Patch Changes

- Updated dependencies [[`6bb877f16b0274c87924bf33316e865310ab98f9`](https://github.com/wso2/identity-apps/commit/6bb877f16b0274c87924bf33316e865310ab98f9)]:
  - @wso2is/i18n@2.19.19
  - @wso2is/admin.core.v1@2.39.2
  - @wso2is/admin.extensions.v1@2.36.101
  - @wso2is/admin.organizations.v1@2.26.176
  - @wso2is/admin.users.v1@2.30.86
  - @wso2is/admin.claims.v1@2.27.86
  - @wso2is/admin.server-configurations.v1@2.32.101
  - @wso2is/admin.userstores.v1@2.27.2
  - @wso2is/admin.validation.v1@2.27.114

## 2.27.85

### Patch Changes

- Updated dependencies [[`43ec90ed4870404cc792ff5200c688e9950ec374`](https://github.com/wso2/identity-apps/commit/43ec90ed4870404cc792ff5200c688e9950ec374), [`08a178715b4ed016cfcb7ce04cad67ec68d392a4`](https://github.com/wso2/identity-apps/commit/08a178715b4ed016cfcb7ce04cad67ec68d392a4), [`50f5cf243b0d0ece263bb4ab5b1ce386ac45c5c5`](https://github.com/wso2/identity-apps/commit/50f5cf243b0d0ece263bb4ab5b1ce386ac45c5c5)]:
  - @wso2is/admin.userstores.v1@2.27.1
  - @wso2is/admin.users.v1@2.30.85
  - @wso2is/admin.claims.v1@2.27.85
  - @wso2is/admin.core.v1@2.39.1
  - @wso2is/admin.extensions.v1@2.36.100
  - @wso2is/admin.organizations.v1@2.26.175
  - @wso2is/admin.server-configurations.v1@2.32.100
  - @wso2is/admin.validation.v1@2.27.113

## 2.27.84

### Patch Changes

- Updated dependencies [[`b467e279a1973e67aaadf0586cb72a4dc1391c5f`](https://github.com/wso2/identity-apps/commit/b467e279a1973e67aaadf0586cb72a4dc1391c5f), [`b467e279a1973e67aaadf0586cb72a4dc1391c5f`](https://github.com/wso2/identity-apps/commit/b467e279a1973e67aaadf0586cb72a4dc1391c5f), [`47c768b2179f9768ebf9c858463e831ca4f079b3`](https://github.com/wso2/identity-apps/commit/47c768b2179f9768ebf9c858463e831ca4f079b3), [`785e8f986338acb7bff2eececf717b7c4f7c5575`](https://github.com/wso2/identity-apps/commit/785e8f986338acb7bff2eececf717b7c4f7c5575), [`e4657499f151f319f1dec5f2fe8166e590dde979`](https://github.com/wso2/identity-apps/commit/e4657499f151f319f1dec5f2fe8166e590dde979)]:
  - @wso2is/admin.users.v1@2.30.84
  - @wso2is/admin.userstores.v1@2.27.0
  - @wso2is/i18n@2.19.18
  - @wso2is/admin.core.v1@2.39.0
  - @wso2is/admin.extensions.v1@2.36.99
  - @wso2is/admin.organizations.v1@2.26.174
  - @wso2is/admin.validation.v1@2.27.112
  - @wso2is/admin.claims.v1@2.27.84
  - @wso2is/admin.server-configurations.v1@2.32.99

## 2.27.83

### Patch Changes

- Updated dependencies [[`0afe5d5ec9fa5ab010b383b7fb0e841ad79a9988`](https://github.com/wso2/identity-apps/commit/0afe5d5ec9fa5ab010b383b7fb0e841ad79a9988), [`de5b007ec4edabb377f2c495a43554f09d0ec3c4`](https://github.com/wso2/identity-apps/commit/de5b007ec4edabb377f2c495a43554f09d0ec3c4)]:
  - @wso2is/admin.users.v1@2.30.83
  - @wso2is/admin.claims.v1@2.27.83
  - @wso2is/admin.core.v1@2.38.42
  - @wso2is/admin.extensions.v1@2.36.98
  - @wso2is/admin.organizations.v1@2.26.173
  - @wso2is/admin.server-configurations.v1@2.32.98
  - @wso2is/admin.validation.v1@2.27.111
  - @wso2is/admin.userstores.v1@2.26.132

## 2.27.82

### Patch Changes

- [#7644](https://github.com/wso2/identity-apps/pull/7644) [`3e098ee7cace95919ee2ed56c4cd4bfbaea6873d`](https://github.com/wso2/identity-apps/commit/3e098ee7cace95919ee2ed56c4cd4bfbaea6873d) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Fix state update issue in the distinct attribute profile UI

- Updated dependencies [[`3e098ee7cace95919ee2ed56c4cd4bfbaea6873d`](https://github.com/wso2/identity-apps/commit/3e098ee7cace95919ee2ed56c4cd4bfbaea6873d), [`f7bb42d096766936209f550330a21b0d8b095dcb`](https://github.com/wso2/identity-apps/commit/f7bb42d096766936209f550330a21b0d8b095dcb)]:
  - @wso2is/admin.claims.v1@2.27.82
  - @wso2is/i18n@2.19.17
  - @wso2is/admin.users.v1@2.30.82
  - @wso2is/admin.core.v1@2.38.41
  - @wso2is/admin.extensions.v1@2.36.97
  - @wso2is/admin.organizations.v1@2.26.172
  - @wso2is/admin.server-configurations.v1@2.32.97
  - @wso2is/admin.userstores.v1@2.26.131
  - @wso2is/admin.validation.v1@2.27.110

## 2.27.81

### Patch Changes

- Updated dependencies [[`6c74317ac2e2ce9dcc9dc924eb9be20dd976fd92`](https://github.com/wso2/identity-apps/commit/6c74317ac2e2ce9dcc9dc924eb9be20dd976fd92)]:
  - @wso2is/theme@2.6.10
  - @wso2is/admin.core.v1@2.38.40
  - @wso2is/admin.extensions.v1@2.36.96
  - @wso2is/admin.server-configurations.v1@2.32.96
  - @wso2is/admin.users.v1@2.30.81
  - @wso2is/admin.organizations.v1@2.26.171
  - @wso2is/admin.validation.v1@2.27.109
  - @wso2is/admin.claims.v1@2.27.81
  - @wso2is/admin.userstores.v1@2.26.130
  - @wso2is/react-components@2.9.10
  - @wso2is/dynamic-forms@2.4.38
  - @wso2is/form@2.6.32

## 2.27.80

### Patch Changes

- Updated dependencies [[`588d8475fc682f241b92a3ee7a8759fa7f2ce840`](https://github.com/wso2/identity-apps/commit/588d8475fc682f241b92a3ee7a8759fa7f2ce840)]:
  - @wso2is/admin.users.v1@2.30.80
  - @wso2is/i18n@2.19.16
  - @wso2is/admin.claims.v1@2.27.80
  - @wso2is/admin.core.v1@2.38.39
  - @wso2is/admin.extensions.v1@2.36.95
  - @wso2is/admin.organizations.v1@2.26.170
  - @wso2is/admin.server-configurations.v1@2.32.95
  - @wso2is/admin.validation.v1@2.27.108
  - @wso2is/admin.userstores.v1@2.26.129

## 2.27.79

### Patch Changes

- [#7638](https://github.com/wso2/identity-apps/pull/7638) [`dccc229979d7cf244ada41117bf2e393bd494eaf`](https://github.com/wso2/identity-apps/commit/dccc229979d7cf244ada41117bf2e393bd494eaf) Thanks [@PasinduYeshan](https://github.com/PasinduYeshan)! - Disable mobile verification by privileged user

- Updated dependencies [[`dccc229979d7cf244ada41117bf2e393bd494eaf`](https://github.com/wso2/identity-apps/commit/dccc229979d7cf244ada41117bf2e393bd494eaf), [`64b957d696e6e3504f21bf8dac690edea49dee0a`](https://github.com/wso2/identity-apps/commit/64b957d696e6e3504f21bf8dac690edea49dee0a), [`54d830f55a940d7c8fb08ce733e8c09390ea9669`](https://github.com/wso2/identity-apps/commit/54d830f55a940d7c8fb08ce733e8c09390ea9669)]:
  - @wso2is/admin.claims.v1@2.27.79
  - @wso2is/admin.users.v1@2.30.79
  - @wso2is/admin.core.v1@2.38.38
  - @wso2is/admin.extensions.v1@2.36.94
  - @wso2is/admin.organizations.v1@2.26.169
  - @wso2is/admin.server-configurations.v1@2.32.94
  - @wso2is/admin.validation.v1@2.27.107
  - @wso2is/admin.userstores.v1@2.26.128

## 2.27.78

### Patch Changes

- Updated dependencies [[`484542389020cc30563621fcb420fd814214b121`](https://github.com/wso2/identity-apps/commit/484542389020cc30563621fcb420fd814214b121), [`84aeb0b9b3edd7c4d1db93631b4c73db50426525`](https://github.com/wso2/identity-apps/commit/84aeb0b9b3edd7c4d1db93631b4c73db50426525), [`ccb0b6b1e6bc018a9dcea67ab2aa1f6856971578`](https://github.com/wso2/identity-apps/commit/ccb0b6b1e6bc018a9dcea67ab2aa1f6856971578), [`97b2bd85075f00752190f276e496f272177b13ba`](https://github.com/wso2/identity-apps/commit/97b2bd85075f00752190f276e496f272177b13ba)]:
  - @wso2is/admin.core.v1@2.38.37
  - @wso2is/i18n@2.19.15
  - @wso2is/admin.extensions.v1@2.36.93
  - @wso2is/core@2.6.4
  - @wso2is/admin.users.v1@2.30.78
  - @wso2is/admin.organizations.v1@2.26.168
  - @wso2is/admin.claims.v1@2.27.78
  - @wso2is/admin.server-configurations.v1@2.32.93
  - @wso2is/admin.userstores.v1@2.26.127
  - @wso2is/admin.validation.v1@2.27.106
  - @wso2is/access-control@3.3.18
  - @wso2is/dynamic-forms@2.4.37
  - @wso2is/form@2.6.31
  - @wso2is/forms@2.3.20
  - @wso2is/react-components@2.9.9

## 2.27.77

### Patch Changes

- [#7555](https://github.com/wso2/identity-apps/pull/7555) [`28ce00c62618b523387d3b81812903b4028db804`](https://github.com/wso2/identity-apps/commit/28ce00c62618b523387d3b81812903b4028db804) Thanks [@PasinduYeshan](https://github.com/PasinduYeshan)! - Add mobile number verification on update expiry time

- Updated dependencies [[`28ce00c62618b523387d3b81812903b4028db804`](https://github.com/wso2/identity-apps/commit/28ce00c62618b523387d3b81812903b4028db804), [`dc82f34bd265ad68d8ddaeb857e91eccafe25c4f`](https://github.com/wso2/identity-apps/commit/dc82f34bd265ad68d8ddaeb857e91eccafe25c4f)]:
  - @wso2is/admin.claims.v1@2.27.77
  - @wso2is/i18n@2.19.14
  - @wso2is/admin.users.v1@2.30.77
  - @wso2is/admin.core.v1@2.38.36
  - @wso2is/admin.extensions.v1@2.36.92
  - @wso2is/admin.organizations.v1@2.26.167
  - @wso2is/admin.server-configurations.v1@2.32.92
  - @wso2is/admin.userstores.v1@2.26.126
  - @wso2is/admin.validation.v1@2.27.105

## 2.27.76

### Patch Changes

- Updated dependencies [[`e324a36fca92e7d5226a5d7471652509f86f1c47`](https://github.com/wso2/identity-apps/commit/e324a36fca92e7d5226a5d7471652509f86f1c47)]:
  - @wso2is/admin.users.v1@2.30.76
  - @wso2is/admin.core.v1@2.38.35
  - @wso2is/admin.extensions.v1@2.36.91
  - @wso2is/admin.organizations.v1@2.26.166
  - @wso2is/admin.validation.v1@2.27.104
  - @wso2is/admin.claims.v1@2.27.76
  - @wso2is/admin.server-configurations.v1@2.32.91
  - @wso2is/admin.userstores.v1@2.26.125

## 2.27.75

### Patch Changes

- Updated dependencies [[`5df48682c36c54efb1142b9e4a254b5cd94e44a6`](https://github.com/wso2/identity-apps/commit/5df48682c36c54efb1142b9e4a254b5cd94e44a6), [`1e3945672189e694468cba5dc932f95c3ef8a16e`](https://github.com/wso2/identity-apps/commit/1e3945672189e694468cba5dc932f95c3ef8a16e)]:
  - @wso2is/i18n@2.19.13
  - @wso2is/admin.users.v1@2.30.75
  - @wso2is/admin.core.v1@2.38.34
  - @wso2is/admin.extensions.v1@2.36.90
  - @wso2is/admin.organizations.v1@2.26.165
  - @wso2is/admin.validation.v1@2.27.103
  - @wso2is/admin.claims.v1@2.27.75
  - @wso2is/admin.server-configurations.v1@2.32.90
  - @wso2is/admin.userstores.v1@2.26.124

## 2.27.74

### Patch Changes

- Updated dependencies [[`f035717c13b4f7b38d903cfc571e7c73129aaf20`](https://github.com/wso2/identity-apps/commit/f035717c13b4f7b38d903cfc571e7c73129aaf20), [`38bc5ca0574d1632ffb432b198fc80596a8fe472`](https://github.com/wso2/identity-apps/commit/38bc5ca0574d1632ffb432b198fc80596a8fe472)]:
  - @wso2is/form@2.6.30
  - @wso2is/admin.organizations.v1@2.26.164
  - @wso2is/admin.core.v1@2.38.33
  - @wso2is/admin.claims.v1@2.27.74
  - @wso2is/admin.extensions.v1@2.36.89
  - @wso2is/admin.server-configurations.v1@2.32.89
  - @wso2is/admin.users.v1@2.30.74
  - @wso2is/admin.userstores.v1@2.26.123
  - @wso2is/admin.validation.v1@2.27.102

## 2.27.73

### Patch Changes

- [#7603](https://github.com/wso2/identity-apps/pull/7603) [`7262137d3207877ea593c9b95db6bda098e41702`](https://github.com/wso2/identity-apps/commit/7262137d3207877ea593c9b95db6bda098e41702) Thanks [@PasinduYeshan](https://github.com/PasinduYeshan)! - Fix sub org attribute mappings scope issue

- Updated dependencies [[`7262137d3207877ea593c9b95db6bda098e41702`](https://github.com/wso2/identity-apps/commit/7262137d3207877ea593c9b95db6bda098e41702), [`de1309533a723bd96043d1447a90f685bd307e5a`](https://github.com/wso2/identity-apps/commit/de1309533a723bd96043d1447a90f685bd307e5a)]:
  - @wso2is/admin.claims.v1@2.27.73
  - @wso2is/admin.core.v1@2.38.32
  - @wso2is/admin.validation.v1@2.27.101
  - @wso2is/admin.extensions.v1@2.36.88
  - @wso2is/admin.users.v1@2.30.73
  - @wso2is/admin.organizations.v1@2.26.163
  - @wso2is/admin.server-configurations.v1@2.32.88
  - @wso2is/admin.userstores.v1@2.26.122

## 2.27.72

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.38.31
  - @wso2is/admin.extensions.v1@2.36.87
  - @wso2is/admin.organizations.v1@2.26.162
  - @wso2is/admin.users.v1@2.30.72
  - @wso2is/admin.claims.v1@2.27.72
  - @wso2is/admin.server-configurations.v1@2.32.87
  - @wso2is/admin.userstores.v1@2.26.121
  - @wso2is/admin.validation.v1@2.27.100

## 2.27.71

### Patch Changes

- Updated dependencies [[`f87912f707015c530d64ec344f20433f6e0fa485`](https://github.com/wso2/identity-apps/commit/f87912f707015c530d64ec344f20433f6e0fa485), [`86cfa121e7a18a2d095eea97a42188c0afb378eb`](https://github.com/wso2/identity-apps/commit/86cfa121e7a18a2d095eea97a42188c0afb378eb)]:
  - @wso2is/admin.users.v1@2.30.71
  - @wso2is/i18n@2.19.12
  - @wso2is/admin.userstores.v1@2.26.120
  - @wso2is/admin.core.v1@2.38.30
  - @wso2is/admin.extensions.v1@2.36.86
  - @wso2is/admin.organizations.v1@2.26.161
  - @wso2is/admin.server-configurations.v1@2.32.86
  - @wso2is/admin.claims.v1@2.27.71
  - @wso2is/admin.validation.v1@2.27.99

## 2.27.70

### Patch Changes

- Updated dependencies [[`36ddeaa0617e495a35379ee5012f109082c5f511`](https://github.com/wso2/identity-apps/commit/36ddeaa0617e495a35379ee5012f109082c5f511)]:
  - @wso2is/admin.extensions.v1@2.36.85
  - @wso2is/admin.core.v1@2.38.29
  - @wso2is/i18n@2.19.11
  - @wso2is/admin.claims.v1@2.27.70
  - @wso2is/admin.organizations.v1@2.26.160
  - @wso2is/admin.server-configurations.v1@2.32.85
  - @wso2is/admin.users.v1@2.30.70
  - @wso2is/admin.userstores.v1@2.26.119
  - @wso2is/admin.validation.v1@2.27.98

## 2.27.69

### Patch Changes

- Updated dependencies [[`0aa4f0fd6251b9a48a3ce6d6c2b6e66ebf1b90e8`](https://github.com/wso2/identity-apps/commit/0aa4f0fd6251b9a48a3ce6d6c2b6e66ebf1b90e8)]:
  - @wso2is/admin.userstores.v1@2.26.118
  - @wso2is/admin.users.v1@2.30.69
  - @wso2is/admin.core.v1@2.38.28
  - @wso2is/admin.extensions.v1@2.36.84
  - @wso2is/admin.organizations.v1@2.26.159
  - @wso2is/admin.claims.v1@2.27.69
  - @wso2is/admin.server-configurations.v1@2.32.84
  - @wso2is/admin.validation.v1@2.27.97

## 2.27.68

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.38.27
  - @wso2is/admin.claims.v1@2.27.68
  - @wso2is/admin.extensions.v1@2.36.83
  - @wso2is/admin.organizations.v1@2.26.158
  - @wso2is/admin.server-configurations.v1@2.32.83
  - @wso2is/admin.users.v1@2.30.68
  - @wso2is/admin.userstores.v1@2.26.117
  - @wso2is/admin.validation.v1@2.27.96

## 2.27.67

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.38.26
  - @wso2is/admin.extensions.v1@2.36.82
  - @wso2is/admin.organizations.v1@2.26.157
  - @wso2is/admin.claims.v1@2.27.67
  - @wso2is/admin.server-configurations.v1@2.32.82
  - @wso2is/admin.users.v1@2.30.67
  - @wso2is/admin.userstores.v1@2.26.116
  - @wso2is/admin.validation.v1@2.27.95

## 2.27.66

### Patch Changes

- Updated dependencies [[`968a51fa1d33112f4c40e65f3dd2e3a7576dae35`](https://github.com/wso2/identity-apps/commit/968a51fa1d33112f4c40e65f3dd2e3a7576dae35), [`4fd677f7cfdef94cf0a01f9b0ada0671aeeb4831`](https://github.com/wso2/identity-apps/commit/4fd677f7cfdef94cf0a01f9b0ada0671aeeb4831)]:
  - @wso2is/i18n@2.19.10
  - @wso2is/theme@2.6.9
  - @wso2is/admin.core.v1@2.38.25
  - @wso2is/admin.extensions.v1@2.36.81
  - @wso2is/admin.organizations.v1@2.26.156
  - @wso2is/admin.server-configurations.v1@2.32.81
  - @wso2is/admin.users.v1@2.30.66
  - @wso2is/admin.claims.v1@2.27.66
  - @wso2is/admin.userstores.v1@2.26.115
  - @wso2is/admin.validation.v1@2.27.94
  - @wso2is/react-components@2.9.8
  - @wso2is/dynamic-forms@2.4.36
  - @wso2is/form@2.6.29

## 2.27.65

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.38.24
  - @wso2is/admin.extensions.v1@2.36.80
  - @wso2is/admin.organizations.v1@2.26.155
  - @wso2is/admin.server-configurations.v1@2.32.80
  - @wso2is/admin.users.v1@2.30.65
  - @wso2is/admin.claims.v1@2.27.65
  - @wso2is/admin.userstores.v1@2.26.114
  - @wso2is/admin.validation.v1@2.27.93

## 2.27.64

### Patch Changes

- Updated dependencies [[`1fcc6b498d66115c4ecada2fb204e9aa02b4f902`](https://github.com/wso2/identity-apps/commit/1fcc6b498d66115c4ecada2fb204e9aa02b4f902), [`b041a8138ec334f5b8ca43759811aef2701b4fef`](https://github.com/wso2/identity-apps/commit/b041a8138ec334f5b8ca43759811aef2701b4fef)]:
  - @wso2is/admin.organizations.v1@2.26.154
  - @wso2is/admin.extensions.v1@2.36.79
  - @wso2is/admin.claims.v1@2.27.64
  - @wso2is/admin.core.v1@2.38.23
  - @wso2is/admin.server-configurations.v1@2.32.79
  - @wso2is/admin.users.v1@2.30.64
  - @wso2is/admin.validation.v1@2.27.92
  - @wso2is/admin.userstores.v1@2.26.113

## 2.27.63

### Patch Changes

- Updated dependencies [[`c1c517a789ccef7f8ce198bf61f4b49a43e83643`](https://github.com/wso2/identity-apps/commit/c1c517a789ccef7f8ce198bf61f4b49a43e83643)]:
  - @wso2is/admin.server-configurations.v1@2.32.78
  - @wso2is/admin.claims.v1@2.27.63
  - @wso2is/admin.core.v1@2.38.22
  - @wso2is/admin.extensions.v1@2.36.78
  - @wso2is/admin.users.v1@2.30.63
  - @wso2is/admin.validation.v1@2.27.91
  - @wso2is/admin.organizations.v1@2.26.153
  - @wso2is/admin.userstores.v1@2.26.112

## 2.27.62

### Patch Changes

- Updated dependencies [[`ac5462d1d31e99e66511f1288f5d0d9227e848c8`](https://github.com/wso2/identity-apps/commit/ac5462d1d31e99e66511f1288f5d0d9227e848c8)]:
  - @wso2is/i18n@2.19.9
  - @wso2is/admin.core.v1@2.38.21
  - @wso2is/admin.extensions.v1@2.36.77
  - @wso2is/admin.organizations.v1@2.26.152
  - @wso2is/admin.claims.v1@2.27.62
  - @wso2is/admin.server-configurations.v1@2.32.77
  - @wso2is/admin.users.v1@2.30.62
  - @wso2is/admin.userstores.v1@2.26.111
  - @wso2is/admin.validation.v1@2.27.90

## 2.27.61

### Patch Changes

- Updated dependencies [[`8e418341bb2598088ac90ed7ef745319960834cb`](https://github.com/wso2/identity-apps/commit/8e418341bb2598088ac90ed7ef745319960834cb)]:
  - @wso2is/admin.users.v1@2.30.61
  - @wso2is/admin.core.v1@2.38.20
  - @wso2is/admin.extensions.v1@2.36.76
  - @wso2is/admin.organizations.v1@2.26.151
  - @wso2is/admin.claims.v1@2.27.61
  - @wso2is/admin.server-configurations.v1@2.32.76
  - @wso2is/admin.validation.v1@2.27.89
  - @wso2is/admin.userstores.v1@2.26.110

## 2.27.60

### Patch Changes

- Updated dependencies [[`9959872b4af362b4d778edff0801e44eef29b86e`](https://github.com/wso2/identity-apps/commit/9959872b4af362b4d778edff0801e44eef29b86e)]:
  - @wso2is/i18n@2.19.8
  - @wso2is/admin.core.v1@2.38.19
  - @wso2is/admin.extensions.v1@2.36.75
  - @wso2is/admin.organizations.v1@2.26.150
  - @wso2is/admin.claims.v1@2.27.60
  - @wso2is/admin.server-configurations.v1@2.32.75
  - @wso2is/admin.users.v1@2.30.60
  - @wso2is/admin.userstores.v1@2.26.109
  - @wso2is/admin.validation.v1@2.27.88

## 2.27.59

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.38.18
  - @wso2is/admin.extensions.v1@2.36.74
  - @wso2is/admin.organizations.v1@2.26.149
  - @wso2is/admin.claims.v1@2.27.59
  - @wso2is/admin.server-configurations.v1@2.32.74
  - @wso2is/admin.users.v1@2.30.59
  - @wso2is/admin.userstores.v1@2.26.108
  - @wso2is/admin.validation.v1@2.27.87

## 2.27.58

### Patch Changes

- [#7547](https://github.com/wso2/identity-apps/pull/7547) [`25472cb2e3404df1f97bfcadb50740ca5af8a951`](https://github.com/wso2/identity-apps/commit/25472cb2e3404df1f97bfcadb50740ca5af8a951) Thanks [@brionmario](https://github.com/brionmario)! - - Bump `@oxygen-ui` version.
  - Fix https://github.com/wso2/product-is/issues/22470
  - Fix https://github.com/wso2/product-is/issues/22471
- Updated dependencies [[`8cebca0336f5769f65fda60960b78d8404049301`](https://github.com/wso2/identity-apps/commit/8cebca0336f5769f65fda60960b78d8404049301), [`2d217e1db4e15705aff2c18a68fcb8e51f4db319`](https://github.com/wso2/identity-apps/commit/2d217e1db4e15705aff2c18a68fcb8e51f4db319), [`602921db40f920071cc38ccf8735f048a9486ebb`](https://github.com/wso2/identity-apps/commit/602921db40f920071cc38ccf8735f048a9486ebb), [`25472cb2e3404df1f97bfcadb50740ca5af8a951`](https://github.com/wso2/identity-apps/commit/25472cb2e3404df1f97bfcadb50740ca5af8a951)]:
  - @wso2is/react-components@2.9.7
  - @wso2is/core@2.6.3
  - @wso2is/i18n@2.19.7
  - @wso2is/theme@2.6.8
  - @wso2is/admin.server-configurations.v1@2.32.73
  - @wso2is/admin.organizations.v1@2.26.148
  - @wso2is/admin.extensions.v1@2.36.73
  - @wso2is/admin.userstores.v1@2.26.107
  - @wso2is/admin.validation.v1@2.27.86
  - @wso2is/admin.claims.v1@2.27.58
  - @wso2is/admin.users.v1@2.30.58
  - @wso2is/admin.core.v1@2.38.17
  - @wso2is/dynamic-forms@2.4.35
  - @wso2is/form@2.6.28
  - @wso2is/access-control@3.3.17
  - @wso2is/forms@2.3.19

## 2.27.57

### Patch Changes

- Updated dependencies [[`253fc31ee468af168e95c7e22bfa180e71b409d8`](https://github.com/wso2/identity-apps/commit/253fc31ee468af168e95c7e22bfa180e71b409d8)]:
  - @wso2is/admin.server-configurations.v1@2.32.72
  - @wso2is/admin.claims.v1@2.27.57
  - @wso2is/admin.core.v1@2.38.16
  - @wso2is/admin.extensions.v1@2.36.72
  - @wso2is/admin.users.v1@2.30.57
  - @wso2is/admin.validation.v1@2.27.85
  - @wso2is/admin.organizations.v1@2.26.147
  - @wso2is/admin.userstores.v1@2.26.106

## 2.27.56

### Patch Changes

- [#7531](https://github.com/wso2/identity-apps/pull/7531) [`8156ef36ebc15563e88b42477a2ce40a936d7add`](https://github.com/wso2/identity-apps/commit/8156ef36ebc15563e88b42477a2ce40a936d7add) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Fix state and loading issues in the users section

* [#7530](https://github.com/wso2/identity-apps/pull/7530) [`0d3ed8c3568d01f5f9b4858299025a917fec93c5`](https://github.com/wso2/identity-apps/commit/0d3ed8c3568d01f5f9b4858299025a917fec93c5) Thanks [@PasinduYeshan](https://github.com/PasinduYeshan)! - Fix attribute verification section scope issue

* Updated dependencies [[`4a8f0320d82b3c2ed9f26473e0d950a74a6080a8`](https://github.com/wso2/identity-apps/commit/4a8f0320d82b3c2ed9f26473e0d950a74a6080a8), [`d1bb49ef3881a4569df6ff2c976a250bb886e091`](https://github.com/wso2/identity-apps/commit/d1bb49ef3881a4569df6ff2c976a250bb886e091), [`863e421af246486a4d00034666ff3d64c13f37ce`](https://github.com/wso2/identity-apps/commit/863e421af246486a4d00034666ff3d64c13f37ce), [`2f4f0b8075af344cacad3a264545170aa0a151d7`](https://github.com/wso2/identity-apps/commit/2f4f0b8075af344cacad3a264545170aa0a151d7), [`8156ef36ebc15563e88b42477a2ce40a936d7add`](https://github.com/wso2/identity-apps/commit/8156ef36ebc15563e88b42477a2ce40a936d7add), [`8161cc441a1cf598f59f50e26d55527a1eb07cc7`](https://github.com/wso2/identity-apps/commit/8161cc441a1cf598f59f50e26d55527a1eb07cc7), [`0d3ed8c3568d01f5f9b4858299025a917fec93c5`](https://github.com/wso2/identity-apps/commit/0d3ed8c3568d01f5f9b4858299025a917fec93c5)]:
  - @wso2is/i18n@2.19.6
  - @wso2is/theme@2.6.7
  - @wso2is/admin.users.v1@2.30.56
  - @wso2is/admin.claims.v1@2.27.56
  - @wso2is/admin.server-configurations.v1@2.32.71
  - @wso2is/react-components@2.9.6
  - @wso2is/admin.core.v1@2.38.15
  - @wso2is/admin.extensions.v1@2.36.71
  - @wso2is/admin.organizations.v1@2.26.146
  - @wso2is/admin.userstores.v1@2.26.105
  - @wso2is/admin.validation.v1@2.27.84
  - @wso2is/dynamic-forms@2.4.34
  - @wso2is/form@2.6.27

## 2.27.55

### Patch Changes

- Updated dependencies [[`b4cba28321177f383170ac4bb7b4d75ce7ca404b`](https://github.com/wso2/identity-apps/commit/b4cba28321177f383170ac4bb7b4d75ce7ca404b)]:
  - @wso2is/i18n@2.19.5
  - @wso2is/admin.core.v1@2.38.14
  - @wso2is/admin.extensions.v1@2.36.70
  - @wso2is/admin.organizations.v1@2.26.145
  - @wso2is/admin.server-configurations.v1@2.32.70
  - @wso2is/admin.users.v1@2.30.55
  - @wso2is/admin.claims.v1@2.27.55
  - @wso2is/admin.userstores.v1@2.26.104
  - @wso2is/admin.validation.v1@2.27.83

## 2.27.54

### Patch Changes

- Updated dependencies [[`43ab5e89caf6862202104d13ecc45454c04c7fb0`](https://github.com/wso2/identity-apps/commit/43ab5e89caf6862202104d13ecc45454c04c7fb0)]:
  - @wso2is/admin.users.v1@2.30.54
  - @wso2is/forms@2.3.18
  - @wso2is/admin.claims.v1@2.27.54
  - @wso2is/admin.core.v1@2.38.13
  - @wso2is/admin.extensions.v1@2.36.69
  - @wso2is/admin.organizations.v1@2.26.144
  - @wso2is/admin.server-configurations.v1@2.32.69
  - @wso2is/admin.validation.v1@2.27.82
  - @wso2is/admin.userstores.v1@2.26.103

## 2.27.53

### Patch Changes

- Updated dependencies [[`0aca53b8d7f18b9d8488911500b86c7178eb9be6`](https://github.com/wso2/identity-apps/commit/0aca53b8d7f18b9d8488911500b86c7178eb9be6), [`36688f8894c54be04e79e8d2f2c97ddba30f688d`](https://github.com/wso2/identity-apps/commit/36688f8894c54be04e79e8d2f2c97ddba30f688d), [`04be5207ce0c3539ae960f3417151baa3d5bcddd`](https://github.com/wso2/identity-apps/commit/04be5207ce0c3539ae960f3417151baa3d5bcddd)]:
  - @wso2is/react-components@2.9.5
  - @wso2is/core@2.6.2
  - @wso2is/i18n@2.19.4
  - @wso2is/admin.core.v1@2.38.12
  - @wso2is/admin.extensions.v1@2.36.68
  - @wso2is/admin.organizations.v1@2.26.143
  - @wso2is/admin.claims.v1@2.27.53
  - @wso2is/admin.server-configurations.v1@2.32.68
  - @wso2is/admin.users.v1@2.30.53
  - @wso2is/admin.userstores.v1@2.26.102
  - @wso2is/admin.validation.v1@2.27.81
  - @wso2is/dynamic-forms@2.4.33
  - @wso2is/form@2.6.26
  - @wso2is/access-control@3.3.16
  - @wso2is/forms@2.3.17

## 2.27.52

### Patch Changes

- Updated dependencies [[`e1fd42a4d68b6b9c3d06c36b749fa46bb04c064d`](https://github.com/wso2/identity-apps/commit/e1fd42a4d68b6b9c3d06c36b749fa46bb04c064d)]:
  - @wso2is/admin.core.v1@2.38.11
  - @wso2is/admin.claims.v1@2.27.52
  - @wso2is/admin.extensions.v1@2.36.67
  - @wso2is/admin.organizations.v1@2.26.142
  - @wso2is/admin.server-configurations.v1@2.32.67
  - @wso2is/admin.users.v1@2.30.52
  - @wso2is/admin.userstores.v1@2.26.101
  - @wso2is/admin.validation.v1@2.27.80

## 2.27.51

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.38.10
  - @wso2is/admin.extensions.v1@2.36.66
  - @wso2is/admin.organizations.v1@2.26.141
  - @wso2is/admin.claims.v1@2.27.51
  - @wso2is/admin.server-configurations.v1@2.32.66
  - @wso2is/admin.users.v1@2.30.51
  - @wso2is/admin.userstores.v1@2.26.100
  - @wso2is/admin.validation.v1@2.27.79

## 2.27.50

### Patch Changes

- Updated dependencies [[`6994a4d6ef9d39263556cb06ece735cd72c96bf5`](https://github.com/wso2/identity-apps/commit/6994a4d6ef9d39263556cb06ece735cd72c96bf5), [`2c831ff7dc0a263fc0ed20b4599f4a13dd4dc6df`](https://github.com/wso2/identity-apps/commit/2c831ff7dc0a263fc0ed20b4599f4a13dd4dc6df), [`a9231ac6175b28be3d696cb55004cca77191402e`](https://github.com/wso2/identity-apps/commit/a9231ac6175b28be3d696cb55004cca77191402e)]:
  - @wso2is/theme@2.6.6
  - @wso2is/react-components@2.9.4
  - @wso2is/i18n@2.19.3
  - @wso2is/admin.extensions.v1@2.36.65
  - @wso2is/admin.claims.v1@2.27.50
  - @wso2is/admin.organizations.v1@2.26.140
  - @wso2is/admin.server-configurations.v1@2.32.65
  - @wso2is/admin.users.v1@2.30.50
  - @wso2is/admin.userstores.v1@2.26.99
  - @wso2is/admin.validation.v1@2.27.78
  - @wso2is/admin.core.v1@2.38.9
  - @wso2is/dynamic-forms@2.4.32
  - @wso2is/form@2.6.25

## 2.27.49

### Patch Changes

- Updated dependencies [[`ab6106079bb48bb3b4207aadf592a7cd3df6c4f2`](https://github.com/wso2/identity-apps/commit/ab6106079bb48bb3b4207aadf592a7cd3df6c4f2)]:
  - @wso2is/admin.users.v1@2.30.49
  - @wso2is/admin.claims.v1@2.27.49
  - @wso2is/admin.core.v1@2.38.8
  - @wso2is/admin.extensions.v1@2.36.64
  - @wso2is/admin.organizations.v1@2.26.139
  - @wso2is/admin.server-configurations.v1@2.32.64
  - @wso2is/admin.validation.v1@2.27.77
  - @wso2is/admin.userstores.v1@2.26.98

## 2.27.48

### Patch Changes

- Updated dependencies [[`480166a60002ab0a856aeada79fa3b7fb0a814ce`](https://github.com/wso2/identity-apps/commit/480166a60002ab0a856aeada79fa3b7fb0a814ce), [`79babcaf1edcd195d6da04f39903056b106b1c32`](https://github.com/wso2/identity-apps/commit/79babcaf1edcd195d6da04f39903056b106b1c32)]:
  - @wso2is/admin.users.v1@2.30.48
  - @wso2is/theme@2.6.5
  - @wso2is/admin.claims.v1@2.27.48
  - @wso2is/admin.core.v1@2.38.7
  - @wso2is/admin.extensions.v1@2.36.63
  - @wso2is/admin.organizations.v1@2.26.138
  - @wso2is/admin.server-configurations.v1@2.32.63
  - @wso2is/admin.validation.v1@2.27.76
  - @wso2is/admin.userstores.v1@2.26.97
  - @wso2is/react-components@2.9.3
  - @wso2is/dynamic-forms@2.4.31
  - @wso2is/form@2.6.24

## 2.27.47

### Patch Changes

- Updated dependencies [[`bb8c0b38541fe6bb367f74621b4c27587d82ebdd`](https://github.com/wso2/identity-apps/commit/bb8c0b38541fe6bb367f74621b4c27587d82ebdd)]:
  - @wso2is/admin.server-configurations.v1@2.32.62
  - @wso2is/core@2.6.1
  - @wso2is/admin.claims.v1@2.27.47
  - @wso2is/admin.core.v1@2.38.6
  - @wso2is/admin.extensions.v1@2.36.62
  - @wso2is/admin.users.v1@2.30.47
  - @wso2is/admin.validation.v1@2.27.75
  - @wso2is/admin.organizations.v1@2.26.137
  - @wso2is/admin.userstores.v1@2.26.96
  - @wso2is/access-control@3.3.15
  - @wso2is/dynamic-forms@2.4.30
  - @wso2is/form@2.6.23
  - @wso2is/forms@2.3.16
  - @wso2is/i18n@2.19.2
  - @wso2is/react-components@2.9.2

## 2.27.46

### Patch Changes

- Updated dependencies [[`18a74388ea24649a45d9cf9cf47cee491bd7b216`](https://github.com/wso2/identity-apps/commit/18a74388ea24649a45d9cf9cf47cee491bd7b216), [`21db5cdc160709b1fde7b72025655976ce1b1f6f`](https://github.com/wso2/identity-apps/commit/21db5cdc160709b1fde7b72025655976ce1b1f6f)]:
  - @wso2is/i18n@2.19.1
  - @wso2is/admin.users.v1@2.30.46
  - @wso2is/admin.core.v1@2.38.5
  - @wso2is/admin.extensions.v1@2.36.61
  - @wso2is/admin.organizations.v1@2.26.136
  - @wso2is/admin.claims.v1@2.27.46
  - @wso2is/admin.server-configurations.v1@2.32.61
  - @wso2is/admin.userstores.v1@2.26.95
  - @wso2is/admin.validation.v1@2.27.74

## 2.27.45

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.38.4
  - @wso2is/admin.extensions.v1@2.36.60
  - @wso2is/admin.organizations.v1@2.26.135
  - @wso2is/admin.users.v1@2.30.45
  - @wso2is/admin.claims.v1@2.27.45
  - @wso2is/admin.server-configurations.v1@2.32.60
  - @wso2is/admin.userstores.v1@2.26.94
  - @wso2is/admin.validation.v1@2.27.73

## 2.27.44

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.38.3
  - @wso2is/admin.extensions.v1@2.36.59
  - @wso2is/admin.organizations.v1@2.26.134
  - @wso2is/admin.claims.v1@2.27.44
  - @wso2is/admin.server-configurations.v1@2.32.59
  - @wso2is/admin.users.v1@2.30.44
  - @wso2is/admin.userstores.v1@2.26.93
  - @wso2is/admin.validation.v1@2.27.72

## 2.27.43

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.38.2
  - @wso2is/admin.extensions.v1@2.36.58
  - @wso2is/admin.organizations.v1@2.26.133
  - @wso2is/admin.users.v1@2.30.43
  - @wso2is/admin.validation.v1@2.27.71
  - @wso2is/admin.claims.v1@2.27.43
  - @wso2is/admin.server-configurations.v1@2.32.58
  - @wso2is/admin.userstores.v1@2.26.92

## 2.27.42

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.38.1
  - @wso2is/admin.extensions.v1@2.36.57
  - @wso2is/admin.organizations.v1@2.26.132
  - @wso2is/admin.users.v1@2.30.42
  - @wso2is/admin.validation.v1@2.27.70
  - @wso2is/admin.claims.v1@2.27.42
  - @wso2is/admin.server-configurations.v1@2.32.57
  - @wso2is/admin.userstores.v1@2.26.91

## 2.27.41

### Patch Changes

- Updated dependencies [[`48f29c2d78a19be905c80ccd0873130a1e9835f8`](https://github.com/wso2/identity-apps/commit/48f29c2d78a19be905c80ccd0873130a1e9835f8), [`5f74a67b842b049e740d0c006410c055249e5c0d`](https://github.com/wso2/identity-apps/commit/5f74a67b842b049e740d0c006410c055249e5c0d)]:
  - @wso2is/admin.users.v1@2.30.41
  - @wso2is/admin.core.v1@2.38.0
  - @wso2is/i18n@2.19.0
  - @wso2is/admin.claims.v1@2.27.41
  - @wso2is/admin.extensions.v1@2.36.56
  - @wso2is/admin.organizations.v1@2.26.131
  - @wso2is/admin.server-configurations.v1@2.32.56
  - @wso2is/admin.validation.v1@2.27.69
  - @wso2is/admin.userstores.v1@2.26.90

## 2.27.40

### Patch Changes

- Updated dependencies [[`0fe45738f242dfe6672745d4203e9cf7dad2bde7`](https://github.com/wso2/identity-apps/commit/0fe45738f242dfe6672745d4203e9cf7dad2bde7)]:
  - @wso2is/admin.core.v1@2.37.38
  - @wso2is/admin.claims.v1@2.27.40
  - @wso2is/admin.extensions.v1@2.36.55
  - @wso2is/admin.organizations.v1@2.26.130
  - @wso2is/admin.server-configurations.v1@2.32.55
  - @wso2is/admin.users.v1@2.30.40
  - @wso2is/admin.userstores.v1@2.26.89
  - @wso2is/admin.validation.v1@2.27.68

## 2.27.39

### Patch Changes

- Updated dependencies [[`f8d897f936c4eaf890f0534abcce1aa66c7a5c95`](https://github.com/wso2/identity-apps/commit/f8d897f936c4eaf890f0534abcce1aa66c7a5c95)]:
  - @wso2is/admin.core.v1@2.37.37
  - @wso2is/admin.extensions.v1@2.36.54
  - @wso2is/admin.organizations.v1@2.26.129
  - @wso2is/admin.claims.v1@2.27.39
  - @wso2is/admin.server-configurations.v1@2.32.54
  - @wso2is/admin.users.v1@2.30.39
  - @wso2is/admin.userstores.v1@2.26.88
  - @wso2is/admin.validation.v1@2.27.67

## 2.27.38

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.37.36
  - @wso2is/admin.extensions.v1@2.36.53
  - @wso2is/admin.organizations.v1@2.26.128
  - @wso2is/admin.claims.v1@2.27.38
  - @wso2is/admin.server-configurations.v1@2.32.53
  - @wso2is/admin.users.v1@2.30.38
  - @wso2is/admin.userstores.v1@2.26.87
  - @wso2is/admin.validation.v1@2.27.66

## 2.27.37

### Patch Changes

- Updated dependencies [[`c1567e073a5a1589496101d34019dea11f215949`](https://github.com/wso2/identity-apps/commit/c1567e073a5a1589496101d34019dea11f215949)]:
  - @wso2is/admin.users.v1@2.30.37
  - @wso2is/admin.claims.v1@2.27.37
  - @wso2is/admin.core.v1@2.37.35
  - @wso2is/admin.extensions.v1@2.36.52
  - @wso2is/admin.organizations.v1@2.26.127
  - @wso2is/admin.server-configurations.v1@2.32.52
  - @wso2is/admin.validation.v1@2.27.65
  - @wso2is/admin.userstores.v1@2.26.86

## 2.27.36

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.37.34
  - @wso2is/admin.extensions.v1@2.36.51
  - @wso2is/admin.organizations.v1@2.26.126
  - @wso2is/admin.users.v1@2.30.36
  - @wso2is/admin.validation.v1@2.27.64
  - @wso2is/admin.claims.v1@2.27.36
  - @wso2is/admin.server-configurations.v1@2.32.51
  - @wso2is/admin.userstores.v1@2.26.85

## 2.27.35

### Patch Changes

- Updated dependencies [[`216ef9336657dee546fd212705ccc023e61fb923`](https://github.com/wso2/identity-apps/commit/216ef9336657dee546fd212705ccc023e61fb923)]:
  - @wso2is/admin.users.v1@2.30.35
  - @wso2is/i18n@2.18.3
  - @wso2is/admin.claims.v1@2.27.35
  - @wso2is/admin.core.v1@2.37.33
  - @wso2is/admin.extensions.v1@2.36.50
  - @wso2is/admin.organizations.v1@2.26.125
  - @wso2is/admin.server-configurations.v1@2.32.50
  - @wso2is/admin.validation.v1@2.27.63
  - @wso2is/admin.userstores.v1@2.26.84

## 2.27.34

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.37.32
  - @wso2is/admin.claims.v1@2.27.34
  - @wso2is/admin.extensions.v1@2.36.49
  - @wso2is/admin.organizations.v1@2.26.124
  - @wso2is/admin.server-configurations.v1@2.32.49
  - @wso2is/admin.users.v1@2.30.34
  - @wso2is/admin.userstores.v1@2.26.83
  - @wso2is/admin.validation.v1@2.27.62

## 2.27.33

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.37.31
  - @wso2is/admin.extensions.v1@2.36.48
  - @wso2is/admin.organizations.v1@2.26.123
  - @wso2is/admin.claims.v1@2.27.33
  - @wso2is/admin.server-configurations.v1@2.32.48
  - @wso2is/admin.users.v1@2.30.33
  - @wso2is/admin.userstores.v1@2.26.82
  - @wso2is/admin.validation.v1@2.27.61

## 2.27.32

### Patch Changes

- Updated dependencies [[`991ff0e5349d6bc87f6b8d3559f84fcfe7953004`](https://github.com/wso2/identity-apps/commit/991ff0e5349d6bc87f6b8d3559f84fcfe7953004)]:
  - @wso2is/admin.users.v1@2.30.32
  - @wso2is/admin.claims.v1@2.27.32
  - @wso2is/admin.core.v1@2.37.30
  - @wso2is/admin.extensions.v1@2.36.47
  - @wso2is/admin.organizations.v1@2.26.122
  - @wso2is/admin.server-configurations.v1@2.32.47
  - @wso2is/admin.validation.v1@2.27.60
  - @wso2is/admin.userstores.v1@2.26.81

## 2.27.31

### Patch Changes

- Updated dependencies [[`18e8c1c6768f359ebfb0424152c6585df98249a5`](https://github.com/wso2/identity-apps/commit/18e8c1c6768f359ebfb0424152c6585df98249a5)]:
  - @wso2is/admin.extensions.v1@2.36.46
  - @wso2is/admin.claims.v1@2.27.31
  - @wso2is/admin.core.v1@2.37.29
  - @wso2is/admin.organizations.v1@2.26.121
  - @wso2is/admin.server-configurations.v1@2.32.46
  - @wso2is/admin.users.v1@2.30.31
  - @wso2is/admin.userstores.v1@2.26.80
  - @wso2is/admin.validation.v1@2.27.59

## 2.27.30

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.37.28
  - @wso2is/admin.extensions.v1@2.36.45
  - @wso2is/admin.organizations.v1@2.26.120
  - @wso2is/admin.claims.v1@2.27.30
  - @wso2is/admin.server-configurations.v1@2.32.45
  - @wso2is/admin.users.v1@2.30.30
  - @wso2is/admin.userstores.v1@2.26.79
  - @wso2is/admin.validation.v1@2.27.58

## 2.27.29

### Patch Changes

- Updated dependencies [[`c9245493cf5b3ae0f02b13d85c3905223cfcb21d`](https://github.com/wso2/identity-apps/commit/c9245493cf5b3ae0f02b13d85c3905223cfcb21d)]:
  - @wso2is/admin.organizations.v1@2.26.119
  - @wso2is/admin.extensions.v1@2.36.44
  - @wso2is/admin.userstores.v1@2.26.78
  - @wso2is/admin.claims.v1@2.27.29
  - @wso2is/admin.core.v1@2.37.27
  - @wso2is/admin.server-configurations.v1@2.32.44
  - @wso2is/admin.users.v1@2.30.29
  - @wso2is/admin.validation.v1@2.27.57

## 2.27.28

### Patch Changes

- [#7332](https://github.com/wso2/identity-apps/pull/7332) [`4da42930c024dedb5002867b82928df3198c5546`](https://github.com/wso2/identity-apps/commit/4da42930c024dedb5002867b82928df3198c5546) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Remove barrel files from @wso2is/admin.core.v1 module

- Updated dependencies [[`4da42930c024dedb5002867b82928df3198c5546`](https://github.com/wso2/identity-apps/commit/4da42930c024dedb5002867b82928df3198c5546), [`1aa2273fe1f0a066f9623e6b2a25833f277be7f9`](https://github.com/wso2/identity-apps/commit/1aa2273fe1f0a066f9623e6b2a25833f277be7f9)]:
  - @wso2is/admin.server-configurations.v1@2.32.43
  - @wso2is/admin.organizations.v1@2.26.118
  - @wso2is/admin.extensions.v1@2.36.43
  - @wso2is/admin.userstores.v1@2.26.77
  - @wso2is/admin.validation.v1@2.27.56
  - @wso2is/admin.claims.v1@2.27.28
  - @wso2is/react-components@2.9.1
  - @wso2is/admin.users.v1@2.30.28
  - @wso2is/admin.core.v1@2.37.26
  - @wso2is/dynamic-forms@2.4.29
  - @wso2is/theme@2.6.4
  - @wso2is/form@2.6.22
  - @wso2is/i18n@2.18.2

## 2.27.27

### Patch Changes

- Updated dependencies [[`e6715bb83a7e674a02443f68ffdd71aeb82f64ed`](https://github.com/wso2/identity-apps/commit/e6715bb83a7e674a02443f68ffdd71aeb82f64ed), [`b4f965e293948682763b30059ee9dca47f9bc744`](https://github.com/wso2/identity-apps/commit/b4f965e293948682763b30059ee9dca47f9bc744), [`756bca6449a5f4092cbea1a27939cd2c95452c4c`](https://github.com/wso2/identity-apps/commit/756bca6449a5f4092cbea1a27939cd2c95452c4c)]:
  - @wso2is/admin.users.v1@2.30.27
  - @wso2is/admin.validation.v1@2.27.55
  - @wso2is/admin.core.v1@2.37.25
  - @wso2is/i18n@2.18.1
  - @wso2is/admin.claims.v1@2.27.27
  - @wso2is/admin.extensions.v1@2.36.42
  - @wso2is/admin.organizations.v1@2.26.117
  - @wso2is/admin.server-configurations.v1@2.32.42
  - @wso2is/admin.userstores.v1@2.26.76

## 2.27.26

### Patch Changes

- Updated dependencies [[`6d6d70456efbff3725a566889de169fb91eba0a3`](https://github.com/wso2/identity-apps/commit/6d6d70456efbff3725a566889de169fb91eba0a3)]:
  - @wso2is/i18n@2.18.0
  - @wso2is/admin.core.v1@2.37.24
  - @wso2is/admin.claims.v1@2.27.26
  - @wso2is/admin.extensions.v1@2.36.41
  - @wso2is/admin.organizations.v1@2.26.116
  - @wso2is/admin.server-configurations.v1@2.32.41
  - @wso2is/admin.users.v1@2.30.26
  - @wso2is/admin.userstores.v1@2.26.75
  - @wso2is/admin.validation.v1@2.27.54

## 2.27.25

### Patch Changes

- Updated dependencies [[`487651a6db5cfa2b19468f9cb1219d7c23fad989`](https://github.com/wso2/identity-apps/commit/487651a6db5cfa2b19468f9cb1219d7c23fad989)]:
  - @wso2is/admin.server-configurations.v1@2.32.40
  - @wso2is/admin.claims.v1@2.27.25
  - @wso2is/admin.core.v1@2.37.23
  - @wso2is/admin.extensions.v1@2.36.40
  - @wso2is/admin.users.v1@2.30.25
  - @wso2is/admin.validation.v1@2.27.53
  - @wso2is/admin.organizations.v1@2.26.115
  - @wso2is/admin.userstores.v1@2.26.74

## 2.27.24

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.37.22
  - @wso2is/admin.extensions.v1@2.36.39
  - @wso2is/admin.organizations.v1@2.26.114
  - @wso2is/admin.users.v1@2.30.24
  - @wso2is/admin.validation.v1@2.27.52
  - @wso2is/admin.claims.v1@2.27.24
  - @wso2is/admin.server-configurations.v1@2.32.39
  - @wso2is/admin.userstores.v1@2.26.73

## 2.27.23

### Patch Changes

- Updated dependencies [[`b67d22c81d5c8be72c09abd36ed829a88fb22a4b`](https://github.com/wso2/identity-apps/commit/b67d22c81d5c8be72c09abd36ed829a88fb22a4b), [`985c81584c0d9d2a803b3ee12fc80d473249e341`](https://github.com/wso2/identity-apps/commit/985c81584c0d9d2a803b3ee12fc80d473249e341)]:
  - @wso2is/react-components@2.9.0
  - @wso2is/core@2.6.0
  - @wso2is/i18n@2.17.0
  - @wso2is/admin.claims.v1@2.27.23
  - @wso2is/admin.core.v1@2.37.21
  - @wso2is/admin.extensions.v1@2.36.38
  - @wso2is/admin.organizations.v1@2.26.113
  - @wso2is/admin.server-configurations.v1@2.32.38
  - @wso2is/admin.users.v1@2.30.23
  - @wso2is/admin.userstores.v1@2.26.72
  - @wso2is/admin.validation.v1@2.27.51
  - @wso2is/dynamic-forms@2.4.28
  - @wso2is/form@2.6.21
  - @wso2is/access-control@3.3.14
  - @wso2is/forms@2.3.15

## 2.27.22

### Patch Changes

- Updated dependencies [[`bbfb046145fb557911950c923dc7dd08507f6822`](https://github.com/wso2/identity-apps/commit/bbfb046145fb557911950c923dc7dd08507f6822)]:
  - @wso2is/admin.extensions.v1@2.36.37
  - @wso2is/i18n@2.16.12
  - @wso2is/admin.core.v1@2.37.20
  - @wso2is/admin.organizations.v1@2.26.112
  - @wso2is/admin.claims.v1@2.27.22
  - @wso2is/admin.server-configurations.v1@2.32.37
  - @wso2is/admin.users.v1@2.30.22
  - @wso2is/admin.userstores.v1@2.26.71
  - @wso2is/admin.validation.v1@2.27.50

## 2.27.21

### Patch Changes

- Updated dependencies [[`9b6fe9141f5260d6e3760298badd6e0f6c7ec499`](https://github.com/wso2/identity-apps/commit/9b6fe9141f5260d6e3760298badd6e0f6c7ec499)]:
  - @wso2is/react-components@2.8.27
  - @wso2is/admin.core.v1@2.37.19
  - @wso2is/theme@2.6.3
  - @wso2is/form@2.6.20
  - @wso2is/i18n@2.16.11
  - @wso2is/admin.extensions.v1@2.36.36
  - @wso2is/admin.organizations.v1@2.26.111
  - @wso2is/admin.server-configurations.v1@2.32.36
  - @wso2is/admin.users.v1@2.30.21
  - @wso2is/admin.claims.v1@2.27.21
  - @wso2is/admin.userstores.v1@2.26.70
  - @wso2is/admin.validation.v1@2.27.49
  - @wso2is/dynamic-forms@2.4.27

## 2.27.20

### Patch Changes

- Updated dependencies [[`f5eb7968aa0f8482f61b3d3fd8809dc82fb6457f`](https://github.com/wso2/identity-apps/commit/f5eb7968aa0f8482f61b3d3fd8809dc82fb6457f)]:
  - @wso2is/admin.server-configurations.v1@2.32.35
  - @wso2is/i18n@2.16.10
  - @wso2is/admin.core.v1@2.37.18
  - @wso2is/admin.claims.v1@2.27.20
  - @wso2is/admin.extensions.v1@2.36.35
  - @wso2is/admin.users.v1@2.30.20
  - @wso2is/admin.validation.v1@2.27.48
  - @wso2is/admin.organizations.v1@2.26.110
  - @wso2is/admin.userstores.v1@2.26.69

## 2.27.19

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.37.17
  - @wso2is/admin.extensions.v1@2.36.34
  - @wso2is/admin.server-configurations.v1@2.32.34
  - @wso2is/admin.users.v1@2.30.19
  - @wso2is/admin.organizations.v1@2.26.109
  - @wso2is/admin.claims.v1@2.27.19
  - @wso2is/admin.userstores.v1@2.26.68
  - @wso2is/admin.validation.v1@2.27.47

## 2.27.18

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.37.16
  - @wso2is/admin.extensions.v1@2.36.33
  - @wso2is/admin.organizations.v1@2.26.108
  - @wso2is/admin.claims.v1@2.27.18
  - @wso2is/admin.server-configurations.v1@2.32.33
  - @wso2is/admin.users.v1@2.30.18
  - @wso2is/admin.userstores.v1@2.26.67
  - @wso2is/admin.validation.v1@2.27.46

## 2.27.17

### Patch Changes

- Updated dependencies [[`651f2836dd609e7d87d67549b4d5faef2d7aee14`](https://github.com/wso2/identity-apps/commit/651f2836dd609e7d87d67549b4d5faef2d7aee14)]:
  - @wso2is/i18n@2.16.9
  - @wso2is/admin.core.v1@2.37.15
  - @wso2is/admin.claims.v1@2.27.17
  - @wso2is/admin.extensions.v1@2.36.32
  - @wso2is/admin.organizations.v1@2.26.107
  - @wso2is/admin.server-configurations.v1@2.32.32
  - @wso2is/admin.users.v1@2.30.17
  - @wso2is/admin.userstores.v1@2.26.66
  - @wso2is/admin.validation.v1@2.27.45

## 2.27.16

### Patch Changes

- [#7396](https://github.com/wso2/identity-apps/pull/7396) [`a9cee2b815ae3823e7511ecc6234b45d879ebe8c`](https://github.com/wso2/identity-apps/commit/a9cee2b815ae3823e7511ecc6234b45d879ebe8c) Thanks [@amanda-ariyaratne](https://github.com/amanda-ariyaratne)! - Hide attribute mapping button for system schema

- Updated dependencies [[`6a86d803a5997538ab424336e29f7401c7fb3582`](https://github.com/wso2/identity-apps/commit/6a86d803a5997538ab424336e29f7401c7fb3582), [`a9cee2b815ae3823e7511ecc6234b45d879ebe8c`](https://github.com/wso2/identity-apps/commit/a9cee2b815ae3823e7511ecc6234b45d879ebe8c)]:
  - @wso2is/admin.server-configurations.v1@2.32.31
  - @wso2is/admin.extensions.v1@2.36.31
  - @wso2is/i18n@2.16.8
  - @wso2is/admin.claims.v1@2.27.16
  - @wso2is/admin.core.v1@2.37.14
  - @wso2is/admin.users.v1@2.30.16
  - @wso2is/admin.validation.v1@2.27.44
  - @wso2is/admin.organizations.v1@2.26.106
  - @wso2is/admin.userstores.v1@2.26.65

## 2.27.15

### Patch Changes

- Updated dependencies [[`92a6766086071fd5e0986f91803804783b9159bf`](https://github.com/wso2/identity-apps/commit/92a6766086071fd5e0986f91803804783b9159bf)]:
  - @wso2is/admin.server-configurations.v1@2.32.30
  - @wso2is/core@2.5.9
  - @wso2is/admin.core.v1@2.37.13
  - @wso2is/admin.claims.v1@2.27.15
  - @wso2is/admin.extensions.v1@2.36.30
  - @wso2is/admin.users.v1@2.30.15
  - @wso2is/admin.validation.v1@2.27.43
  - @wso2is/admin.organizations.v1@2.26.105
  - @wso2is/admin.userstores.v1@2.26.64
  - @wso2is/access-control@3.3.13
  - @wso2is/dynamic-forms@2.4.26
  - @wso2is/form@2.6.19
  - @wso2is/forms@2.3.14
  - @wso2is/i18n@2.16.7
  - @wso2is/react-components@2.8.26

## 2.27.14

### Patch Changes

- Updated dependencies [[`689dcc45ad43831b2805c3b91f04bdd254e1a7ef`](https://github.com/wso2/identity-apps/commit/689dcc45ad43831b2805c3b91f04bdd254e1a7ef)]:
  - @wso2is/theme@2.6.2
  - @wso2is/i18n@2.16.6
  - @wso2is/admin.claims.v1@2.27.14
  - @wso2is/admin.extensions.v1@2.36.29
  - @wso2is/admin.organizations.v1@2.26.104
  - @wso2is/admin.server-configurations.v1@2.32.29
  - @wso2is/admin.users.v1@2.30.14
  - @wso2is/admin.userstores.v1@2.26.63
  - @wso2is/admin.validation.v1@2.27.42
  - @wso2is/react-components@2.8.25
  - @wso2is/admin.core.v1@2.37.12
  - @wso2is/dynamic-forms@2.4.25
  - @wso2is/form@2.6.18

## 2.27.13

### Patch Changes

- Updated dependencies [[`897424e026699eb987ff8a0fb473e6bba5f8c117`](https://github.com/wso2/identity-apps/commit/897424e026699eb987ff8a0fb473e6bba5f8c117), [`9e3977c9c5e90cbe454147b42b121aecc28d9ab9`](https://github.com/wso2/identity-apps/commit/9e3977c9c5e90cbe454147b42b121aecc28d9ab9)]:
  - @wso2is/i18n@2.16.5
  - @wso2is/admin.core.v1@2.37.11
  - @wso2is/admin.extensions.v1@2.36.28
  - @wso2is/admin.organizations.v1@2.26.103
  - @wso2is/admin.claims.v1@2.27.13
  - @wso2is/admin.server-configurations.v1@2.32.28
  - @wso2is/admin.users.v1@2.30.13
  - @wso2is/admin.userstores.v1@2.26.62
  - @wso2is/admin.validation.v1@2.27.41

## 2.27.12

### Patch Changes

- Updated dependencies [[`fa707cce1d0e1a54a282a57bd137e047e6dd207e`](https://github.com/wso2/identity-apps/commit/fa707cce1d0e1a54a282a57bd137e047e6dd207e)]:
  - @wso2is/admin.users.v1@2.30.12
  - @wso2is/admin.core.v1@2.37.10
  - @wso2is/admin.extensions.v1@2.36.27
  - @wso2is/admin.organizations.v1@2.26.102
  - @wso2is/admin.validation.v1@2.27.40
  - @wso2is/admin.claims.v1@2.27.12
  - @wso2is/admin.server-configurations.v1@2.32.27
  - @wso2is/admin.userstores.v1@2.26.61

## 2.27.11

### Patch Changes

- Updated dependencies [[`0939ecb46c7e1d115924c6da953d2f575ebbf83a`](https://github.com/wso2/identity-apps/commit/0939ecb46c7e1d115924c6da953d2f575ebbf83a)]:
  - @wso2is/i18n@2.16.4
  - @wso2is/admin.core.v1@2.37.9
  - @wso2is/admin.claims.v1@2.27.11
  - @wso2is/admin.extensions.v1@2.36.26
  - @wso2is/admin.organizations.v1@2.26.101
  - @wso2is/admin.server-configurations.v1@2.32.26
  - @wso2is/admin.users.v1@2.30.11
  - @wso2is/admin.userstores.v1@2.26.60
  - @wso2is/admin.validation.v1@2.27.39

## 2.27.10

### Patch Changes

- Updated dependencies [[`20852203b5868edd1045c8ea236955076b85cdfc`](https://github.com/wso2/identity-apps/commit/20852203b5868edd1045c8ea236955076b85cdfc)]:
  - @wso2is/admin.core.v1@2.37.8
  - @wso2is/i18n@2.16.3
  - @wso2is/admin.extensions.v1@2.36.25
  - @wso2is/admin.organizations.v1@2.26.100
  - @wso2is/admin.claims.v1@2.27.10
  - @wso2is/admin.server-configurations.v1@2.32.25
  - @wso2is/admin.users.v1@2.30.10
  - @wso2is/admin.userstores.v1@2.26.59
  - @wso2is/admin.validation.v1@2.27.38

## 2.27.9

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.37.7
  - @wso2is/admin.claims.v1@2.27.9
  - @wso2is/admin.extensions.v1@2.36.24
  - @wso2is/admin.organizations.v1@2.26.99
  - @wso2is/admin.server-configurations.v1@2.32.24
  - @wso2is/admin.users.v1@2.30.9
  - @wso2is/admin.userstores.v1@2.26.58
  - @wso2is/admin.validation.v1@2.27.37

## 2.27.8

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.37.6
  - @wso2is/admin.extensions.v1@2.36.23
  - @wso2is/admin.organizations.v1@2.26.98
  - @wso2is/admin.claims.v1@2.27.8
  - @wso2is/admin.server-configurations.v1@2.32.23
  - @wso2is/admin.users.v1@2.30.8
  - @wso2is/admin.userstores.v1@2.26.57
  - @wso2is/admin.validation.v1@2.27.36

## 2.27.7

### Patch Changes

- Updated dependencies [[`dfe37eaa32b41e8102d8cbd923602cf71077b92f`](https://github.com/wso2/identity-apps/commit/dfe37eaa32b41e8102d8cbd923602cf71077b92f)]:
  - @wso2is/admin.users.v1@2.30.7
  - @wso2is/admin.claims.v1@2.27.7
  - @wso2is/admin.core.v1@2.37.5
  - @wso2is/admin.extensions.v1@2.36.22
  - @wso2is/admin.organizations.v1@2.26.97
  - @wso2is/admin.server-configurations.v1@2.32.22
  - @wso2is/admin.validation.v1@2.27.35
  - @wso2is/admin.userstores.v1@2.26.56

## 2.27.6

### Patch Changes

- Updated dependencies [[`365c0cf9158518f16d330a8b55173cf2cc673b46`](https://github.com/wso2/identity-apps/commit/365c0cf9158518f16d330a8b55173cf2cc673b46)]:
  - @wso2is/admin.users.v1@2.30.6
  - @wso2is/admin.core.v1@2.37.4
  - @wso2is/admin.extensions.v1@2.36.21
  - @wso2is/admin.organizations.v1@2.26.96
  - @wso2is/admin.claims.v1@2.27.6
  - @wso2is/admin.server-configurations.v1@2.32.21
  - @wso2is/admin.validation.v1@2.27.34
  - @wso2is/admin.userstores.v1@2.26.55

## 2.27.5

### Patch Changes

- [#7362](https://github.com/wso2/identity-apps/pull/7362) [`31b4e92ae73fea1372a03f9aa0511f062030e44f`](https://github.com/wso2/identity-apps/commit/31b4e92ae73fea1372a03f9aa0511f062030e44f) Thanks [@amanda-ariyaratne](https://github.com/amanda-ariyaratne)! - Add system schema

- Updated dependencies [[`31b4e92ae73fea1372a03f9aa0511f062030e44f`](https://github.com/wso2/identity-apps/commit/31b4e92ae73fea1372a03f9aa0511f062030e44f)]:
  - @wso2is/admin.extensions.v1@2.36.20
  - @wso2is/admin.claims.v1@2.27.5
  - @wso2is/admin.users.v1@2.30.5
  - @wso2is/admin.core.v1@2.37.3
  - @wso2is/core@2.5.8
  - @wso2is/admin.organizations.v1@2.26.95
  - @wso2is/admin.server-configurations.v1@2.32.20
  - @wso2is/admin.userstores.v1@2.26.54
  - @wso2is/admin.validation.v1@2.27.33
  - @wso2is/access-control@3.3.12
  - @wso2is/dynamic-forms@2.4.24
  - @wso2is/form@2.6.17
  - @wso2is/forms@2.3.13
  - @wso2is/i18n@2.16.2
  - @wso2is/react-components@2.8.24

## 2.27.4

### Patch Changes

- Updated dependencies [[`5d39c0975774564423edebcb268291eb24932e23`](https://github.com/wso2/identity-apps/commit/5d39c0975774564423edebcb268291eb24932e23), [`3811ae3d223db8bf4fa5315f61d19a11aecc32a9`](https://github.com/wso2/identity-apps/commit/3811ae3d223db8bf4fa5315f61d19a11aecc32a9), [`7de99c9b05b5f11e8350796ba370d54e8b2dc181`](https://github.com/wso2/identity-apps/commit/7de99c9b05b5f11e8350796ba370d54e8b2dc181)]:
  - @wso2is/i18n@2.16.1
  - @wso2is/theme@2.6.1
  - @wso2is/admin.core.v1@2.37.2
  - @wso2is/admin.claims.v1@2.27.4
  - @wso2is/admin.extensions.v1@2.36.19
  - @wso2is/admin.organizations.v1@2.26.94
  - @wso2is/admin.server-configurations.v1@2.32.19
  - @wso2is/admin.users.v1@2.30.4
  - @wso2is/admin.userstores.v1@2.26.53
  - @wso2is/admin.validation.v1@2.27.32
  - @wso2is/react-components@2.8.23
  - @wso2is/dynamic-forms@2.4.23
  - @wso2is/form@2.6.16

## 2.27.3

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.37.1
  - @wso2is/admin.extensions.v1@2.36.18
  - @wso2is/admin.organizations.v1@2.26.93
  - @wso2is/admin.claims.v1@2.27.3
  - @wso2is/admin.server-configurations.v1@2.32.18
  - @wso2is/admin.users.v1@2.30.3
  - @wso2is/admin.userstores.v1@2.26.52
  - @wso2is/admin.validation.v1@2.27.31

## 2.27.2

### Patch Changes

- [#7311](https://github.com/wso2/identity-apps/pull/7311) [`abf5c953b8f48db5cdb855e75f5c1b847d1e42f0`](https://github.com/wso2/identity-apps/commit/abf5c953b8f48db5cdb855e75f5c1b847d1e42f0) Thanks [@Yasasr1](https://github.com/Yasasr1)! - Provide capability to update shared user profile & give support to update shared user profile resolving method for local claims.

- Updated dependencies [[`363aeec4c658628cf89027a9f81f52f545421842`](https://github.com/wso2/identity-apps/commit/363aeec4c658628cf89027a9f81f52f545421842), [`50b9ac91f7ff1da3f2e9d3d4ec99a84ff16f3523`](https://github.com/wso2/identity-apps/commit/50b9ac91f7ff1da3f2e9d3d4ec99a84ff16f3523), [`abf5c953b8f48db5cdb855e75f5c1b847d1e42f0`](https://github.com/wso2/identity-apps/commit/abf5c953b8f48db5cdb855e75f5c1b847d1e42f0)]:
  - @wso2is/admin.core.v1@2.37.0
  - @wso2is/i18n@2.16.0
  - @wso2is/admin.users.v1@2.30.2
  - @wso2is/core@2.5.7
  - @wso2is/admin.claims.v1@2.27.2
  - @wso2is/admin.extensions.v1@2.36.17
  - @wso2is/admin.organizations.v1@2.26.92
  - @wso2is/admin.server-configurations.v1@2.32.17
  - @wso2is/admin.userstores.v1@2.26.51
  - @wso2is/admin.validation.v1@2.27.30
  - @wso2is/access-control@3.3.11
  - @wso2is/dynamic-forms@2.4.22
  - @wso2is/form@2.6.15
  - @wso2is/forms@2.3.12
  - @wso2is/react-components@2.8.22

## 2.27.1

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.36.1
  - @wso2is/admin.claims.v1@2.27.1
  - @wso2is/admin.extensions.v1@2.36.16
  - @wso2is/admin.organizations.v1@2.26.91
  - @wso2is/admin.server-configurations.v1@2.32.16
  - @wso2is/admin.users.v1@2.30.1
  - @wso2is/admin.userstores.v1@2.26.50
  - @wso2is/admin.validation.v1@2.27.29

## 2.27.0

### Minor Changes

- [#7269](https://github.com/wso2/identity-apps/pull/7269) [`066e6a556b348a29874119fdd30e7779e644db84`](https://github.com/wso2/identity-apps/commit/066e6a556b348a29874119fdd30e7779e644db84) Thanks [@Yasasr1](https://github.com/Yasasr1)! - Enable UI to manage secondary userstores in sub-organizations.

### Patch Changes

- Updated dependencies [[`066e6a556b348a29874119fdd30e7779e644db84`](https://github.com/wso2/identity-apps/commit/066e6a556b348a29874119fdd30e7779e644db84)]:
  - @wso2is/admin.claims.v1@2.27.0
  - @wso2is/admin.users.v1@2.30.0
  - @wso2is/admin.core.v1@2.36.0
  - @wso2is/admin.extensions.v1@2.36.15
  - @wso2is/admin.organizations.v1@2.26.90
  - @wso2is/admin.validation.v1@2.27.28
  - @wso2is/admin.server-configurations.v1@2.32.15
  - @wso2is/admin.userstores.v1@2.26.49

## 2.26.48

### Patch Changes

- Updated dependencies [[`cfe475febd8e3972a545cf12bb86e7fd08d344ea`](https://github.com/wso2/identity-apps/commit/cfe475febd8e3972a545cf12bb86e7fd08d344ea), [`f2c7a35ce347d4ac7e3e15f3f50404c9d701d212`](https://github.com/wso2/identity-apps/commit/f2c7a35ce347d4ac7e3e15f3f50404c9d701d212), [`f6939061baec44323111cd5a09164d1e7a441324`](https://github.com/wso2/identity-apps/commit/f6939061baec44323111cd5a09164d1e7a441324)]:
  - @wso2is/admin.core.v1@2.35.27
  - @wso2is/i18n@2.15.2
  - @wso2is/admin.claims.v1@2.26.48
  - @wso2is/admin.extensions.v1@2.36.14
  - @wso2is/admin.server-configurations.v1@2.32.14
  - @wso2is/admin.users.v1@2.29.48
  - @wso2is/admin.userstores.v1@2.26.48
  - @wso2is/admin.validation.v1@2.27.27

## 2.26.47

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.35.26
  - @wso2is/admin.extensions.v1@2.36.13
  - @wso2is/admin.server-configurations.v1@2.32.13
  - @wso2is/admin.users.v1@2.29.47
  - @wso2is/admin.validation.v1@2.27.26
  - @wso2is/admin.claims.v1@2.26.47
  - @wso2is/admin.userstores.v1@2.26.47

## 2.26.46

### Patch Changes

- Updated dependencies [[`ed6e0a5dfe66c7ef786cff892008fd74fac10e2b`](https://github.com/wso2/identity-apps/commit/ed6e0a5dfe66c7ef786cff892008fd74fac10e2b)]:
  - @wso2is/admin.validation.v1@2.27.25
  - @wso2is/admin.users.v1@2.29.46
  - @wso2is/admin.core.v1@2.35.25
  - @wso2is/admin.extensions.v1@2.36.12
  - @wso2is/admin.claims.v1@2.26.46
  - @wso2is/admin.server-configurations.v1@2.32.12
  - @wso2is/admin.userstores.v1@2.26.46

## 2.26.45

### Patch Changes

- [#7312](https://github.com/wso2/identity-apps/pull/7312) [`4497e3e2a3ec1ea0ca94aad71d3bd8580e3f1b98`](https://github.com/wso2/identity-apps/commit/4497e3e2a3ec1ea0ca94aad71d3bd8580e3f1b98) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Add support to distinct attribute profiles in the console

- Updated dependencies [[`4497e3e2a3ec1ea0ca94aad71d3bd8580e3f1b98`](https://github.com/wso2/identity-apps/commit/4497e3e2a3ec1ea0ca94aad71d3bd8580e3f1b98)]:
  - @wso2is/admin.claims.v1@2.26.45
  - @wso2is/core@2.5.6
  - @wso2is/i18n@2.15.1
  - @wso2is/admin.core.v1@2.35.24
  - @wso2is/admin.extensions.v1@2.36.11
  - @wso2is/admin.users.v1@2.29.45
  - @wso2is/admin.server-configurations.v1@2.32.11
  - @wso2is/admin.userstores.v1@2.26.45
  - @wso2is/admin.validation.v1@2.27.24
  - @wso2is/access-control@3.3.10
  - @wso2is/dynamic-forms@2.4.21
  - @wso2is/form@2.6.14
  - @wso2is/forms@2.3.11
  - @wso2is/react-components@2.8.21

## 2.26.44

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.35.23
  - @wso2is/admin.extensions.v1@2.36.10
  - @wso2is/admin.claims.v1@2.26.44
  - @wso2is/admin.server-configurations.v1@2.32.10
  - @wso2is/admin.users.v1@2.29.44
  - @wso2is/admin.userstores.v1@2.26.44
  - @wso2is/admin.validation.v1@2.27.23

## 2.26.43

### Patch Changes

- [#7318](https://github.com/wso2/identity-apps/pull/7318) [`23bd7d4f6d6d70d789ad7115ffd1fbec742455a6`](https://github.com/wso2/identity-apps/commit/23bd7d4f6d6d70d789ad7115ffd1fbec742455a6) Thanks [@JeethJJ](https://github.com/JeethJJ)! - Bump oxygen version and enable active policy view.

* [#7313](https://github.com/wso2/identity-apps/pull/7313) [`ad63bbe54541ed6b28e1f254f3e7f5e7b6767d7b`](https://github.com/wso2/identity-apps/commit/ad63bbe54541ed6b28e1f254f3e7f5e7b6767d7b) Thanks [@JeethJJ](https://github.com/JeethJJ)! - Bump oxygen version

* Updated dependencies [[`9ecf97c14319c2af32a0ef375c02c4b70cf159d5`](https://github.com/wso2/identity-apps/commit/9ecf97c14319c2af32a0ef375c02c4b70cf159d5), [`23bd7d4f6d6d70d789ad7115ffd1fbec742455a6`](https://github.com/wso2/identity-apps/commit/23bd7d4f6d6d70d789ad7115ffd1fbec742455a6), [`ad63bbe54541ed6b28e1f254f3e7f5e7b6767d7b`](https://github.com/wso2/identity-apps/commit/ad63bbe54541ed6b28e1f254f3e7f5e7b6767d7b), [`5a5577aacf0a12d03246c9b829c8168296b37dcf`](https://github.com/wso2/identity-apps/commit/5a5577aacf0a12d03246c9b829c8168296b37dcf)]:
  - @wso2is/i18n@2.15.0
  - @wso2is/admin.server-configurations.v1@2.32.9
  - @wso2is/admin.extensions.v1@2.36.9
  - @wso2is/admin.userstores.v1@2.26.43
  - @wso2is/admin.validation.v1@2.27.22
  - @wso2is/admin.claims.v1@2.26.43
  - @wso2is/react-components@2.8.20
  - @wso2is/admin.users.v1@2.29.43
  - @wso2is/admin.core.v1@2.35.22
  - @wso2is/dynamic-forms@2.4.20
  - @wso2is/form@2.6.13

## 2.26.42

### Patch Changes

- [#7306](https://github.com/wso2/identity-apps/pull/7306) [`f9db643943377216b8525a183f3ad4855a3bd4af`](https://github.com/wso2/identity-apps/commit/f9db643943377216b8525a183f3ad4855a3bd4af) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Update oxygen-ui to 2.2.0

- Updated dependencies [[`f9db643943377216b8525a183f3ad4855a3bd4af`](https://github.com/wso2/identity-apps/commit/f9db643943377216b8525a183f3ad4855a3bd4af), [`afd3f3bb5aae4dab8dc85ea58fb529af057e9095`](https://github.com/wso2/identity-apps/commit/afd3f3bb5aae4dab8dc85ea58fb529af057e9095)]:
  - @wso2is/admin.server-configurations.v1@2.32.8
  - @wso2is/admin.extensions.v1@2.36.8
  - @wso2is/admin.userstores.v1@2.26.42
  - @wso2is/admin.validation.v1@2.27.21
  - @wso2is/admin.claims.v1@2.26.42
  - @wso2is/react-components@2.8.19
  - @wso2is/admin.users.v1@2.29.42
  - @wso2is/admin.core.v1@2.35.21
  - @wso2is/dynamic-forms@2.4.19
  - @wso2is/form@2.6.12

## 2.26.41

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.35.20
  - @wso2is/admin.extensions.v1@2.36.7
  - @wso2is/admin.users.v1@2.29.41
  - @wso2is/admin.validation.v1@2.27.20
  - @wso2is/admin.claims.v1@2.26.41
  - @wso2is/admin.server-configurations.v1@2.32.7
  - @wso2is/admin.userstores.v1@2.26.41

## 2.26.40

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.35.19
  - @wso2is/admin.extensions.v1@2.36.6
  - @wso2is/admin.server-configurations.v1@2.32.6
  - @wso2is/admin.users.v1@2.29.40
  - @wso2is/admin.validation.v1@2.27.19
  - @wso2is/admin.claims.v1@2.26.40
  - @wso2is/admin.userstores.v1@2.26.40

## 2.26.39

### Patch Changes

- Updated dependencies [[`cd827d04f98a519804f1f9996a1dc3a831278df1`](https://github.com/wso2/identity-apps/commit/cd827d04f98a519804f1f9996a1dc3a831278df1)]:
  - @wso2is/theme@2.6.0
  - @wso2is/admin.claims.v1@2.26.39
  - @wso2is/admin.extensions.v1@2.36.5
  - @wso2is/admin.server-configurations.v1@2.32.5
  - @wso2is/admin.users.v1@2.29.39
  - @wso2is/admin.userstores.v1@2.26.39
  - @wso2is/admin.validation.v1@2.27.18
  - @wso2is/react-components@2.8.18
  - @wso2is/admin.core.v1@2.35.18
  - @wso2is/dynamic-forms@2.4.18
  - @wso2is/form@2.6.11

## 2.26.38

### Patch Changes

- Updated dependencies [[`c1394df22ae507e372f5b7e091be2dceb581d5e0`](https://github.com/wso2/identity-apps/commit/c1394df22ae507e372f5b7e091be2dceb581d5e0)]:
  - @wso2is/admin.users.v1@2.29.38
  - @wso2is/admin.claims.v1@2.26.38
  - @wso2is/admin.core.v1@2.35.17
  - @wso2is/admin.extensions.v1@2.36.4
  - @wso2is/admin.server-configurations.v1@2.32.4
  - @wso2is/admin.validation.v1@2.27.17
  - @wso2is/admin.userstores.v1@2.26.38

## 2.26.37

### Patch Changes

- Updated dependencies [[`e7d200f21f5a9d6113dba7959b07a0b96bc8d118`](https://github.com/wso2/identity-apps/commit/e7d200f21f5a9d6113dba7959b07a0b96bc8d118)]:
  - @wso2is/admin.validation.v1@2.27.16
  - @wso2is/admin.users.v1@2.29.37
  - @wso2is/admin.core.v1@2.35.16
  - @wso2is/forms@2.3.10
  - @wso2is/admin.extensions.v1@2.36.3
  - @wso2is/admin.claims.v1@2.26.37
  - @wso2is/admin.server-configurations.v1@2.32.3
  - @wso2is/admin.userstores.v1@2.26.37

## 2.26.36

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.35.15
  - @wso2is/admin.extensions.v1@2.36.2
  - @wso2is/admin.users.v1@2.29.36
  - @wso2is/admin.validation.v1@2.27.15
  - @wso2is/admin.claims.v1@2.26.36
  - @wso2is/admin.server-configurations.v1@2.32.2
  - @wso2is/admin.userstores.v1@2.26.36

## 2.26.35

### Patch Changes

- [#7235](https://github.com/wso2/identity-apps/pull/7235) [`c2568dbe95e01427899dbb6c71c6e04d8941e308`](https://github.com/wso2/identity-apps/commit/c2568dbe95e01427899dbb6c71c6e04d8941e308) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Move common i18n extensions in console app to i18n module

- Updated dependencies [[`c2568dbe95e01427899dbb6c71c6e04d8941e308`](https://github.com/wso2/identity-apps/commit/c2568dbe95e01427899dbb6c71c6e04d8941e308), [`f1173193bb885f71c7d25fae5bfd011dfb70d79a`](https://github.com/wso2/identity-apps/commit/f1173193bb885f71c7d25fae5bfd011dfb70d79a)]:
  - @wso2is/admin.server-configurations.v1@2.32.1
  - @wso2is/admin.extensions.v1@2.36.1
  - @wso2is/admin.claims.v1@2.26.35
  - @wso2is/admin.users.v1@2.29.35
  - @wso2is/admin.core.v1@2.35.14
  - @wso2is/i18n@2.14.6
  - @wso2is/theme@2.5.1
  - @wso2is/admin.validation.v1@2.27.14
  - @wso2is/admin.userstores.v1@2.26.35
  - @wso2is/react-components@2.8.17
  - @wso2is/dynamic-forms@2.4.17
  - @wso2is/form@2.6.10

## 2.26.34

### Patch Changes

- Updated dependencies [[`721be7bcde74a5db48fd4ee981e336e37d35ab00`](https://github.com/wso2/identity-apps/commit/721be7bcde74a5db48fd4ee981e336e37d35ab00), [`c01fab399c1832cfe7551229f608a8ff1020b7e8`](https://github.com/wso2/identity-apps/commit/c01fab399c1832cfe7551229f608a8ff1020b7e8)]:
  - @wso2is/admin.server-configurations.v1@2.32.0
  - @wso2is/admin.extensions.v1@2.36.0
  - @wso2is/core@2.5.5
  - @wso2is/i18n@2.14.5
  - @wso2is/admin.claims.v1@2.26.34
  - @wso2is/admin.core.v1@2.35.13
  - @wso2is/admin.users.v1@2.29.34
  - @wso2is/admin.validation.v1@2.27.13
  - @wso2is/admin.userstores.v1@2.26.34
  - @wso2is/access-control@3.3.9
  - @wso2is/dynamic-forms@2.4.16
  - @wso2is/form@2.6.9
  - @wso2is/forms@2.3.9
  - @wso2is/react-components@2.8.16

## 2.26.33

### Patch Changes

- Updated dependencies [[`664b1ec3c513595cdcc91216af4371dbe70ab996`](https://github.com/wso2/identity-apps/commit/664b1ec3c513595cdcc91216af4371dbe70ab996)]:
  - @wso2is/theme@2.5.0
  - @wso2is/admin.claims.v1@2.26.33
  - @wso2is/admin.extensions.v1@2.35.33
  - @wso2is/admin.server-configurations.v1@2.31.12
  - @wso2is/admin.users.v1@2.29.33
  - @wso2is/admin.userstores.v1@2.26.33
  - @wso2is/admin.validation.v1@2.27.12
  - @wso2is/react-components@2.8.15
  - @wso2is/admin.core.v1@2.35.12
  - @wso2is/dynamic-forms@2.4.15
  - @wso2is/form@2.6.8

## 2.26.32

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.extensions.v1@2.35.32
  - @wso2is/admin.claims.v1@2.26.32
  - @wso2is/admin.core.v1@2.35.11
  - @wso2is/admin.server-configurations.v1@2.31.11
  - @wso2is/admin.users.v1@2.29.32
  - @wso2is/admin.userstores.v1@2.26.32
  - @wso2is/admin.validation.v1@2.27.11

## 2.26.31

### Patch Changes

- [#7239](https://github.com/wso2/identity-apps/pull/7239) [`398c39ec452d460994a3a0a6425115678538e49b`](https://github.com/wso2/identity-apps/commit/398c39ec452d460994a3a0a6425115678538e49b) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Add the option to modify the primary user store domain name in console and myaccount apps

- Updated dependencies [[`398c39ec452d460994a3a0a6425115678538e49b`](https://github.com/wso2/identity-apps/commit/398c39ec452d460994a3a0a6425115678538e49b)]:
  - @wso2is/admin.extensions.v1@2.35.31
  - @wso2is/admin.claims.v1@2.26.31
  - @wso2is/react-components@2.8.14
  - @wso2is/admin.users.v1@2.29.31
  - @wso2is/admin.core.v1@2.35.10
  - @wso2is/core@2.5.4
  - @wso2is/admin.server-configurations.v1@2.31.10
  - @wso2is/admin.validation.v1@2.27.10
  - @wso2is/admin.userstores.v1@2.26.31
  - @wso2is/dynamic-forms@2.4.14
  - @wso2is/form@2.6.7
  - @wso2is/access-control@3.3.8
  - @wso2is/forms@2.3.8
  - @wso2is/i18n@2.14.4

## 2.26.30

### Patch Changes

- Updated dependencies [[`a7a437f20784d7b7423a195f5f9fe0682bc28235`](https://github.com/wso2/identity-apps/commit/a7a437f20784d7b7423a195f5f9fe0682bc28235)]:
  - @wso2is/admin.users.v1@2.29.30
  - @wso2is/admin.core.v1@2.35.9
  - @wso2is/admin.claims.v1@2.26.30
  - @wso2is/admin.extensions.v1@2.35.30
  - @wso2is/admin.server-configurations.v1@2.31.9
  - @wso2is/admin.validation.v1@2.27.9
  - @wso2is/admin.userstores.v1@2.26.30

## 2.26.29

### Patch Changes

- Updated dependencies [[`de4d605d925e25ed7be92b969fb691de2a8339a3`](https://github.com/wso2/identity-apps/commit/de4d605d925e25ed7be92b969fb691de2a8339a3)]:
  - @wso2is/admin.validation.v1@2.27.8
  - @wso2is/admin.claims.v1@2.26.29
  - @wso2is/admin.core.v1@2.35.8
  - @wso2is/admin.extensions.v1@2.35.29
  - @wso2is/admin.server-configurations.v1@2.31.8
  - @wso2is/admin.users.v1@2.29.29
  - @wso2is/admin.userstores.v1@2.26.29

## 2.26.28

### Patch Changes

- Updated dependencies [[`224842029dc99ae8b90344a146a5bbd1d4fb5c35`](https://github.com/wso2/identity-apps/commit/224842029dc99ae8b90344a146a5bbd1d4fb5c35)]:
  - @wso2is/admin.core.v1@2.35.7
  - @wso2is/admin.validation.v1@2.27.7
  - @wso2is/admin.claims.v1@2.26.28
  - @wso2is/admin.extensions.v1@2.35.28
  - @wso2is/admin.server-configurations.v1@2.31.7
  - @wso2is/admin.users.v1@2.29.28
  - @wso2is/admin.userstores.v1@2.26.28

## 2.26.27

### Patch Changes

- [#7258](https://github.com/wso2/identity-apps/pull/7258) [`403d351f2cb978fc4e2c02d49160af509a50a112`](https://github.com/wso2/identity-apps/commit/403d351f2cb978fc4e2c02d49160af509a50a112) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Revert pnpm version back to v8.7.4

- Updated dependencies [[`403d351f2cb978fc4e2c02d49160af509a50a112`](https://github.com/wso2/identity-apps/commit/403d351f2cb978fc4e2c02d49160af509a50a112)]:
  - @wso2is/admin.server-configurations.v1@2.31.6
  - @wso2is/admin.extensions.v1@2.35.27
  - @wso2is/admin.userstores.v1@2.26.27
  - @wso2is/admin.validation.v1@2.27.6
  - @wso2is/admin.claims.v1@2.26.27
  - @wso2is/admin.users.v1@2.29.27
  - @wso2is/admin.core.v1@2.35.6

## 2.26.26

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.35.5
  - @wso2is/admin.extensions.v1@2.35.26
  - @wso2is/admin.claims.v1@2.26.26
  - @wso2is/admin.server-configurations.v1@2.31.5
  - @wso2is/admin.users.v1@2.29.26
  - @wso2is/admin.userstores.v1@2.26.26
  - @wso2is/admin.validation.v1@2.27.5

## 2.26.25

### Patch Changes

- [#7238](https://github.com/wso2/identity-apps/pull/7238) [`56322497c76af2999e4945502296bf2257f14c10`](https://github.com/wso2/identity-apps/commit/56322497c76af2999e4945502296bf2257f14c10) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Move React version to pnpm catalog

- Updated dependencies [[`56322497c76af2999e4945502296bf2257f14c10`](https://github.com/wso2/identity-apps/commit/56322497c76af2999e4945502296bf2257f14c10)]:
  - @wso2is/admin.server-configurations.v1@2.31.4
  - @wso2is/admin.extensions.v1@2.35.25
  - @wso2is/admin.userstores.v1@2.26.25
  - @wso2is/admin.validation.v1@2.27.4
  - @wso2is/admin.claims.v1@2.26.25
  - @wso2is/admin.users.v1@2.29.25
  - @wso2is/admin.core.v1@2.35.4

## 2.26.24

### Patch Changes

- Updated dependencies [[`97aae1b9168c49e72cd544ded82d53c8fa16fff0`](https://github.com/wso2/identity-apps/commit/97aae1b9168c49e72cd544ded82d53c8fa16fff0), [`e4978afb7f6d93587773e06152bda252cfce478f`](https://github.com/wso2/identity-apps/commit/e4978afb7f6d93587773e06152bda252cfce478f)]:
  - @wso2is/admin.users.v1@2.29.24
  - @wso2is/core@2.5.3
  - @wso2is/admin.validation.v1@2.27.3
  - @wso2is/admin.claims.v1@2.26.24
  - @wso2is/admin.core.v1@2.35.3
  - @wso2is/admin.extensions.v1@2.35.24
  - @wso2is/admin.server-configurations.v1@2.31.3
  - @wso2is/admin.userstores.v1@2.26.24
  - @wso2is/access-control@3.3.7
  - @wso2is/dynamic-forms@2.4.13
  - @wso2is/form@2.6.6
  - @wso2is/forms@2.3.7
  - @wso2is/i18n@2.14.3
  - @wso2is/react-components@2.8.13

## 2.26.23

### Patch Changes

- Updated dependencies [[`d4b2298353d0184ac77d5be3b0a7676a8e94e004`](https://github.com/wso2/identity-apps/commit/d4b2298353d0184ac77d5be3b0a7676a8e94e004), [`f0da57190bcbe263e54df65ca04087fb832b70d6`](https://github.com/wso2/identity-apps/commit/f0da57190bcbe263e54df65ca04087fb832b70d6), [`f0da57190bcbe263e54df65ca04087fb832b70d6`](https://github.com/wso2/identity-apps/commit/f0da57190bcbe263e54df65ca04087fb832b70d6), [`f0da57190bcbe263e54df65ca04087fb832b70d6`](https://github.com/wso2/identity-apps/commit/f0da57190bcbe263e54df65ca04087fb832b70d6)]:
  - @wso2is/admin.core.v1@2.35.2
  - @wso2is/admin.extensions.v1@2.35.23
  - @wso2is/i18n@2.14.2
  - @wso2is/theme@2.4.6
  - @wso2is/admin.claims.v1@2.26.23
  - @wso2is/admin.server-configurations.v1@2.31.2
  - @wso2is/admin.users.v1@2.29.23
  - @wso2is/admin.userstores.v1@2.26.23
  - @wso2is/admin.validation.v1@2.27.2
  - @wso2is/react-components@2.8.12
  - @wso2is/dynamic-forms@2.4.12
  - @wso2is/form@2.6.5

## 2.26.22

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.35.1
  - @wso2is/admin.extensions.v1@2.35.22
  - @wso2is/admin.claims.v1@2.26.22
  - @wso2is/admin.server-configurations.v1@2.31.1
  - @wso2is/admin.users.v1@2.29.22
  - @wso2is/admin.userstores.v1@2.26.22
  - @wso2is/admin.validation.v1@2.27.1

## 2.26.21

### Patch Changes

- Updated dependencies [[`8110b4503bc622997af4942727afa5ef65245689`](https://github.com/wso2/identity-apps/commit/8110b4503bc622997af4942727afa5ef65245689), [`0057877859bdf3d91475cf3d1865382a88a1e9e7`](https://github.com/wso2/identity-apps/commit/0057877859bdf3d91475cf3d1865382a88a1e9e7)]:
  - @wso2is/admin.server-configurations.v1@2.31.0
  - @wso2is/admin.core.v1@2.35.0
  - @wso2is/i18n@2.14.1
  - @wso2is/admin.validation.v1@2.27.0
  - @wso2is/core@2.5.2
  - @wso2is/admin.claims.v1@2.26.21
  - @wso2is/admin.extensions.v1@2.35.21
  - @wso2is/admin.users.v1@2.29.21
  - @wso2is/admin.userstores.v1@2.26.21
  - @wso2is/access-control@3.3.6
  - @wso2is/dynamic-forms@2.4.11
  - @wso2is/form@2.6.4
  - @wso2is/forms@2.3.6
  - @wso2is/react-components@2.8.11

## 2.26.20

### Patch Changes

- Updated dependencies [[`2840ab6f606b818ad0a1b0427dd88bfce4be986f`](https://github.com/wso2/identity-apps/commit/2840ab6f606b818ad0a1b0427dd88bfce4be986f)]:
  - @wso2is/i18n@2.14.0
  - @wso2is/admin.core.v1@2.34.61
  - @wso2is/admin.extensions.v1@2.35.20
  - @wso2is/admin.claims.v1@2.26.20
  - @wso2is/admin.server-configurations.v1@2.30.15
  - @wso2is/admin.users.v1@2.29.20
  - @wso2is/admin.userstores.v1@2.26.20
  - @wso2is/admin.validation.v1@2.26.61

## 2.26.19

### Patch Changes

- [#7222](https://github.com/wso2/identity-apps/pull/7222) [`1eb537e110aa1eec0e791667ae25fe44a4d42424`](https://github.com/wso2/identity-apps/commit/1eb537e110aa1eec0e791667ae25fe44a4d42424) Thanks [@bhagyasakalanka](https://github.com/bhagyasakalanka)! - Hide disabled userstores from mapped attribute menu

- Updated dependencies [[`be2156b4bfb88d225caef6f8b99242e30c1ed0c9`](https://github.com/wso2/identity-apps/commit/be2156b4bfb88d225caef6f8b99242e30c1ed0c9), [`1eb537e110aa1eec0e791667ae25fe44a4d42424`](https://github.com/wso2/identity-apps/commit/1eb537e110aa1eec0e791667ae25fe44a4d42424)]:
  - @wso2is/admin.users.v1@2.29.19
  - @wso2is/admin.claims.v1@2.26.19
  - @wso2is/admin.core.v1@2.34.60
  - @wso2is/admin.extensions.v1@2.35.19
  - @wso2is/admin.server-configurations.v1@2.30.14
  - @wso2is/admin.validation.v1@2.26.60
  - @wso2is/admin.userstores.v1@2.26.19

## 2.26.18

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.34.59
  - @wso2is/admin.claims.v1@2.26.18
  - @wso2is/admin.extensions.v1@2.35.18
  - @wso2is/admin.server-configurations.v1@2.30.13
  - @wso2is/admin.users.v1@2.29.18
  - @wso2is/admin.userstores.v1@2.26.18
  - @wso2is/admin.validation.v1@2.26.59

## 2.26.17

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.34.58
  - @wso2is/admin.extensions.v1@2.35.17
  - @wso2is/admin.claims.v1@2.26.17
  - @wso2is/admin.server-configurations.v1@2.30.12
  - @wso2is/admin.users.v1@2.29.17
  - @wso2is/admin.userstores.v1@2.26.17
  - @wso2is/admin.validation.v1@2.26.58

## 2.26.16

### Patch Changes

- Updated dependencies [[`48167e5ce0601e49097deea7c4d7808cf7bbd064`](https://github.com/wso2/identity-apps/commit/48167e5ce0601e49097deea7c4d7808cf7bbd064)]:
  - @wso2is/admin.extensions.v1@2.35.16
  - @wso2is/admin.core.v1@2.34.57
  - @wso2is/admin.server-configurations.v1@2.30.11
  - @wso2is/admin.users.v1@2.29.16
  - @wso2is/admin.validation.v1@2.26.57
  - @wso2is/admin.claims.v1@2.26.16
  - @wso2is/admin.userstores.v1@2.26.16

## 2.26.15

### Patch Changes

- Updated dependencies [[`5c34ab228052f828724ef129eeaeef6e6042c708`](https://github.com/wso2/identity-apps/commit/5c34ab228052f828724ef129eeaeef6e6042c708)]:
  - @wso2is/admin.validation.v1@2.26.56
  - @wso2is/admin.core.v1@2.34.56
  - @wso2is/admin.extensions.v1@2.35.15
  - @wso2is/admin.users.v1@2.29.15
  - @wso2is/admin.claims.v1@2.26.15
  - @wso2is/admin.server-configurations.v1@2.30.10
  - @wso2is/admin.userstores.v1@2.26.15

## 2.26.14

### Patch Changes

- [#7106](https://github.com/wso2/identity-apps/pull/7106) [`1d03b454bd2dcd03ea3c9af5fb78a7320e7b47aa`](https://github.com/wso2/identity-apps/commit/1d03b454bd2dcd03ea3c9af5fb78a7320e7b47aa) Thanks [@AfraHussaindeen](https://github.com/AfraHussaindeen)! - Add support for claim-wise uniqueness validation

- Updated dependencies [[`1d03b454bd2dcd03ea3c9af5fb78a7320e7b47aa`](https://github.com/wso2/identity-apps/commit/1d03b454bd2dcd03ea3c9af5fb78a7320e7b47aa)]:
  - @wso2is/admin.claims.v1@2.26.14
  - @wso2is/admin.core.v1@2.34.55
  - @wso2is/forms@2.3.5
  - @wso2is/core@2.5.1
  - @wso2is/i18n@2.13.4
  - @wso2is/admin.extensions.v1@2.35.14
  - @wso2is/admin.users.v1@2.29.14
  - @wso2is/admin.server-configurations.v1@2.30.9
  - @wso2is/admin.userstores.v1@2.26.14
  - @wso2is/admin.validation.v1@2.26.55
  - @wso2is/access-control@3.3.5
  - @wso2is/dynamic-forms@2.4.10
  - @wso2is/form@2.6.3
  - @wso2is/react-components@2.8.10

## 2.26.13

### Patch Changes

- Updated dependencies [[`e698589ee572899b0fa7c4c70407b740d7dbec2d`](https://github.com/wso2/identity-apps/commit/e698589ee572899b0fa7c4c70407b740d7dbec2d)]:
  - @wso2is/theme@2.4.5
  - @wso2is/admin.claims.v1@2.26.13
  - @wso2is/admin.extensions.v1@2.35.13
  - @wso2is/admin.server-configurations.v1@2.30.8
  - @wso2is/admin.users.v1@2.29.13
  - @wso2is/admin.userstores.v1@2.26.13
  - @wso2is/admin.validation.v1@2.26.54
  - @wso2is/react-components@2.8.9
  - @wso2is/admin.core.v1@2.34.54
  - @wso2is/dynamic-forms@2.4.9
  - @wso2is/form@2.6.2

## 2.26.12

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.34.53
  - @wso2is/admin.extensions.v1@2.35.12
  - @wso2is/admin.claims.v1@2.26.12
  - @wso2is/admin.server-configurations.v1@2.30.7
  - @wso2is/admin.users.v1@2.29.12
  - @wso2is/admin.userstores.v1@2.26.12
  - @wso2is/admin.validation.v1@2.26.53

## 2.26.11

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.34.52
  - @wso2is/admin.extensions.v1@2.35.11
  - @wso2is/admin.users.v1@2.29.11
  - @wso2is/admin.validation.v1@2.26.52
  - @wso2is/admin.claims.v1@2.26.11
  - @wso2is/admin.server-configurations.v1@2.30.6
  - @wso2is/admin.userstores.v1@2.26.11

## 2.26.10

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.34.51
  - @wso2is/admin.extensions.v1@2.35.10
  - @wso2is/admin.claims.v1@2.26.10
  - @wso2is/admin.server-configurations.v1@2.30.5
  - @wso2is/admin.users.v1@2.29.10
  - @wso2is/admin.userstores.v1@2.26.10
  - @wso2is/admin.validation.v1@2.26.51

## 2.26.9

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.34.50
  - @wso2is/admin.extensions.v1@2.35.9
  - @wso2is/admin.claims.v1@2.26.9
  - @wso2is/admin.server-configurations.v1@2.30.4
  - @wso2is/admin.users.v1@2.29.9
  - @wso2is/admin.userstores.v1@2.26.9
  - @wso2is/admin.validation.v1@2.26.50

## 2.26.8

### Patch Changes

- Updated dependencies [[`ffd11318ba4fa76ecb54bd0228466c2f0ad3cd7c`](https://github.com/wso2/identity-apps/commit/ffd11318ba4fa76ecb54bd0228466c2f0ad3cd7c)]:
  - @wso2is/i18n@2.13.3
  - @wso2is/admin.extensions.v1@2.35.8
  - @wso2is/admin.userstores.v1@2.26.8
  - @wso2is/admin.claims.v1@2.26.8
  - @wso2is/admin.core.v1@2.34.49
  - @wso2is/admin.server-configurations.v1@2.30.3
  - @wso2is/admin.users.v1@2.29.8
  - @wso2is/admin.validation.v1@2.26.49

## 2.26.7

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.34.48
  - @wso2is/admin.extensions.v1@2.35.7
  - @wso2is/admin.claims.v1@2.26.7
  - @wso2is/admin.server-configurations.v1@2.30.2
  - @wso2is/admin.users.v1@2.29.7
  - @wso2is/admin.userstores.v1@2.26.7
  - @wso2is/admin.validation.v1@2.26.48

## 2.26.6

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.34.47
  - @wso2is/admin.extensions.v1@2.35.6
  - @wso2is/admin.claims.v1@2.26.6
  - @wso2is/admin.server-configurations.v1@2.30.1
  - @wso2is/admin.users.v1@2.29.6
  - @wso2is/admin.userstores.v1@2.26.6
  - @wso2is/admin.validation.v1@2.26.47

## 2.26.5

### Patch Changes

- Updated dependencies [[`615188993e920b2df3321bad91e7659f9db5b79f`](https://github.com/wso2/identity-apps/commit/615188993e920b2df3321bad91e7659f9db5b79f), [`6ca0f80dbe76cf9b51e7bb3d3773dd14b254546a`](https://github.com/wso2/identity-apps/commit/6ca0f80dbe76cf9b51e7bb3d3773dd14b254546a), [`423eb1ccefc05e0a3d314f49707256af715c6501`](https://github.com/wso2/identity-apps/commit/423eb1ccefc05e0a3d314f49707256af715c6501)]:
  - @wso2is/i18n@2.13.2
  - @wso2is/admin.server-configurations.v1@2.30.0
  - @wso2is/form@2.6.1
  - @wso2is/admin.core.v1@2.34.46
  - @wso2is/admin.claims.v1@2.26.5
  - @wso2is/admin.extensions.v1@2.35.5
  - @wso2is/admin.users.v1@2.29.5
  - @wso2is/admin.userstores.v1@2.26.5
  - @wso2is/admin.validation.v1@2.26.46

## 2.26.4

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.34.45
  - @wso2is/admin.extensions.v1@2.35.4
  - @wso2is/admin.claims.v1@2.26.4
  - @wso2is/admin.server-configurations.v1@2.29.18
  - @wso2is/admin.users.v1@2.29.4
  - @wso2is/admin.userstores.v1@2.26.4
  - @wso2is/admin.validation.v1@2.26.45

## 2.26.3

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.extensions.v1@2.35.3
  - @wso2is/admin.userstores.v1@2.26.3
  - @wso2is/admin.core.v1@2.34.44
  - @wso2is/admin.claims.v1@2.26.3
  - @wso2is/admin.server-configurations.v1@2.29.17
  - @wso2is/admin.users.v1@2.29.3
  - @wso2is/admin.validation.v1@2.26.44

## 2.26.2

### Patch Changes

- Updated dependencies [[`eb2b27a9d56bec6e126f908339f151cab80e0ad5`](https://github.com/wso2/identity-apps/commit/eb2b27a9d56bec6e126f908339f151cab80e0ad5)]:
  - @wso2is/i18n@2.13.1
  - @wso2is/admin.core.v1@2.34.43
  - @wso2is/admin.claims.v1@2.26.2
  - @wso2is/admin.extensions.v1@2.35.2
  - @wso2is/admin.server-configurations.v1@2.29.16
  - @wso2is/admin.users.v1@2.29.2
  - @wso2is/admin.userstores.v1@2.26.2
  - @wso2is/admin.validation.v1@2.26.43

## 2.26.1

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.extensions.v1@2.35.1
  - @wso2is/admin.userstores.v1@2.26.1
  - @wso2is/admin.core.v1@2.34.42
  - @wso2is/admin.claims.v1@2.26.1
  - @wso2is/admin.server-configurations.v1@2.29.15
  - @wso2is/admin.users.v1@2.29.1
  - @wso2is/admin.validation.v1@2.26.42

## 2.26.0

### Minor Changes

- [#7099](https://github.com/wso2/identity-apps/pull/7099) [`9bc415558bc0d26e345b2167799852bccddfb897`](https://github.com/wso2/identity-apps/commit/9bc415558bc0d26e345b2167799852bccddfb897) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Introduce new remote user store implementation

### Patch Changes

- Updated dependencies [[`9bc415558bc0d26e345b2167799852bccddfb897`](https://github.com/wso2/identity-apps/commit/9bc415558bc0d26e345b2167799852bccddfb897), [`9bc415558bc0d26e345b2167799852bccddfb897`](https://github.com/wso2/identity-apps/commit/9bc415558bc0d26e345b2167799852bccddfb897), [`9bc415558bc0d26e345b2167799852bccddfb897`](https://github.com/wso2/identity-apps/commit/9bc415558bc0d26e345b2167799852bccddfb897)]:
  - @wso2is/admin.extensions.v1@2.35.0
  - @wso2is/admin.userstores.v1@2.26.0
  - @wso2is/admin.claims.v1@2.26.0
  - @wso2is/admin.users.v1@2.29.0
  - @wso2is/core@2.5.0
  - @wso2is/admin.core.v1@2.34.41
  - @wso2is/theme@2.4.4
  - @wso2is/form@2.6.0
  - @wso2is/i18n@2.13.0
  - @wso2is/admin.server-configurations.v1@2.29.14
  - @wso2is/admin.validation.v1@2.26.41
  - @wso2is/access-control@3.3.4
  - @wso2is/dynamic-forms@2.4.8
  - @wso2is/forms@2.3.4
  - @wso2is/react-components@2.8.8

## 2.25.40

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.34.40
  - @wso2is/admin.extensions.v1@2.34.40
  - @wso2is/admin.claims.v1@2.25.40
  - @wso2is/admin.server-configurations.v1@2.29.13
  - @wso2is/admin.users.v1@2.28.9
  - @wso2is/admin.userstores.v1@2.25.40
  - @wso2is/admin.validation.v1@2.26.40

## 2.25.39

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.34.39
  - @wso2is/admin.extensions.v1@2.34.39
  - @wso2is/admin.claims.v1@2.25.39
  - @wso2is/admin.server-configurations.v1@2.29.12
  - @wso2is/admin.users.v1@2.28.8
  - @wso2is/admin.userstores.v1@2.25.39
  - @wso2is/admin.validation.v1@2.26.39

## 2.25.38

### Patch Changes

- Updated dependencies [[`21a3569af8546401645c85f8f07f06a59ceac8a5`](https://github.com/wso2/identity-apps/commit/21a3569af8546401645c85f8f07f06a59ceac8a5), [`996eb0f85c0b24e6193e18a316f607a8c82f8406`](https://github.com/wso2/identity-apps/commit/996eb0f85c0b24e6193e18a316f607a8c82f8406)]:
  - @wso2is/i18n@2.12.4
  - @wso2is/admin.core.v1@2.34.38
  - @wso2is/admin.extensions.v1@2.34.38
  - @wso2is/admin.claims.v1@2.25.38
  - @wso2is/admin.server-configurations.v1@2.29.11
  - @wso2is/admin.users.v1@2.28.7
  - @wso2is/admin.userstores.v1@2.25.38
  - @wso2is/admin.validation.v1@2.26.38

## 2.25.37

### Patch Changes

- Updated dependencies [[`849c07f68757a6f4aaccac19fe0387317a14c143`](https://github.com/wso2/identity-apps/commit/849c07f68757a6f4aaccac19fe0387317a14c143)]:
  - @wso2is/admin.users.v1@2.28.6
  - @wso2is/admin.claims.v1@2.25.37
  - @wso2is/admin.core.v1@2.34.37
  - @wso2is/admin.extensions.v1@2.34.37
  - @wso2is/admin.server-configurations.v1@2.29.10
  - @wso2is/admin.validation.v1@2.26.37
  - @wso2is/admin.userstores.v1@2.25.37

## 2.25.36

### Patch Changes

- [#7150](https://github.com/wso2/identity-apps/pull/7150) [`b049fa7a9c9dbecb70a3390ebc5cd02f0dfa5234`](https://github.com/wso2/identity-apps/commit/b049fa7a9c9dbecb70a3390ebc5cd02f0dfa5234) Thanks [@PasinduYeshan](https://github.com/PasinduYeshan)! - Improve attribut mappings logic to remove deleted user store mappings

- Updated dependencies [[`b049fa7a9c9dbecb70a3390ebc5cd02f0dfa5234`](https://github.com/wso2/identity-apps/commit/b049fa7a9c9dbecb70a3390ebc5cd02f0dfa5234)]:
  - @wso2is/admin.claims.v1@2.25.36
  - @wso2is/admin.users.v1@2.28.5
  - @wso2is/admin.core.v1@2.34.36
  - @wso2is/admin.extensions.v1@2.34.36
  - @wso2is/admin.server-configurations.v1@2.29.9
  - @wso2is/admin.validation.v1@2.26.36
  - @wso2is/admin.userstores.v1@2.25.36

## 2.25.35

### Patch Changes

- Updated dependencies [[`1e0439099500238ef3e6eae0ecfe94ab91ae7c51`](https://github.com/wso2/identity-apps/commit/1e0439099500238ef3e6eae0ecfe94ab91ae7c51), [`02993f2768c985dd22ec77f39f52a7df3ec628ee`](https://github.com/wso2/identity-apps/commit/02993f2768c985dd22ec77f39f52a7df3ec628ee)]:
  - @wso2is/admin.extensions.v1@2.34.35
  - @wso2is/admin.core.v1@2.34.35
  - @wso2is/admin.userstores.v1@2.25.35
  - @wso2is/admin.claims.v1@2.25.35
  - @wso2is/admin.server-configurations.v1@2.29.8
  - @wso2is/admin.users.v1@2.28.4
  - @wso2is/admin.validation.v1@2.26.35

## 2.25.34

### Patch Changes

- Updated dependencies [[`0f19b9b0d7b307526d6be48950fe113d61b93d78`](https://github.com/wso2/identity-apps/commit/0f19b9b0d7b307526d6be48950fe113d61b93d78)]:
  - @wso2is/admin.users.v1@2.28.3
  - @wso2is/admin.claims.v1@2.25.34
  - @wso2is/admin.core.v1@2.34.34
  - @wso2is/admin.extensions.v1@2.34.34
  - @wso2is/admin.server-configurations.v1@2.29.7
  - @wso2is/admin.validation.v1@2.26.34
  - @wso2is/admin.userstores.v1@2.25.34

## 2.25.33

### Patch Changes

- [#7145](https://github.com/wso2/identity-apps/pull/7145) [`cb5cbc1494f3193a8111f80081d4b86cac9ee6fb`](https://github.com/wso2/identity-apps/commit/cb5cbc1494f3193a8111f80081d4b86cac9ee6fb) Thanks [@PasinduYeshan](https://github.com/PasinduYeshan)! - Show attribute mappings section for remote user stores

- Updated dependencies [[`cb5cbc1494f3193a8111f80081d4b86cac9ee6fb`](https://github.com/wso2/identity-apps/commit/cb5cbc1494f3193a8111f80081d4b86cac9ee6fb)]:
  - @wso2is/admin.claims.v1@2.25.33
  - @wso2is/admin.core.v1@2.34.33
  - @wso2is/admin.extensions.v1@2.34.33
  - @wso2is/admin.users.v1@2.28.2
  - @wso2is/admin.server-configurations.v1@2.29.6
  - @wso2is/admin.userstores.v1@2.25.33
  - @wso2is/admin.validation.v1@2.26.33

## 2.25.32

### Patch Changes

- [#7142](https://github.com/wso2/identity-apps/pull/7142) [`34f1c785d309fdce41218aa9fbcb8f36595d39ba`](https://github.com/wso2/identity-apps/commit/34f1c785d309fdce41218aa9fbcb8f36595d39ba) Thanks [@PasinduYeshan](https://github.com/PasinduYeshan)! - Temporarily hide attribute mappings

- Updated dependencies [[`34f1c785d309fdce41218aa9fbcb8f36595d39ba`](https://github.com/wso2/identity-apps/commit/34f1c785d309fdce41218aa9fbcb8f36595d39ba)]:
  - @wso2is/admin.claims.v1@2.25.32
  - @wso2is/admin.core.v1@2.34.32
  - @wso2is/admin.extensions.v1@2.34.32
  - @wso2is/admin.users.v1@2.28.1
  - @wso2is/admin.server-configurations.v1@2.29.5
  - @wso2is/admin.userstores.v1@2.25.32
  - @wso2is/admin.validation.v1@2.26.32

## 2.25.31

### Patch Changes

- [#7139](https://github.com/wso2/identity-apps/pull/7139) [`b7923d6f9ecdc70e314c14a328db8c551621eecb`](https://github.com/wso2/identity-apps/commit/b7923d6f9ecdc70e314c14a328db8c551621eecb) Thanks [@PasinduYeshan](https://github.com/PasinduYeshan)! - Fix user store count

* [#7134](https://github.com/wso2/identity-apps/pull/7134) [`8294398b57416fd6648c1af9fecee230c198ac28`](https://github.com/wso2/identity-apps/commit/8294398b57416fd6648c1af9fecee230c198ac28) Thanks [@amanda-ariyaratne](https://github.com/amanda-ariyaratne)! - Hide system property

* Updated dependencies [[`ce35db51c7bbf9fc894b71ecffd52d20413a4dd9`](https://github.com/wso2/identity-apps/commit/ce35db51c7bbf9fc894b71ecffd52d20413a4dd9), [`b7923d6f9ecdc70e314c14a328db8c551621eecb`](https://github.com/wso2/identity-apps/commit/b7923d6f9ecdc70e314c14a328db8c551621eecb), [`8294398b57416fd6648c1af9fecee230c198ac28`](https://github.com/wso2/identity-apps/commit/8294398b57416fd6648c1af9fecee230c198ac28), [`4def165b624e0f2533d8ad158158b4909c24913a`](https://github.com/wso2/identity-apps/commit/4def165b624e0f2533d8ad158158b4909c24913a)]:
  - @wso2is/admin.users.v1@2.28.0
  - @wso2is/admin.core.v1@2.34.31
  - @wso2is/admin.server-configurations.v1@2.29.4
  - @wso2is/i18n@2.12.3
  - @wso2is/core@2.4.3
  - @wso2is/admin.claims.v1@2.25.31
  - @wso2is/admin.extensions.v1@2.34.31
  - @wso2is/admin.validation.v1@2.26.31
  - @wso2is/admin.userstores.v1@2.25.31
  - @wso2is/access-control@3.3.3
  - @wso2is/dynamic-forms@2.4.7
  - @wso2is/form@2.5.7
  - @wso2is/forms@2.3.3
  - @wso2is/react-components@2.8.7

## 2.25.30

### Patch Changes

- [#7135](https://github.com/wso2/identity-apps/pull/7135) [`798fa126edf561e196e82cf007992b0d335327c8`](https://github.com/wso2/identity-apps/commit/798fa126edf561e196e82cf007992b0d335327c8) Thanks [@PasinduYeshan](https://github.com/PasinduYeshan)! - Hide attribute mappings when no remote users stores

- Updated dependencies [[`798fa126edf561e196e82cf007992b0d335327c8`](https://github.com/wso2/identity-apps/commit/798fa126edf561e196e82cf007992b0d335327c8)]:
  - @wso2is/admin.userstores.v1@2.25.30
  - @wso2is/admin.claims.v1@2.25.30
  - @wso2is/admin.core.v1@2.34.30
  - @wso2is/admin.extensions.v1@2.34.30
  - @wso2is/admin.users.v1@2.27.30
  - @wso2is/admin.server-configurations.v1@2.29.3
  - @wso2is/admin.validation.v1@2.26.30

## 2.25.29

### Patch Changes

- [#7069](https://github.com/wso2/identity-apps/pull/7069) [`10f5bf644f973552f3c3d155fda410b6e071f147`](https://github.com/wso2/identity-apps/commit/10f5bf644f973552f3c3d155fda410b6e071f147) Thanks [@amanda-ariyaratne](https://github.com/amanda-ariyaratne)! - remove delete option from default claims and dialects

- Updated dependencies [[`10f5bf644f973552f3c3d155fda410b6e071f147`](https://github.com/wso2/identity-apps/commit/10f5bf644f973552f3c3d155fda410b6e071f147)]:
  - @wso2is/admin.extensions.v1@2.34.29
  - @wso2is/admin.claims.v1@2.25.29
  - @wso2is/core@2.4.2
  - @wso2is/admin.core.v1@2.34.29
  - @wso2is/admin.server-configurations.v1@2.29.2
  - @wso2is/admin.users.v1@2.27.29
  - @wso2is/admin.userstores.v1@2.25.29
  - @wso2is/admin.validation.v1@2.26.29
  - @wso2is/access-control@3.3.2
  - @wso2is/dynamic-forms@2.4.6
  - @wso2is/form@2.5.6
  - @wso2is/forms@2.3.2
  - @wso2is/i18n@2.12.2
  - @wso2is/react-components@2.8.6

## 2.25.28

### Patch Changes

- [#7124](https://github.com/wso2/identity-apps/pull/7124) [`8773370130811defa922868d08c4f1ac1e006eda`](https://github.com/wso2/identity-apps/commit/8773370130811defa922868d08c4f1ac1e006eda) Thanks [@PasinduYeshan](https://github.com/PasinduYeshan)! - Introduce enable for user store config in attribute mappings

- Updated dependencies [[`8773370130811defa922868d08c4f1ac1e006eda`](https://github.com/wso2/identity-apps/commit/8773370130811defa922868d08c4f1ac1e006eda)]:
  - @wso2is/admin.claims.v1@2.25.28
  - @wso2is/i18n@2.12.1
  - @wso2is/admin.core.v1@2.34.28
  - @wso2is/admin.extensions.v1@2.34.28
  - @wso2is/admin.users.v1@2.27.28
  - @wso2is/admin.server-configurations.v1@2.29.1
  - @wso2is/admin.userstores.v1@2.25.28
  - @wso2is/admin.validation.v1@2.26.28

## 2.25.27

### Patch Changes

- Updated dependencies [[`825c12b034fa8db01857a10b3fb9ff36314bce1a`](https://github.com/wso2/identity-apps/commit/825c12b034fa8db01857a10b3fb9ff36314bce1a), [`7c573064160ca9f7a3845891ff1ce5b8ccfb6700`](https://github.com/wso2/identity-apps/commit/7c573064160ca9f7a3845891ff1ce5b8ccfb6700)]:
  - @wso2is/i18n@2.12.0
  - @wso2is/admin.server-configurations.v1@2.29.0
  - @wso2is/admin.core.v1@2.34.27
  - @wso2is/admin.claims.v1@2.25.27
  - @wso2is/admin.extensions.v1@2.34.27
  - @wso2is/admin.users.v1@2.27.27
  - @wso2is/admin.userstores.v1@2.25.27
  - @wso2is/admin.validation.v1@2.26.27

## 2.25.26

### Patch Changes

- Updated dependencies [[`3fb654d08acfd029039afd1a07190d10e347b25d`](https://github.com/wso2/identity-apps/commit/3fb654d08acfd029039afd1a07190d10e347b25d), [`cdd3bfb5452ec094b8ab5f2bffc70015ed9d4453`](https://github.com/wso2/identity-apps/commit/cdd3bfb5452ec094b8ab5f2bffc70015ed9d4453), [`7e2588d91b8c20927219c6e6fa36daf87a18a0f6`](https://github.com/wso2/identity-apps/commit/7e2588d91b8c20927219c6e6fa36daf87a18a0f6)]:
  - @wso2is/admin.users.v1@2.27.26
  - @wso2is/theme@2.4.3
  - @wso2is/i18n@2.11.0
  - @wso2is/admin.claims.v1@2.25.26
  - @wso2is/admin.core.v1@2.34.26
  - @wso2is/admin.extensions.v1@2.34.26
  - @wso2is/admin.server-configurations.v1@2.28.26
  - @wso2is/admin.validation.v1@2.26.26
  - @wso2is/admin.userstores.v1@2.25.26
  - @wso2is/react-components@2.8.5
  - @wso2is/dynamic-forms@2.4.5
  - @wso2is/form@2.5.5

## 2.25.25

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.34.25
  - @wso2is/admin.extensions.v1@2.34.25
  - @wso2is/admin.claims.v1@2.25.25
  - @wso2is/admin.server-configurations.v1@2.28.25
  - @wso2is/admin.users.v1@2.27.25
  - @wso2is/admin.userstores.v1@2.25.25
  - @wso2is/admin.validation.v1@2.26.25

## 2.25.24

### Patch Changes

- Updated dependencies [[`7ae5f3a133de1f6f82a50a8e93f5bd9ec3079e70`](https://github.com/wso2/identity-apps/commit/7ae5f3a133de1f6f82a50a8e93f5bd9ec3079e70)]:
  - @wso2is/admin.users.v1@2.27.24
  - @wso2is/theme@2.4.2
  - @wso2is/admin.claims.v1@2.25.24
  - @wso2is/admin.core.v1@2.34.24
  - @wso2is/admin.extensions.v1@2.34.24
  - @wso2is/admin.server-configurations.v1@2.28.24
  - @wso2is/admin.validation.v1@2.26.24
  - @wso2is/admin.userstores.v1@2.25.24
  - @wso2is/react-components@2.8.4
  - @wso2is/dynamic-forms@2.4.4
  - @wso2is/form@2.5.4

## 2.25.23

### Patch Changes

- Updated dependencies [[`33dbbd9f8461a6a2001aa8a8189a48d24991e87b`](https://github.com/wso2/identity-apps/commit/33dbbd9f8461a6a2001aa8a8189a48d24991e87b)]:
  - @wso2is/i18n@2.10.6
  - @wso2is/theme@2.4.1
  - @wso2is/admin.core.v1@2.34.23
  - @wso2is/admin.extensions.v1@2.34.23
  - @wso2is/admin.claims.v1@2.25.23
  - @wso2is/admin.server-configurations.v1@2.28.23
  - @wso2is/admin.users.v1@2.27.23
  - @wso2is/admin.userstores.v1@2.25.23
  - @wso2is/admin.validation.v1@2.26.23
  - @wso2is/react-components@2.8.3
  - @wso2is/dynamic-forms@2.4.3
  - @wso2is/form@2.5.3

## 2.25.22

### Patch Changes

- Updated dependencies [[`34709e98e3fcc87c0659d49f6a202c190a649cfd`](https://github.com/wso2/identity-apps/commit/34709e98e3fcc87c0659d49f6a202c190a649cfd), [`a1ee2568f3fedfb81a6b24b7cd57022e44e8074c`](https://github.com/wso2/identity-apps/commit/a1ee2568f3fedfb81a6b24b7cd57022e44e8074c)]:
  - @wso2is/admin.core.v1@2.34.22
  - @wso2is/admin.extensions.v1@2.34.22
  - @wso2is/admin.users.v1@2.27.22
  - @wso2is/admin.validation.v1@2.26.22
  - @wso2is/admin.claims.v1@2.25.22
  - @wso2is/admin.server-configurations.v1@2.28.22
  - @wso2is/admin.userstores.v1@2.25.22

## 2.25.21

### Patch Changes

- Updated dependencies [[`4b477833d0178b12ceba5c8623505c33c288b3c6`](https://github.com/wso2/identity-apps/commit/4b477833d0178b12ceba5c8623505c33c288b3c6)]:
  - @wso2is/core@2.4.1
  - @wso2is/i18n@2.10.5
  - @wso2is/admin.claims.v1@2.25.21
  - @wso2is/admin.core.v1@2.34.21
  - @wso2is/admin.extensions.v1@2.34.21
  - @wso2is/admin.server-configurations.v1@2.28.21
  - @wso2is/admin.users.v1@2.27.21
  - @wso2is/admin.userstores.v1@2.25.21
  - @wso2is/admin.validation.v1@2.26.21
  - @wso2is/access-control@3.3.1
  - @wso2is/dynamic-forms@2.4.2
  - @wso2is/form@2.5.2
  - @wso2is/forms@2.3.1
  - @wso2is/react-components@2.8.2

## 2.25.20

### Patch Changes

- Updated dependencies [[`526596d57622f00f332376ee9a1414c166a7bfd2`](https://github.com/wso2/identity-apps/commit/526596d57622f00f332376ee9a1414c166a7bfd2)]:
  - @wso2is/admin.users.v1@2.27.20
  - @wso2is/i18n@2.10.4
  - @wso2is/admin.claims.v1@2.25.20
  - @wso2is/admin.core.v1@2.34.20
  - @wso2is/admin.extensions.v1@2.34.20
  - @wso2is/admin.server-configurations.v1@2.28.20
  - @wso2is/admin.validation.v1@2.26.20
  - @wso2is/admin.userstores.v1@2.25.20

## 2.25.19

### Patch Changes

- [#7091](https://github.com/wso2/identity-apps/pull/7091) [`050facbeac627265737d11bcd18b5ac2f0c32d72`](https://github.com/wso2/identity-apps/commit/050facbeac627265737d11bcd18b5ac2f0c32d72) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Bump `@oxygen-ui/react` and `@oxygen-ui/react-icons` to v2.0.0

- Updated dependencies [[`050facbeac627265737d11bcd18b5ac2f0c32d72`](https://github.com/wso2/identity-apps/commit/050facbeac627265737d11bcd18b5ac2f0c32d72)]:
  - @wso2is/admin.server-configurations.v1@2.28.19
  - @wso2is/admin.extensions.v1@2.34.19
  - @wso2is/admin.userstores.v1@2.25.19
  - @wso2is/admin.validation.v1@2.26.19
  - @wso2is/admin.claims.v1@2.25.19
  - @wso2is/react-components@2.8.1
  - @wso2is/admin.users.v1@2.27.19
  - @wso2is/admin.core.v1@2.34.19
  - @wso2is/dynamic-forms@2.4.1
  - @wso2is/form@2.5.1

## 2.25.18

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.34.18
  - @wso2is/admin.extensions.v1@2.34.18
  - @wso2is/admin.claims.v1@2.25.18
  - @wso2is/admin.server-configurations.v1@2.28.18
  - @wso2is/admin.users.v1@2.27.18
  - @wso2is/admin.userstores.v1@2.25.18
  - @wso2is/admin.validation.v1@2.26.18

## 2.25.17

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.34.17
  - @wso2is/admin.extensions.v1@2.34.17
  - @wso2is/admin.claims.v1@2.25.17
  - @wso2is/admin.server-configurations.v1@2.28.17
  - @wso2is/admin.users.v1@2.27.17
  - @wso2is/admin.userstores.v1@2.25.17
  - @wso2is/admin.validation.v1@2.26.17

## 2.25.16

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.34.16
  - @wso2is/admin.extensions.v1@2.34.16
  - @wso2is/admin.claims.v1@2.25.16
  - @wso2is/admin.server-configurations.v1@2.28.16
  - @wso2is/admin.users.v1@2.27.16
  - @wso2is/admin.userstores.v1@2.25.16
  - @wso2is/admin.validation.v1@2.26.16

## 2.25.15

### Patch Changes

- Updated dependencies [[`c3691192b4104c569bf9009a51030916fa2e72c8`](https://github.com/wso2/identity-apps/commit/c3691192b4104c569bf9009a51030916fa2e72c8)]:
  - @wso2is/admin.userstores.v1@2.25.15
  - @wso2is/admin.claims.v1@2.25.15
  - @wso2is/admin.core.v1@2.34.15
  - @wso2is/admin.extensions.v1@2.34.15
  - @wso2is/admin.users.v1@2.27.15
  - @wso2is/admin.server-configurations.v1@2.28.15
  - @wso2is/admin.validation.v1@2.26.15

## 2.25.14

### Patch Changes

- Updated dependencies [[`062fb7ee176b7a96a580fbd7171bf94db99c4d2e`](https://github.com/wso2/identity-apps/commit/062fb7ee176b7a96a580fbd7171bf94db99c4d2e)]:
  - @wso2is/i18n@2.10.3
  - @wso2is/admin.core.v1@2.34.14
  - @wso2is/admin.extensions.v1@2.34.14
  - @wso2is/admin.claims.v1@2.25.14
  - @wso2is/admin.server-configurations.v1@2.28.14
  - @wso2is/admin.users.v1@2.27.14
  - @wso2is/admin.userstores.v1@2.25.14
  - @wso2is/admin.validation.v1@2.26.14

## 2.25.13

### Patch Changes

- Updated dependencies [[`f9090c4fa6aa5f701aee3a23fc929fccdd4c5de8`](https://github.com/wso2/identity-apps/commit/f9090c4fa6aa5f701aee3a23fc929fccdd4c5de8)]:
  - @wso2is/admin.users.v1@2.27.13
  - @wso2is/admin.claims.v1@2.25.13
  - @wso2is/admin.core.v1@2.34.13
  - @wso2is/admin.extensions.v1@2.34.13
  - @wso2is/admin.server-configurations.v1@2.28.13
  - @wso2is/admin.validation.v1@2.26.13
  - @wso2is/admin.userstores.v1@2.25.13

## 2.25.12

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.34.12
  - @wso2is/admin.claims.v1@2.25.12
  - @wso2is/admin.extensions.v1@2.34.12
  - @wso2is/admin.server-configurations.v1@2.28.12
  - @wso2is/admin.users.v1@2.27.12
  - @wso2is/admin.userstores.v1@2.25.12
  - @wso2is/admin.validation.v1@2.26.12

## 2.25.11

### Patch Changes

- Updated dependencies [[`07379763c3fb80e7c2264b6ebd61b341cf104ff8`](https://github.com/wso2/identity-apps/commit/07379763c3fb80e7c2264b6ebd61b341cf104ff8)]:
  - @wso2is/admin.extensions.v1@2.34.11
  - @wso2is/admin.userstores.v1@2.25.11
  - @wso2is/i18n@2.10.2
  - @wso2is/admin.claims.v1@2.25.11
  - @wso2is/admin.core.v1@2.34.11
  - @wso2is/admin.server-configurations.v1@2.28.11
  - @wso2is/admin.users.v1@2.27.11
  - @wso2is/admin.validation.v1@2.26.11

## 2.25.10

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.34.10
  - @wso2is/admin.claims.v1@2.25.10
  - @wso2is/admin.extensions.v1@2.34.10
  - @wso2is/admin.server-configurations.v1@2.28.10
  - @wso2is/admin.users.v1@2.27.10
  - @wso2is/admin.userstores.v1@2.25.10
  - @wso2is/admin.validation.v1@2.26.10

## 2.25.9

### Patch Changes

- Updated dependencies [[`13fc4b33bed8fe69e53268f82a7c95825a2956b1`](https://github.com/wso2/identity-apps/commit/13fc4b33bed8fe69e53268f82a7c95825a2956b1)]:
  - @wso2is/admin.core.v1@2.34.9
  - @wso2is/admin.claims.v1@2.25.9
  - @wso2is/admin.extensions.v1@2.34.9
  - @wso2is/admin.server-configurations.v1@2.28.9
  - @wso2is/admin.users.v1@2.27.9
  - @wso2is/admin.userstores.v1@2.25.9
  - @wso2is/admin.validation.v1@2.26.9

## 2.25.8

### Patch Changes

- Updated dependencies [[`03244f11de49d43a6fc4f19ea646be442683d262`](https://github.com/wso2/identity-apps/commit/03244f11de49d43a6fc4f19ea646be442683d262)]:
  - @wso2is/admin.core.v1@2.34.8
  - @wso2is/admin.claims.v1@2.25.8
  - @wso2is/admin.extensions.v1@2.34.8
  - @wso2is/admin.server-configurations.v1@2.28.8
  - @wso2is/admin.users.v1@2.27.8
  - @wso2is/admin.userstores.v1@2.25.8
  - @wso2is/admin.validation.v1@2.26.8

## 2.25.7

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.34.7
  - @wso2is/admin.claims.v1@2.25.7
  - @wso2is/admin.extensions.v1@2.34.7
  - @wso2is/admin.server-configurations.v1@2.28.7
  - @wso2is/admin.users.v1@2.27.7
  - @wso2is/admin.userstores.v1@2.25.7
  - @wso2is/admin.validation.v1@2.26.7

## 2.25.6

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.34.6
  - @wso2is/admin.extensions.v1@2.34.6
  - @wso2is/admin.users.v1@2.27.6
  - @wso2is/admin.validation.v1@2.26.6
  - @wso2is/admin.claims.v1@2.25.6
  - @wso2is/admin.server-configurations.v1@2.28.6
  - @wso2is/admin.userstores.v1@2.25.6

## 2.25.5

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.34.5
  - @wso2is/admin.extensions.v1@2.34.5
  - @wso2is/admin.users.v1@2.27.5
  - @wso2is/admin.validation.v1@2.26.5
  - @wso2is/admin.claims.v1@2.25.5
  - @wso2is/admin.server-configurations.v1@2.28.5
  - @wso2is/admin.userstores.v1@2.25.5

## 2.25.4

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.34.4
  - @wso2is/admin.extensions.v1@2.34.4
  - @wso2is/admin.claims.v1@2.25.4
  - @wso2is/admin.server-configurations.v1@2.28.4
  - @wso2is/admin.users.v1@2.27.4
  - @wso2is/admin.userstores.v1@2.25.4
  - @wso2is/admin.validation.v1@2.26.4

## 2.25.3

### Patch Changes

- Updated dependencies [[`890bc99c059bb05a70ab1fc27b069fea56600a62`](https://github.com/wso2/identity-apps/commit/890bc99c059bb05a70ab1fc27b069fea56600a62)]:
  - @wso2is/i18n@2.10.1
  - @wso2is/admin.claims.v1@2.25.3
  - @wso2is/admin.core.v1@2.34.3
  - @wso2is/admin.extensions.v1@2.34.3
  - @wso2is/admin.server-configurations.v1@2.28.3
  - @wso2is/admin.users.v1@2.27.3
  - @wso2is/admin.userstores.v1@2.25.3
  - @wso2is/admin.validation.v1@2.26.3

## 2.25.2

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.34.2
  - @wso2is/admin.extensions.v1@2.34.2
  - @wso2is/admin.claims.v1@2.25.2
  - @wso2is/admin.server-configurations.v1@2.28.2
  - @wso2is/admin.users.v1@2.27.2
  - @wso2is/admin.userstores.v1@2.25.2
  - @wso2is/admin.validation.v1@2.26.2

## 2.25.1

### Patch Changes

- Updated dependencies [[`60ebbf89887588e81579d4d5ee786dfb4ec6ea0e`](https://github.com/wso2/identity-apps/commit/60ebbf89887588e81579d4d5ee786dfb4ec6ea0e)]:
  - @wso2is/admin.core.v1@2.34.1
  - @wso2is/admin.extensions.v1@2.34.1
  - @wso2is/admin.claims.v1@2.25.1
  - @wso2is/admin.server-configurations.v1@2.28.1
  - @wso2is/admin.users.v1@2.27.1
  - @wso2is/admin.userstores.v1@2.25.1
  - @wso2is/admin.validation.v1@2.26.1

## 2.25.0

### Minor Changes

- [#7022](https://github.com/wso2/identity-apps/pull/7022) [`8ee127818ea4c8aac46296a1c93b45806ee887c2`](https://github.com/wso2/identity-apps/commit/8ee127818ea4c8aac46296a1c93b45806ee887c2) Thanks [@brionmario](https://github.com/brionmario)! - - Update `@oxygen-ui` version to `v1.15.2`.
  - Remove unwanted padding in the Oxygen UI text field in the theme config.
  - Fix typo in tenants feature.

### Patch Changes

- Updated dependencies [[`8ee127818ea4c8aac46296a1c93b45806ee887c2`](https://github.com/wso2/identity-apps/commit/8ee127818ea4c8aac46296a1c93b45806ee887c2)]:
  - @wso2is/admin.server-configurations.v1@2.28.0
  - @wso2is/admin.extensions.v1@2.34.0
  - @wso2is/admin.userstores.v1@2.25.0
  - @wso2is/admin.validation.v1@2.26.0
  - @wso2is/admin.claims.v1@2.25.0
  - @wso2is/react-components@2.8.0
  - @wso2is/admin.users.v1@2.27.0
  - @wso2is/admin.core.v1@2.34.0
  - @wso2is/access-control@3.3.0
  - @wso2is/dynamic-forms@2.4.0
  - @wso2is/validation@2.4.0
  - @wso2is/forms@2.3.0
  - @wso2is/theme@2.4.0
  - @wso2is/core@2.4.0
  - @wso2is/form@2.5.0
  - @wso2is/i18n@2.10.0

## 2.24.2

### Patch Changes

- Updated dependencies [[`d65f0c52ae247af4bb49f602d8f5053648f2edbd`](https://github.com/wso2/identity-apps/commit/d65f0c52ae247af4bb49f602d8f5053648f2edbd)]:
  - @wso2is/form@2.4.1
  - @wso2is/admin.core.v1@2.33.2
  - @wso2is/admin.extensions.v1@2.33.2
  - @wso2is/admin.claims.v1@2.24.2
  - @wso2is/admin.server-configurations.v1@2.27.2
  - @wso2is/admin.users.v1@2.26.2
  - @wso2is/admin.userstores.v1@2.24.2
  - @wso2is/admin.validation.v1@2.25.2

## 2.24.1

### Patch Changes

- Updated dependencies [[`35dce8701aa17f55ee3c4fd242da972d1a25f9ab`](https://github.com/wso2/identity-apps/commit/35dce8701aa17f55ee3c4fd242da972d1a25f9ab)]:
  - @wso2is/i18n@2.9.1
  - @wso2is/admin.core.v1@2.33.1
  - @wso2is/admin.extensions.v1@2.33.1
  - @wso2is/admin.users.v1@2.26.1
  - @wso2is/admin.validation.v1@2.25.1
  - @wso2is/admin.claims.v1@2.24.1
  - @wso2is/admin.server-configurations.v1@2.27.1
  - @wso2is/admin.userstores.v1@2.24.1

## 2.24.0

### Minor Changes

- [#6962](https://github.com/wso2/identity-apps/pull/6962) [`d54b53ec37367ea29b822c29985c95fb75418f52`](https://github.com/wso2/identity-apps/commit/d54b53ec37367ea29b822c29985c95fb75418f52) Thanks [@brionmario](https://github.com/brionmario)! - Introduce Multi-Tenancy feature

### Patch Changes

- Updated dependencies [[`d54b53ec37367ea29b822c29985c95fb75418f52`](https://github.com/wso2/identity-apps/commit/d54b53ec37367ea29b822c29985c95fb75418f52), [`e264222a39f0f7fca07549db634a8ed20348ec53`](https://github.com/wso2/identity-apps/commit/e264222a39f0f7fca07549db634a8ed20348ec53)]:
  - @wso2is/admin.server-configurations.v1@2.27.0
  - @wso2is/admin.extensions.v1@2.33.0
  - @wso2is/admin.userstores.v1@2.24.0
  - @wso2is/admin.validation.v1@2.25.0
  - @wso2is/admin.claims.v1@2.24.0
  - @wso2is/react-components@2.7.0
  - @wso2is/admin.users.v1@2.26.0
  - @wso2is/admin.core.v1@2.33.0
  - @wso2is/access-control@3.2.0
  - @wso2is/dynamic-forms@2.3.0
  - @wso2is/validation@2.3.0
  - @wso2is/forms@2.2.0
  - @wso2is/theme@2.3.0
  - @wso2is/core@2.3.0
  - @wso2is/form@2.4.0
  - @wso2is/i18n@2.9.0

## 2.23.2

### Patch Changes

- Updated dependencies [[`ef0a8003626d2f4dcc78997425540f4120346cc9`](https://github.com/wso2/identity-apps/commit/ef0a8003626d2f4dcc78997425540f4120346cc9)]:
  - @wso2is/admin.server-configurations.v1@2.26.2
  - @wso2is/admin.claims.v1@2.23.2
  - @wso2is/admin.core.v1@2.32.3
  - @wso2is/admin.extensions.v1@2.32.2
  - @wso2is/admin.users.v1@2.25.2
  - @wso2is/admin.validation.v1@2.24.2
  - @wso2is/admin.userstores.v1@2.23.2

## 2.23.1

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.32.2
  - @wso2is/admin.extensions.v1@2.32.1
  - @wso2is/admin.claims.v1@2.23.1
  - @wso2is/admin.server-configurations.v1@2.26.1
  - @wso2is/admin.users.v1@2.25.1
  - @wso2is/admin.userstores.v1@2.23.1
  - @wso2is/admin.validation.v1@2.24.1

## 2.23.0

### Minor Changes

- [#7012](https://github.com/wso2/identity-apps/pull/7012) [`2bae555318c94d93b0e38304c2781e0b5cd8b5b1`](https://github.com/wso2/identity-apps/commit/2bae555318c94d93b0e38304c2781e0b5cd8b5b1) Thanks [@brionmario](https://github.com/brionmario)! - Bump `@oxygen-ui` to `v1.15.1`

### Patch Changes

- Updated dependencies [[`2bae555318c94d93b0e38304c2781e0b5cd8b5b1`](https://github.com/wso2/identity-apps/commit/2bae555318c94d93b0e38304c2781e0b5cd8b5b1)]:
  - @wso2is/admin.claims.v1@2.23.0
  - @wso2is/admin.extensions.v1@2.32.0
  - @wso2is/admin.server-configurations.v1@2.26.0
  - @wso2is/admin.users.v1@2.25.0
  - @wso2is/admin.userstores.v1@2.23.0
  - @wso2is/admin.validation.v1@2.24.0
  - @wso2is/access-control@3.1.0
  - @wso2is/core@2.2.0
  - @wso2is/dynamic-forms@2.2.0
  - @wso2is/form@2.3.0
  - @wso2is/forms@2.1.0
  - @wso2is/i18n@2.8.0
  - @wso2is/react-components@2.6.0
  - @wso2is/theme@2.2.0
  - @wso2is/validation@2.2.0
  - @wso2is/admin.core.v1@2.32.1

## 2.22.0

### Minor Changes

- [#6985](https://github.com/wso2/identity-apps/pull/6985) [`4fd710e435d292d59de289f4c71293a330a85267`](https://github.com/wso2/identity-apps/commit/4fd710e435d292d59de289f4c71293a330a85267) Thanks [@brionmario](https://github.com/brionmario)! - Bump `@oxygen-ui` version to `v15.x`

### Patch Changes

- Updated dependencies [[`4fd710e435d292d59de289f4c71293a330a85267`](https://github.com/wso2/identity-apps/commit/4fd710e435d292d59de289f4c71293a330a85267), [`86e236e6bb3fb65bbc186b24d39a8bfead33f30a`](https://github.com/wso2/identity-apps/commit/86e236e6bb3fb65bbc186b24d39a8bfead33f30a)]:
  - @wso2is/admin.server-configurations.v1@2.25.0
  - @wso2is/admin.extensions.v1@2.31.0
  - @wso2is/admin.userstores.v1@2.22.0
  - @wso2is/admin.validation.v1@2.23.0
  - @wso2is/admin.claims.v1@2.22.0
  - @wso2is/react-components@2.5.0
  - @wso2is/admin.users.v1@2.24.0
  - @wso2is/admin.core.v1@2.32.0
  - @wso2is/dynamic-forms@2.1.0
  - @wso2is/validation@2.1.0
  - @wso2is/form@2.2.0
  - @wso2is/i18n@2.7.0
  - @wso2is/theme@2.1.6

## 2.21.32

### Patch Changes

- Updated dependencies [[`e39d224904759b456c71a9ed7031afc4ba835732`](https://github.com/wso2/identity-apps/commit/e39d224904759b456c71a9ed7031afc4ba835732), [`f8efa54ea029a676aa6908369e6736a84ae97d5c`](https://github.com/wso2/identity-apps/commit/f8efa54ea029a676aa6908369e6736a84ae97d5c)]:
  - @wso2is/admin.users.v1@2.23.32
  - @wso2is/i18n@2.6.2
  - @wso2is/admin.claims.v1@2.21.32
  - @wso2is/admin.core.v1@2.31.13
  - @wso2is/admin.extensions.v1@2.30.32
  - @wso2is/admin.server-configurations.v1@2.24.32
  - @wso2is/admin.validation.v1@2.22.32
  - @wso2is/admin.userstores.v1@2.21.32

## 2.21.31

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.31.12
  - @wso2is/admin.claims.v1@2.21.31
  - @wso2is/admin.extensions.v1@2.30.31
  - @wso2is/admin.server-configurations.v1@2.24.31
  - @wso2is/admin.users.v1@2.23.31
  - @wso2is/admin.userstores.v1@2.21.31
  - @wso2is/admin.validation.v1@2.22.31

## 2.21.30

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.31.11
  - @wso2is/admin.extensions.v1@2.30.30
  - @wso2is/admin.users.v1@2.23.30
  - @wso2is/admin.validation.v1@2.22.30
  - @wso2is/admin.claims.v1@2.21.30
  - @wso2is/admin.server-configurations.v1@2.24.30
  - @wso2is/admin.userstores.v1@2.21.30

## 2.21.29

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.31.10
  - @wso2is/admin.extensions.v1@2.30.29
  - @wso2is/admin.claims.v1@2.21.29
  - @wso2is/admin.server-configurations.v1@2.24.29
  - @wso2is/admin.users.v1@2.23.29
  - @wso2is/admin.userstores.v1@2.21.29
  - @wso2is/admin.validation.v1@2.22.29

## 2.21.28

### Patch Changes

- Updated dependencies [[`f1e54d9187ebecf488222f32aabc60c1c067ad52`](https://github.com/wso2/identity-apps/commit/f1e54d9187ebecf488222f32aabc60c1c067ad52)]:
  - @wso2is/validation@2.0.10
  - @wso2is/admin.core.v1@2.31.9
  - @wso2is/admin.extensions.v1@2.30.28
  - @wso2is/admin.claims.v1@2.21.28
  - @wso2is/admin.server-configurations.v1@2.24.28
  - @wso2is/admin.users.v1@2.23.28
  - @wso2is/admin.userstores.v1@2.21.28
  - @wso2is/admin.validation.v1@2.22.28
  - @wso2is/dynamic-forms@2.0.111
  - @wso2is/form@2.1.19

## 2.21.27

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.31.8
  - @wso2is/admin.extensions.v1@2.30.27
  - @wso2is/admin.claims.v1@2.21.27
  - @wso2is/admin.server-configurations.v1@2.24.27
  - @wso2is/admin.users.v1@2.23.27
  - @wso2is/admin.userstores.v1@2.21.27
  - @wso2is/admin.validation.v1@2.22.27

## 2.21.26

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.31.7
  - @wso2is/admin.extensions.v1@2.30.26
  - @wso2is/admin.claims.v1@2.21.26
  - @wso2is/admin.server-configurations.v1@2.24.26
  - @wso2is/admin.users.v1@2.23.26
  - @wso2is/admin.userstores.v1@2.21.26
  - @wso2is/admin.validation.v1@2.22.26

## 2.21.25

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.31.6
  - @wso2is/admin.extensions.v1@2.30.25
  - @wso2is/admin.users.v1@2.23.25
  - @wso2is/admin.validation.v1@2.22.25
  - @wso2is/admin.claims.v1@2.21.25
  - @wso2is/admin.server-configurations.v1@2.24.25
  - @wso2is/admin.userstores.v1@2.21.25

## 2.21.24

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.31.5
  - @wso2is/admin.extensions.v1@2.30.24
  - @wso2is/admin.claims.v1@2.21.24
  - @wso2is/admin.server-configurations.v1@2.24.24
  - @wso2is/admin.users.v1@2.23.24
  - @wso2is/admin.userstores.v1@2.21.24
  - @wso2is/admin.validation.v1@2.22.24

## 2.21.23

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.31.4
  - @wso2is/admin.extensions.v1@2.30.23
  - @wso2is/admin.claims.v1@2.21.23
  - @wso2is/admin.server-configurations.v1@2.24.23
  - @wso2is/admin.users.v1@2.23.23
  - @wso2is/admin.userstores.v1@2.21.23
  - @wso2is/admin.validation.v1@2.22.23

## 2.21.22

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.31.3
  - @wso2is/admin.extensions.v1@2.30.22
  - @wso2is/admin.claims.v1@2.21.22
  - @wso2is/admin.server-configurations.v1@2.24.22
  - @wso2is/admin.users.v1@2.23.22
  - @wso2is/admin.userstores.v1@2.21.22
  - @wso2is/admin.validation.v1@2.22.22

## 2.21.21

### Patch Changes

- Updated dependencies [[`8cca5da311d6bd96d3492b21156b925f4580bc77`](https://github.com/wso2/identity-apps/commit/8cca5da311d6bd96d3492b21156b925f4580bc77)]:
  - @wso2is/admin.extensions.v1@2.30.21
  - @wso2is/react-components@2.4.17
  - @wso2is/admin.core.v1@2.31.2
  - @wso2is/theme@2.1.5
  - @wso2is/i18n@2.6.1
  - @wso2is/admin.claims.v1@2.21.21
  - @wso2is/admin.server-configurations.v1@2.24.21
  - @wso2is/admin.users.v1@2.23.21
  - @wso2is/admin.userstores.v1@2.21.21
  - @wso2is/admin.validation.v1@2.22.21
  - @wso2is/dynamic-forms@2.0.110
  - @wso2is/form@2.1.18

## 2.21.20

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.31.1
  - @wso2is/admin.extensions.v1@2.30.20
  - @wso2is/admin.claims.v1@2.21.20
  - @wso2is/admin.server-configurations.v1@2.24.20
  - @wso2is/admin.users.v1@2.23.20
  - @wso2is/admin.userstores.v1@2.21.20
  - @wso2is/admin.validation.v1@2.22.20

## 2.21.19

### Patch Changes

- Updated dependencies [[`ffab5ff5c160aa6d462919d22d24e169d3a146f9`](https://github.com/wso2/identity-apps/commit/ffab5ff5c160aa6d462919d22d24e169d3a146f9)]:
  - @wso2is/admin.core.v1@2.31.0
  - @wso2is/i18n@2.6.0
  - @wso2is/admin.extensions.v1@2.30.19
  - @wso2is/admin.claims.v1@2.21.19
  - @wso2is/admin.server-configurations.v1@2.24.19
  - @wso2is/admin.users.v1@2.23.19
  - @wso2is/admin.userstores.v1@2.21.19
  - @wso2is/admin.validation.v1@2.22.19

## 2.21.18

### Patch Changes

- Updated dependencies [[`059caf916a569d07cbacbd94b38a6ad696932b73`](https://github.com/wso2/identity-apps/commit/059caf916a569d07cbacbd94b38a6ad696932b73)]:
  - @wso2is/i18n@2.5.36
  - @wso2is/admin.core.v1@2.30.18
  - @wso2is/admin.extensions.v1@2.30.18
  - @wso2is/admin.claims.v1@2.21.18
  - @wso2is/admin.server-configurations.v1@2.24.18
  - @wso2is/admin.users.v1@2.23.18
  - @wso2is/admin.userstores.v1@2.21.18
  - @wso2is/admin.validation.v1@2.22.18

## 2.21.17

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.30.17
  - @wso2is/admin.extensions.v1@2.30.17
  - @wso2is/admin.users.v1@2.23.17
  - @wso2is/admin.validation.v1@2.22.17
  - @wso2is/admin.claims.v1@2.21.17
  - @wso2is/admin.server-configurations.v1@2.24.17
  - @wso2is/admin.userstores.v1@2.21.17

## 2.21.16

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.30.16
  - @wso2is/admin.extensions.v1@2.30.16
  - @wso2is/admin.claims.v1@2.21.16
  - @wso2is/admin.server-configurations.v1@2.24.16
  - @wso2is/admin.users.v1@2.23.16
  - @wso2is/admin.userstores.v1@2.21.16
  - @wso2is/admin.validation.v1@2.22.16

## 2.21.15

### Patch Changes

- [#6952](https://github.com/wso2/identity-apps/pull/6952) [`15b6ce4fde341d376d15bdfc03a436419d92ee6d`](https://github.com/wso2/identity-apps/commit/15b6ce4fde341d376d15bdfc03a436419d92ee6d) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Update oxygen ui version

- Updated dependencies [[`15b6ce4fde341d376d15bdfc03a436419d92ee6d`](https://github.com/wso2/identity-apps/commit/15b6ce4fde341d376d15bdfc03a436419d92ee6d)]:
  - @wso2is/admin.server-configurations.v1@2.24.15
  - @wso2is/admin.extensions.v1@2.30.15
  - @wso2is/admin.userstores.v1@2.21.15
  - @wso2is/admin.validation.v1@2.22.15
  - @wso2is/admin.claims.v1@2.21.15
  - @wso2is/react-components@2.4.16
  - @wso2is/admin.users.v1@2.23.15
  - @wso2is/dynamic-forms@2.0.109
  - @wso2is/admin.core.v1@2.30.15
  - @wso2is/form@2.1.17

## 2.21.14

### Patch Changes

- Updated dependencies [[`0b0d605e26e4f897713db9c49d880920912fe663`](https://github.com/wso2/identity-apps/commit/0b0d605e26e4f897713db9c49d880920912fe663)]:
  - @wso2is/react-components@2.4.15
  - @wso2is/admin.core.v1@2.30.14
  - @wso2is/admin.extensions.v1@2.30.14
  - @wso2is/admin.server-configurations.v1@2.24.14
  - @wso2is/admin.users.v1@2.23.14
  - @wso2is/admin.claims.v1@2.21.14
  - @wso2is/admin.userstores.v1@2.21.14
  - @wso2is/admin.validation.v1@2.22.14
  - @wso2is/dynamic-forms@2.0.108
  - @wso2is/form@2.1.16

## 2.21.13

### Patch Changes

- Updated dependencies [[`5c51848d9d9861e755224cd412982ff412ae30be`](https://github.com/wso2/identity-apps/commit/5c51848d9d9861e755224cd412982ff412ae30be)]:
  - @wso2is/i18n@2.5.35
  - @wso2is/admin.core.v1@2.30.13
  - @wso2is/admin.claims.v1@2.21.13
  - @wso2is/admin.extensions.v1@2.30.13
  - @wso2is/admin.server-configurations.v1@2.24.13
  - @wso2is/admin.users.v1@2.23.13
  - @wso2is/admin.userstores.v1@2.21.13
  - @wso2is/admin.validation.v1@2.22.13

## 2.21.12

### Patch Changes

- Updated dependencies [[`53359b5a983183f2fba4fced08febe7ad8ff0d1e`](https://github.com/wso2/identity-apps/commit/53359b5a983183f2fba4fced08febe7ad8ff0d1e)]:
  - @wso2is/admin.users.v1@2.23.12
  - @wso2is/admin.claims.v1@2.21.12
  - @wso2is/admin.core.v1@2.30.12
  - @wso2is/admin.extensions.v1@2.30.12
  - @wso2is/admin.server-configurations.v1@2.24.12
  - @wso2is/admin.validation.v1@2.22.12
  - @wso2is/admin.userstores.v1@2.21.12

## 2.21.11

### Patch Changes

- Updated dependencies [[`a4d2b3686c77e679bcd42432ecb92b4e1995f9df`](https://github.com/wso2/identity-apps/commit/a4d2b3686c77e679bcd42432ecb92b4e1995f9df)]:
  - @wso2is/i18n@2.5.34
  - @wso2is/admin.core.v1@2.30.11
  - @wso2is/admin.claims.v1@2.21.11
  - @wso2is/admin.extensions.v1@2.30.11
  - @wso2is/admin.server-configurations.v1@2.24.11
  - @wso2is/admin.users.v1@2.23.11
  - @wso2is/admin.userstores.v1@2.21.11
  - @wso2is/admin.validation.v1@2.22.11

## 2.21.10

### Patch Changes

- Updated dependencies [[`ba749ecbf7ba9ff9ed06bbd3b7ff1db44222a162`](https://github.com/wso2/identity-apps/commit/ba749ecbf7ba9ff9ed06bbd3b7ff1db44222a162)]:
  - @wso2is/admin.extensions.v1@2.30.10
  - @wso2is/admin.claims.v1@2.21.10
  - @wso2is/admin.core.v1@2.30.10
  - @wso2is/admin.server-configurations.v1@2.24.10
  - @wso2is/admin.users.v1@2.23.10
  - @wso2is/admin.userstores.v1@2.21.10
  - @wso2is/admin.validation.v1@2.22.10

## 2.21.9

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.30.9
  - @wso2is/admin.extensions.v1@2.30.9
  - @wso2is/admin.claims.v1@2.21.9
  - @wso2is/admin.server-configurations.v1@2.24.9
  - @wso2is/admin.users.v1@2.23.9
  - @wso2is/admin.userstores.v1@2.21.9
  - @wso2is/admin.validation.v1@2.22.9

## 2.21.8

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.30.8
  - @wso2is/admin.extensions.v1@2.30.8
  - @wso2is/admin.claims.v1@2.21.8
  - @wso2is/admin.server-configurations.v1@2.24.8
  - @wso2is/admin.users.v1@2.23.8
  - @wso2is/admin.userstores.v1@2.21.8
  - @wso2is/admin.validation.v1@2.22.8

## 2.21.7

### Patch Changes

- Updated dependencies [[`11e1c9a35285f492abd2aa5990efefd45a1c0f6e`](https://github.com/wso2/identity-apps/commit/11e1c9a35285f492abd2aa5990efefd45a1c0f6e)]:
  - @wso2is/i18n@2.5.33
  - @wso2is/admin.core.v1@2.30.7
  - @wso2is/admin.claims.v1@2.21.7
  - @wso2is/admin.extensions.v1@2.30.7
  - @wso2is/admin.server-configurations.v1@2.24.7
  - @wso2is/admin.users.v1@2.23.7
  - @wso2is/admin.userstores.v1@2.21.7
  - @wso2is/admin.validation.v1@2.22.7

## 2.21.6

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.30.6
  - @wso2is/admin.extensions.v1@2.30.6
  - @wso2is/admin.claims.v1@2.21.6
  - @wso2is/admin.server-configurations.v1@2.24.6
  - @wso2is/admin.users.v1@2.23.6
  - @wso2is/admin.userstores.v1@2.21.6
  - @wso2is/admin.validation.v1@2.22.6

## 2.21.5

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.30.5
  - @wso2is/admin.extensions.v1@2.30.5
  - @wso2is/admin.claims.v1@2.21.5
  - @wso2is/admin.server-configurations.v1@2.24.5
  - @wso2is/admin.users.v1@2.23.5
  - @wso2is/admin.userstores.v1@2.21.5
  - @wso2is/admin.validation.v1@2.22.5

## 2.21.4

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.30.4
  - @wso2is/admin.extensions.v1@2.30.4
  - @wso2is/admin.claims.v1@2.21.4
  - @wso2is/admin.server-configurations.v1@2.24.4
  - @wso2is/admin.users.v1@2.23.4
  - @wso2is/admin.userstores.v1@2.21.4
  - @wso2is/admin.validation.v1@2.22.4

## 2.21.3

### Patch Changes

- Updated dependencies [[`2310dde3b346c505cacf0189865c1c0959b65b7a`](https://github.com/wso2/identity-apps/commit/2310dde3b346c505cacf0189865c1c0959b65b7a)]:
  - @wso2is/admin.extensions.v1@2.30.3
  - @wso2is/admin.core.v1@2.30.3
  - @wso2is/i18n@2.5.32
  - @wso2is/admin.server-configurations.v1@2.24.3
  - @wso2is/admin.users.v1@2.23.3
  - @wso2is/admin.claims.v1@2.21.3
  - @wso2is/admin.userstores.v1@2.21.3
  - @wso2is/admin.validation.v1@2.22.3

## 2.21.2

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.30.2
  - @wso2is/admin.claims.v1@2.21.2
  - @wso2is/admin.extensions.v1@2.30.2
  - @wso2is/admin.server-configurations.v1@2.24.2
  - @wso2is/admin.users.v1@2.23.2
  - @wso2is/admin.userstores.v1@2.21.2
  - @wso2is/admin.validation.v1@2.22.2

## 2.21.1

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.30.1
  - @wso2is/admin.extensions.v1@2.30.1
  - @wso2is/admin.claims.v1@2.21.1
  - @wso2is/admin.server-configurations.v1@2.24.1
  - @wso2is/admin.users.v1@2.23.1
  - @wso2is/admin.userstores.v1@2.21.1
  - @wso2is/admin.validation.v1@2.22.1

## 2.21.0

### Minor Changes

- [#6894](https://github.com/wso2/identity-apps/pull/6894) [`e7bf2ba65101f54e8b32cf75588ce1bf79bb0b07`](https://github.com/wso2/identity-apps/commit/e7bf2ba65101f54e8b32cf75588ce1bf79bb0b07) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Bump auth-react and auth-spa to latest versions

### Patch Changes

- Updated dependencies [[`e7bf2ba65101f54e8b32cf75588ce1bf79bb0b07`](https://github.com/wso2/identity-apps/commit/e7bf2ba65101f54e8b32cf75588ce1bf79bb0b07)]:
  - @wso2is/admin.server-configurations.v1@2.24.0
  - @wso2is/admin.extensions.v1@2.30.0
  - @wso2is/admin.userstores.v1@2.21.0
  - @wso2is/admin.validation.v1@2.22.0
  - @wso2is/admin.claims.v1@2.21.0
  - @wso2is/admin.users.v1@2.23.0
  - @wso2is/admin.core.v1@2.30.0
  - @wso2is/core@2.1.0
  - @wso2is/access-control@3.0.24
  - @wso2is/dynamic-forms@2.0.107
  - @wso2is/form@2.1.15
  - @wso2is/forms@2.0.54
  - @wso2is/i18n@2.5.31
  - @wso2is/react-components@2.4.14

## 2.20.163

### Patch Changes

- [#6887](https://github.com/wso2/identity-apps/pull/6887) [`cf93bd5d1017bea864075ff2cd80247be3fb27ed`](https://github.com/wso2/identity-apps/commit/cf93bd5d1017bea864075ff2cd80247be3fb27ed) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Downgrade SDK to 5.1.0

- Updated dependencies [[`cf93bd5d1017bea864075ff2cd80247be3fb27ed`](https://github.com/wso2/identity-apps/commit/cf93bd5d1017bea864075ff2cd80247be3fb27ed)]:
  - @wso2is/admin.server-configurations.v1@2.23.13
  - @wso2is/admin.extensions.v1@2.29.13
  - @wso2is/admin.userstores.v1@2.20.163
  - @wso2is/admin.validation.v1@2.21.13
  - @wso2is/admin.claims.v1@2.20.163
  - @wso2is/admin.users.v1@2.22.19
  - @wso2is/admin.core.v1@2.29.15
  - @wso2is/core@2.0.63
  - @wso2is/access-control@3.0.23
  - @wso2is/dynamic-forms@2.0.106
  - @wso2is/form@2.1.14
  - @wso2is/forms@2.0.53
  - @wso2is/i18n@2.5.30
  - @wso2is/react-components@2.4.13

## 2.20.162

### Patch Changes

- [#6881](https://github.com/wso2/identity-apps/pull/6881) [`92abc34d6d2586d12b9daa1da208d48451c3c269`](https://github.com/wso2/identity-apps/commit/92abc34d6d2586d12b9daa1da208d48451c3c269) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Bump auth-react and auth-spa to latest version

- Updated dependencies [[`92abc34d6d2586d12b9daa1da208d48451c3c269`](https://github.com/wso2/identity-apps/commit/92abc34d6d2586d12b9daa1da208d48451c3c269)]:
  - @wso2is/admin.server-configurations.v1@2.23.12
  - @wso2is/admin.extensions.v1@2.29.12
  - @wso2is/admin.userstores.v1@2.20.162
  - @wso2is/admin.validation.v1@2.21.12
  - @wso2is/admin.claims.v1@2.20.162
  - @wso2is/admin.users.v1@2.22.18
  - @wso2is/admin.core.v1@2.29.14
  - @wso2is/core@2.0.62
  - @wso2is/access-control@3.0.22
  - @wso2is/dynamic-forms@2.0.105
  - @wso2is/form@2.1.13
  - @wso2is/forms@2.0.52
  - @wso2is/i18n@2.5.29
  - @wso2is/react-components@2.4.12

## 2.20.161

### Patch Changes

- Updated dependencies [[`03ce70a9ce524dcc2b7176784077de5c478ebf0f`](https://github.com/wso2/identity-apps/commit/03ce70a9ce524dcc2b7176784077de5c478ebf0f)]:
  - @wso2is/admin.users.v1@2.22.17
  - @wso2is/admin.claims.v1@2.20.161
  - @wso2is/admin.core.v1@2.29.13
  - @wso2is/admin.extensions.v1@2.29.11
  - @wso2is/admin.server-configurations.v1@2.23.11
  - @wso2is/admin.validation.v1@2.21.11
  - @wso2is/admin.userstores.v1@2.20.161

## 2.20.160

### Patch Changes

- [#6875](https://github.com/wso2/identity-apps/pull/6875) [`a6b8c8c1dd5496ab6aadb7374d412b74cd70dffd`](https://github.com/wso2/identity-apps/commit/a6b8c8c1dd5496ab6aadb7374d412b74cd70dffd) Thanks [@Achintha444](https://github.com/Achintha444)! - bump oxygen-ui to 1.13.10

- Updated dependencies [[`a6b8c8c1dd5496ab6aadb7374d412b74cd70dffd`](https://github.com/wso2/identity-apps/commit/a6b8c8c1dd5496ab6aadb7374d412b74cd70dffd)]:
  - @wso2is/admin.server-configurations.v1@2.23.10
  - @wso2is/admin.extensions.v1@2.29.10
  - @wso2is/admin.userstores.v1@2.20.160
  - @wso2is/admin.validation.v1@2.21.10
  - @wso2is/admin.claims.v1@2.20.160
  - @wso2is/react-components@2.4.11
  - @wso2is/admin.users.v1@2.22.16
  - @wso2is/dynamic-forms@2.0.104
  - @wso2is/admin.core.v1@2.29.12
  - @wso2is/form@2.1.12

## 2.20.159

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.29.11
  - @wso2is/admin.claims.v1@2.20.159
  - @wso2is/admin.extensions.v1@2.29.9
  - @wso2is/admin.server-configurations.v1@2.23.9
  - @wso2is/admin.users.v1@2.22.15
  - @wso2is/admin.userstores.v1@2.20.159
  - @wso2is/admin.validation.v1@2.21.9

## 2.20.158

### Patch Changes

- Updated dependencies [[`70ab2d6c424442532ce4286efc293651da772657`](https://github.com/wso2/identity-apps/commit/70ab2d6c424442532ce4286efc293651da772657)]:
  - @wso2is/admin.extensions.v1@2.29.8
  - @wso2is/admin.users.v1@2.22.14
  - @wso2is/admin.core.v1@2.29.10
  - @wso2is/admin.server-configurations.v1@2.23.8
  - @wso2is/admin.validation.v1@2.21.8
  - @wso2is/admin.claims.v1@2.20.158
  - @wso2is/admin.userstores.v1@2.20.158

## 2.20.157

### Patch Changes

- Updated dependencies [[`fae3342cc1e1e54c44d51ac6deb9e01d2d060720`](https://github.com/wso2/identity-apps/commit/fae3342cc1e1e54c44d51ac6deb9e01d2d060720)]:
  - @wso2is/i18n@2.5.28
  - @wso2is/admin.claims.v1@2.20.157
  - @wso2is/admin.core.v1@2.29.9
  - @wso2is/admin.extensions.v1@2.29.7
  - @wso2is/admin.server-configurations.v1@2.23.7
  - @wso2is/admin.users.v1@2.22.13
  - @wso2is/admin.userstores.v1@2.20.157
  - @wso2is/admin.validation.v1@2.21.7

## 2.20.156

### Patch Changes

- Updated dependencies [[`2f1063e00b42e7f5a3886c16812c2240d51f7594`](https://github.com/wso2/identity-apps/commit/2f1063e00b42e7f5a3886c16812c2240d51f7594)]:
  - @wso2is/react-components@2.4.10
  - @wso2is/admin.core.v1@2.29.8
  - @wso2is/admin.extensions.v1@2.29.6
  - @wso2is/admin.claims.v1@2.20.156
  - @wso2is/admin.server-configurations.v1@2.23.6
  - @wso2is/admin.users.v1@2.22.12
  - @wso2is/admin.userstores.v1@2.20.156
  - @wso2is/admin.validation.v1@2.21.6
  - @wso2is/dynamic-forms@2.0.103
  - @wso2is/form@2.1.11

## 2.20.155

### Patch Changes

- Updated dependencies [[`26785522cc1c6e675cb91e8976d77b75e9dc3ecf`](https://github.com/wso2/identity-apps/commit/26785522cc1c6e675cb91e8976d77b75e9dc3ecf)]:
  - @wso2is/theme@2.1.4
  - @wso2is/admin.claims.v1@2.20.155
  - @wso2is/admin.extensions.v1@2.29.5
  - @wso2is/admin.server-configurations.v1@2.23.5
  - @wso2is/admin.users.v1@2.22.11
  - @wso2is/admin.userstores.v1@2.20.155
  - @wso2is/admin.validation.v1@2.21.5
  - @wso2is/react-components@2.4.9
  - @wso2is/admin.core.v1@2.29.7
  - @wso2is/dynamic-forms@2.0.102
  - @wso2is/form@2.1.10

## 2.20.154

### Patch Changes

- Updated dependencies [[`60c435a2288880cab85bcec41f84ab4f707fa101`](https://github.com/wso2/identity-apps/commit/60c435a2288880cab85bcec41f84ab4f707fa101)]:
  - @wso2is/admin.validation.v1@2.21.4
  - @wso2is/i18n@2.5.27
  - @wso2is/admin.claims.v1@2.20.154
  - @wso2is/admin.core.v1@2.29.6
  - @wso2is/admin.extensions.v1@2.29.4
  - @wso2is/admin.server-configurations.v1@2.23.4
  - @wso2is/admin.users.v1@2.22.10
  - @wso2is/admin.userstores.v1@2.20.154

## 2.20.153

### Patch Changes

- Updated dependencies [[`22dcbbe1383cfdb1b388f3f02e51ccc0dab653dd`](https://github.com/wso2/identity-apps/commit/22dcbbe1383cfdb1b388f3f02e51ccc0dab653dd), [`1cb81cec3954eb14d1e294bed089782c0b8fe3b7`](https://github.com/wso2/identity-apps/commit/1cb81cec3954eb14d1e294bed089782c0b8fe3b7)]:
  - @wso2is/admin.extensions.v1@2.29.3
  - @wso2is/theme@2.1.3
  - @wso2is/react-components@2.4.8
  - @wso2is/admin.claims.v1@2.20.153
  - @wso2is/admin.core.v1@2.29.5
  - @wso2is/admin.server-configurations.v1@2.23.3
  - @wso2is/admin.users.v1@2.22.9
  - @wso2is/admin.userstores.v1@2.20.153
  - @wso2is/admin.validation.v1@2.21.3
  - @wso2is/dynamic-forms@2.0.101
  - @wso2is/form@2.1.9

## 2.20.152

### Patch Changes

- [#6856](https://github.com/wso2/identity-apps/pull/6856) [`e8b882b2c9837535e53ac032a77bbc4e6a776e13`](https://github.com/wso2/identity-apps/commit/e8b882b2c9837535e53ac032a77bbc4e6a776e13) Thanks [@Achintha444](https://github.com/Achintha444)! - Change filter icon to `HorizontalBarsFilterIcon` and change the search icon to `MagnifyingGlassIcon` in the advanced search

- Updated dependencies [[`e8b882b2c9837535e53ac032a77bbc4e6a776e13`](https://github.com/wso2/identity-apps/commit/e8b882b2c9837535e53ac032a77bbc4e6a776e13)]:
  - @wso2is/admin.server-configurations.v1@2.23.2
  - @wso2is/admin.extensions.v1@2.29.2
  - @wso2is/admin.userstores.v1@2.20.152
  - @wso2is/admin.validation.v1@2.21.2
  - @wso2is/admin.claims.v1@2.20.152
  - @wso2is/react-components@2.4.7
  - @wso2is/admin.users.v1@2.22.8
  - @wso2is/dynamic-forms@2.0.100
  - @wso2is/admin.core.v1@2.29.4
  - @wso2is/form@2.1.8

## 2.20.151

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.29.3
  - @wso2is/admin.extensions.v1@2.29.1
  - @wso2is/admin.claims.v1@2.20.151
  - @wso2is/admin.server-configurations.v1@2.23.1
  - @wso2is/admin.users.v1@2.22.7
  - @wso2is/admin.userstores.v1@2.20.151
  - @wso2is/admin.validation.v1@2.21.1

## 2.20.150

### Patch Changes

- Updated dependencies [[`ca1acd66b5da706b2e2618a6d19a72dc8967d027`](https://github.com/wso2/identity-apps/commit/ca1acd66b5da706b2e2618a6d19a72dc8967d027)]:
  - @wso2is/admin.server-configurations.v1@2.23.0
  - @wso2is/admin.extensions.v1@2.29.0
  - @wso2is/admin.validation.v1@2.21.0
  - @wso2is/i18n@2.5.26
  - @wso2is/admin.claims.v1@2.20.150
  - @wso2is/admin.core.v1@2.29.2
  - @wso2is/admin.users.v1@2.22.6
  - @wso2is/admin.userstores.v1@2.20.150

## 2.20.149

### Patch Changes

- Updated dependencies [[`47824646cba3146cf7e6561377ca4e6b293dbda8`](https://github.com/wso2/identity-apps/commit/47824646cba3146cf7e6561377ca4e6b293dbda8)]:
  - @wso2is/i18n@2.5.25
  - @wso2is/admin.claims.v1@2.20.149
  - @wso2is/admin.core.v1@2.29.1
  - @wso2is/admin.extensions.v1@2.28.1
  - @wso2is/admin.server-configurations.v1@2.22.5
  - @wso2is/admin.users.v1@2.22.5
  - @wso2is/admin.userstores.v1@2.20.149
  - @wso2is/admin.validation.v1@2.20.149

## 2.20.148

### Patch Changes

- Updated dependencies [[`6f5f708ed4a72a19e45d9f0c3a65f9486bd7166c`](https://github.com/wso2/identity-apps/commit/6f5f708ed4a72a19e45d9f0c3a65f9486bd7166c)]:
  - @wso2is/admin.extensions.v1@2.28.0
  - @wso2is/admin.core.v1@2.29.0
  - @wso2is/admin.claims.v1@2.20.148
  - @wso2is/admin.server-configurations.v1@2.22.4
  - @wso2is/admin.users.v1@2.22.4
  - @wso2is/admin.userstores.v1@2.20.148
  - @wso2is/admin.validation.v1@2.20.148

## 2.20.147

### Patch Changes

- Updated dependencies [[`f577960bd1b5f013d95de2888a17076d4134c7c8`](https://github.com/wso2/identity-apps/commit/f577960bd1b5f013d95de2888a17076d4134c7c8)]:
  - @wso2is/admin.extensions.v1@2.27.0
  - @wso2is/admin.claims.v1@2.20.147
  - @wso2is/admin.core.v1@2.28.3
  - @wso2is/admin.server-configurations.v1@2.22.3
  - @wso2is/admin.users.v1@2.22.3
  - @wso2is/admin.userstores.v1@2.20.147
  - @wso2is/admin.validation.v1@2.20.147

## 2.20.146

### Patch Changes

- Updated dependencies [[`95468f500f9e7d82b1d62140888f64be52e0cd1f`](https://github.com/wso2/identity-apps/commit/95468f500f9e7d82b1d62140888f64be52e0cd1f)]:
  - @wso2is/admin.extensions.v1@2.26.0
  - @wso2is/admin.claims.v1@2.20.146
  - @wso2is/admin.core.v1@2.28.2
  - @wso2is/admin.server-configurations.v1@2.22.2
  - @wso2is/admin.users.v1@2.22.2
  - @wso2is/admin.userstores.v1@2.20.146
  - @wso2is/admin.validation.v1@2.20.146

## 2.20.145

### Patch Changes

- Updated dependencies [[`a4fb4106bace0826911b8a385bd39167d84f9ac0`](https://github.com/wso2/identity-apps/commit/a4fb4106bace0826911b8a385bd39167d84f9ac0)]:
  - @wso2is/theme@2.1.2
  - @wso2is/admin.claims.v1@2.20.145
  - @wso2is/admin.extensions.v1@2.25.1
  - @wso2is/admin.server-configurations.v1@2.22.1
  - @wso2is/admin.users.v1@2.22.1
  - @wso2is/admin.userstores.v1@2.20.145
  - @wso2is/admin.validation.v1@2.20.145
  - @wso2is/react-components@2.4.6
  - @wso2is/admin.core.v1@2.28.1
  - @wso2is/dynamic-forms@2.0.99
  - @wso2is/form@2.1.7

## 2.20.144

### Patch Changes

- Updated dependencies [[`862d20ae987422010ba53b3825f86a8ba5685910`](https://github.com/wso2/identity-apps/commit/862d20ae987422010ba53b3825f86a8ba5685910)]:
  - @wso2is/admin.core.v1@2.28.0
  - @wso2is/admin.extensions.v1@2.25.0
  - @wso2is/admin.server-configurations.v1@2.22.0
  - @wso2is/admin.users.v1@2.22.0
  - @wso2is/admin.claims.v1@2.20.144
  - @wso2is/admin.userstores.v1@2.20.144
  - @wso2is/admin.validation.v1@2.20.144

## 2.20.143

### Patch Changes

- Updated dependencies [[`47a7d939097403b8374324515efa7a5e52977ecc`](https://github.com/wso2/identity-apps/commit/47a7d939097403b8374324515efa7a5e52977ecc), [`8c2203a5dcdb6d6603d0bc2a4942c8e3e811eb8f`](https://github.com/wso2/identity-apps/commit/8c2203a5dcdb6d6603d0bc2a4942c8e3e811eb8f), [`8edd6ef505273008851f1b98d7c6db2b45407a54`](https://github.com/wso2/identity-apps/commit/8edd6ef505273008851f1b98d7c6db2b45407a54), [`2c5971f384ca9fce857cb74162759b2b785658cb`](https://github.com/wso2/identity-apps/commit/2c5971f384ca9fce857cb74162759b2b785658cb)]:
  - @wso2is/core@2.0.61
  - @wso2is/admin.users.v1@2.21.15
  - @wso2is/admin.extensions.v1@2.24.16
  - @wso2is/admin.claims.v1@2.20.143
  - @wso2is/admin.core.v1@2.27.13
  - @wso2is/admin.server-configurations.v1@2.21.85
  - @wso2is/admin.userstores.v1@2.20.143
  - @wso2is/admin.validation.v1@2.20.143
  - @wso2is/access-control@3.0.21
  - @wso2is/dynamic-forms@2.0.98
  - @wso2is/form@2.1.6
  - @wso2is/forms@2.0.51
  - @wso2is/i18n@2.5.24
  - @wso2is/react-components@2.4.5

## 2.20.142

### Patch Changes

- Updated dependencies [[`19751f62ed1923a0c75b342407c9048148489b25`](https://github.com/wso2/identity-apps/commit/19751f62ed1923a0c75b342407c9048148489b25)]:
  - @wso2is/theme@2.1.1
  - @wso2is/admin.core.v1@2.27.12
  - @wso2is/admin.extensions.v1@2.24.15
  - @wso2is/admin.users.v1@2.21.14
  - @wso2is/admin.claims.v1@2.20.142
  - @wso2is/admin.server-configurations.v1@2.21.84
  - @wso2is/admin.userstores.v1@2.20.142
  - @wso2is/admin.validation.v1@2.20.142
  - @wso2is/react-components@2.4.4
  - @wso2is/dynamic-forms@2.0.97
  - @wso2is/form@2.1.5

## 2.20.141

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.27.11
  - @wso2is/admin.extensions.v1@2.24.14
  - @wso2is/admin.claims.v1@2.20.141
  - @wso2is/admin.server-configurations.v1@2.21.83
  - @wso2is/admin.users.v1@2.21.13
  - @wso2is/admin.userstores.v1@2.20.141
  - @wso2is/admin.validation.v1@2.20.141

## 2.20.140

### Patch Changes

- [#6820](https://github.com/wso2/identity-apps/pull/6820) [`24189079ee5159ad4b312a15f0a1d4f3b99e34f8`](https://github.com/wso2/identity-apps/commit/24189079ee5159ad4b312a15f0a1d4f3b99e34f8) Thanks [@shashimalcse](https://github.com/shashimalcse)! - Bump oxygen ui version

- Updated dependencies [[`24189079ee5159ad4b312a15f0a1d4f3b99e34f8`](https://github.com/wso2/identity-apps/commit/24189079ee5159ad4b312a15f0a1d4f3b99e34f8)]:
  - @wso2is/admin.server-configurations.v1@2.21.82
  - @wso2is/admin.extensions.v1@2.24.13
  - @wso2is/admin.userstores.v1@2.20.140
  - @wso2is/admin.validation.v1@2.20.140
  - @wso2is/admin.claims.v1@2.20.140
  - @wso2is/react-components@2.4.3
  - @wso2is/admin.users.v1@2.21.12
  - @wso2is/dynamic-forms@2.0.96
  - @wso2is/admin.core.v1@2.27.10
  - @wso2is/form@2.1.4

## 2.20.139

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.27.9
  - @wso2is/admin.extensions.v1@2.24.12
  - @wso2is/admin.users.v1@2.21.11
  - @wso2is/admin.claims.v1@2.20.139
  - @wso2is/admin.server-configurations.v1@2.21.81
  - @wso2is/admin.userstores.v1@2.20.139
  - @wso2is/admin.validation.v1@2.20.139

## 2.20.138

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.27.8
  - @wso2is/admin.extensions.v1@2.24.11
  - @wso2is/admin.users.v1@2.21.10
  - @wso2is/admin.claims.v1@2.20.138
  - @wso2is/admin.server-configurations.v1@2.21.80
  - @wso2is/admin.userstores.v1@2.20.138
  - @wso2is/admin.validation.v1@2.20.138

## 2.20.137

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.27.7
  - @wso2is/admin.claims.v1@2.20.137
  - @wso2is/admin.extensions.v1@2.24.10
  - @wso2is/admin.server-configurations.v1@2.21.79
  - @wso2is/admin.users.v1@2.21.9
  - @wso2is/admin.userstores.v1@2.20.137
  - @wso2is/admin.validation.v1@2.20.137

## 2.20.136

### Patch Changes

- Updated dependencies [[`1d8f2a9b051645e69100e76bf49b452fc0ff0f8e`](https://github.com/wso2/identity-apps/commit/1d8f2a9b051645e69100e76bf49b452fc0ff0f8e)]:
  - @wso2is/admin.extensions.v1@2.24.9
  - @wso2is/admin.core.v1@2.27.6
  - @wso2is/admin.claims.v1@2.20.136
  - @wso2is/admin.server-configurations.v1@2.21.78
  - @wso2is/admin.users.v1@2.21.8
  - @wso2is/admin.userstores.v1@2.20.136
  - @wso2is/admin.validation.v1@2.20.136

## 2.20.135

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.extensions.v1@2.24.8
  - @wso2is/admin.core.v1@2.27.5
  - @wso2is/admin.claims.v1@2.20.135
  - @wso2is/admin.server-configurations.v1@2.21.77
  - @wso2is/admin.users.v1@2.21.7
  - @wso2is/admin.userstores.v1@2.20.135
  - @wso2is/admin.validation.v1@2.20.135

## 2.20.134

### Patch Changes

- Updated dependencies [[`b2af4ec80a8e2d58b82ef855636ef4fb51d442b5`](https://github.com/wso2/identity-apps/commit/b2af4ec80a8e2d58b82ef855636ef4fb51d442b5)]:
  - @wso2is/admin.extensions.v1@2.24.7
  - @wso2is/admin.claims.v1@2.20.134
  - @wso2is/admin.core.v1@2.27.4
  - @wso2is/admin.server-configurations.v1@2.21.76
  - @wso2is/admin.users.v1@2.21.6
  - @wso2is/admin.userstores.v1@2.20.134
  - @wso2is/admin.validation.v1@2.20.134

## 2.20.133

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.27.3
  - @wso2is/admin.extensions.v1@2.24.6
  - @wso2is/admin.users.v1@2.21.5
  - @wso2is/admin.claims.v1@2.20.133
  - @wso2is/admin.server-configurations.v1@2.21.75
  - @wso2is/admin.userstores.v1@2.20.133
  - @wso2is/admin.validation.v1@2.20.133

## 2.20.132

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.27.2
  - @wso2is/admin.extensions.v1@2.24.5
  - @wso2is/admin.claims.v1@2.20.132
  - @wso2is/admin.server-configurations.v1@2.21.74
  - @wso2is/admin.users.v1@2.21.4
  - @wso2is/admin.userstores.v1@2.20.132
  - @wso2is/admin.validation.v1@2.20.132

## 2.20.131

### Patch Changes

- Updated dependencies [[`087a548e2f5c4565b6da489ff1632154c566772f`](https://github.com/wso2/identity-apps/commit/087a548e2f5c4565b6da489ff1632154c566772f)]:
  - @wso2is/admin.users.v1@2.21.3
  - @wso2is/i18n@2.5.23
  - @wso2is/admin.claims.v1@2.20.131
  - @wso2is/admin.core.v1@2.27.1
  - @wso2is/admin.extensions.v1@2.24.4
  - @wso2is/admin.server-configurations.v1@2.21.73
  - @wso2is/admin.validation.v1@2.20.131
  - @wso2is/admin.userstores.v1@2.20.131

## 2.20.130

### Patch Changes

- Updated dependencies [[`6fd5b32c01294438785c9f6ac9ad15ad310036f8`](https://github.com/wso2/identity-apps/commit/6fd5b32c01294438785c9f6ac9ad15ad310036f8)]:
  - @wso2is/admin.core.v1@2.27.0
  - @wso2is/admin.claims.v1@2.20.130
  - @wso2is/admin.extensions.v1@2.24.3
  - @wso2is/admin.server-configurations.v1@2.21.72
  - @wso2is/admin.users.v1@2.21.2
  - @wso2is/admin.userstores.v1@2.20.130
  - @wso2is/admin.validation.v1@2.20.130

## 2.20.129

### Patch Changes

- Updated dependencies [[`c35e28e3d811841b3bc4762486b80c255e82a54e`](https://github.com/wso2/identity-apps/commit/c35e28e3d811841b3bc4762486b80c255e82a54e)]:
  - @wso2is/admin.users.v1@2.21.1
  - @wso2is/admin.core.v1@2.26.1
  - @wso2is/i18n@2.5.22
  - @wso2is/admin.extensions.v1@2.24.2
  - @wso2is/admin.claims.v1@2.20.129
  - @wso2is/admin.server-configurations.v1@2.21.71
  - @wso2is/admin.validation.v1@2.20.129
  - @wso2is/admin.userstores.v1@2.20.129

## 2.20.128

### Patch Changes

- Updated dependencies [[`b7ba328bd2a29881c5cbb06b9d3bc8968c5b3da2`](https://github.com/wso2/identity-apps/commit/b7ba328bd2a29881c5cbb06b9d3bc8968c5b3da2)]:
  - @wso2is/admin.users.v1@2.21.0
  - @wso2is/admin.core.v1@2.26.0
  - @wso2is/admin.extensions.v1@2.24.1
  - @wso2is/admin.claims.v1@2.20.128
  - @wso2is/admin.server-configurations.v1@2.21.70
  - @wso2is/admin.validation.v1@2.20.128
  - @wso2is/admin.userstores.v1@2.20.128

## 2.20.127

### Patch Changes

- Updated dependencies [[`0d0fcfee8dd4a48a69ae12690c9382b49bfd0f2a`](https://github.com/wso2/identity-apps/commit/0d0fcfee8dd4a48a69ae12690c9382b49bfd0f2a)]:
  - @wso2is/admin.extensions.v1@2.24.0
  - @wso2is/admin.core.v1@2.25.0
  - @wso2is/theme@2.1.0
  - @wso2is/admin.claims.v1@2.20.127
  - @wso2is/admin.server-configurations.v1@2.21.69
  - @wso2is/admin.users.v1@2.20.127
  - @wso2is/admin.userstores.v1@2.20.127
  - @wso2is/admin.validation.v1@2.20.127
  - @wso2is/react-components@2.4.2
  - @wso2is/dynamic-forms@2.0.95
  - @wso2is/form@2.1.3

## 2.20.126

### Patch Changes

- Updated dependencies [[`6f69a172c082afc6b7485dccff089835141ac567`](https://github.com/wso2/identity-apps/commit/6f69a172c082afc6b7485dccff089835141ac567)]:
  - @wso2is/admin.users.v1@2.20.126
  - @wso2is/admin.claims.v1@2.20.126
  - @wso2is/admin.core.v1@2.24.19
  - @wso2is/admin.extensions.v1@2.23.1
  - @wso2is/admin.server-configurations.v1@2.21.68
  - @wso2is/admin.validation.v1@2.20.126
  - @wso2is/admin.userstores.v1@2.20.126

## 2.20.125

### Patch Changes

- Updated dependencies [[`c29b2f1a11930a4ddf06d5f91828122139df0891`](https://github.com/wso2/identity-apps/commit/c29b2f1a11930a4ddf06d5f91828122139df0891)]:
  - @wso2is/admin.extensions.v1@2.23.0
  - @wso2is/admin.claims.v1@2.20.125
  - @wso2is/admin.core.v1@2.24.18
  - @wso2is/admin.server-configurations.v1@2.21.67
  - @wso2is/admin.users.v1@2.20.125
  - @wso2is/admin.userstores.v1@2.20.125
  - @wso2is/admin.validation.v1@2.20.125

## 2.20.124

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.24.17
  - @wso2is/admin.claims.v1@2.20.124
  - @wso2is/admin.extensions.v1@2.22.12
  - @wso2is/admin.server-configurations.v1@2.21.66
  - @wso2is/admin.users.v1@2.20.124
  - @wso2is/admin.userstores.v1@2.20.124
  - @wso2is/admin.validation.v1@2.20.124

## 2.20.123

### Patch Changes

- Updated dependencies [[`6349ffa59c542b1be0304aabad766455fceabf25`](https://github.com/wso2/identity-apps/commit/6349ffa59c542b1be0304aabad766455fceabf25)]:
  - @wso2is/i18n@2.5.21
  - @wso2is/admin.core.v1@2.24.16
  - @wso2is/admin.claims.v1@2.20.123
  - @wso2is/admin.extensions.v1@2.22.11
  - @wso2is/admin.server-configurations.v1@2.21.65
  - @wso2is/admin.users.v1@2.20.123
  - @wso2is/admin.userstores.v1@2.20.123
  - @wso2is/admin.validation.v1@2.20.123

## 2.20.122

### Patch Changes

- Updated dependencies [[`ec3fae95750df6503d6d6286c4e700e3b66cd18f`](https://github.com/wso2/identity-apps/commit/ec3fae95750df6503d6d6286c4e700e3b66cd18f)]:
  - @wso2is/admin.core.v1@2.24.15
  - @wso2is/i18n@2.5.20
  - @wso2is/admin.claims.v1@2.20.122
  - @wso2is/admin.extensions.v1@2.22.10
  - @wso2is/admin.server-configurations.v1@2.21.64
  - @wso2is/admin.users.v1@2.20.122
  - @wso2is/admin.userstores.v1@2.20.122
  - @wso2is/admin.validation.v1@2.20.122

## 2.20.121

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.24.14
  - @wso2is/admin.extensions.v1@2.22.9
  - @wso2is/admin.claims.v1@2.20.121
  - @wso2is/admin.server-configurations.v1@2.21.63
  - @wso2is/admin.users.v1@2.20.121
  - @wso2is/admin.userstores.v1@2.20.121
  - @wso2is/admin.validation.v1@2.20.121

## 2.20.120

### Patch Changes

- Updated dependencies [[`74e82b2f465d11c02969f7fef52f83a1956214b8`](https://github.com/wso2/identity-apps/commit/74e82b2f465d11c02969f7fef52f83a1956214b8)]:
  - @wso2is/admin.extensions.v1@2.22.8
  - @wso2is/admin.core.v1@2.24.13
  - @wso2is/i18n@2.5.19
  - @wso2is/admin.claims.v1@2.20.120
  - @wso2is/admin.server-configurations.v1@2.21.62
  - @wso2is/admin.users.v1@2.20.120
  - @wso2is/admin.userstores.v1@2.20.120
  - @wso2is/admin.validation.v1@2.20.120

## 2.20.119

### Patch Changes

- Updated dependencies [[`dec724ba75c4937cd84ec7afcd2ec0bc00058d2e`](https://github.com/wso2/identity-apps/commit/dec724ba75c4937cd84ec7afcd2ec0bc00058d2e)]:
  - @wso2is/admin.extensions.v1@2.22.7
  - @wso2is/theme@2.0.99
  - @wso2is/admin.core.v1@2.24.12
  - @wso2is/admin.claims.v1@2.20.119
  - @wso2is/admin.server-configurations.v1@2.21.61
  - @wso2is/admin.users.v1@2.20.119
  - @wso2is/admin.userstores.v1@2.20.119
  - @wso2is/admin.validation.v1@2.20.119
  - @wso2is/react-components@2.4.1
  - @wso2is/dynamic-forms@2.0.94
  - @wso2is/form@2.1.2

## 2.20.118

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.24.11
  - @wso2is/admin.extensions.v1@2.22.6
  - @wso2is/admin.claims.v1@2.20.118
  - @wso2is/admin.server-configurations.v1@2.21.60
  - @wso2is/admin.users.v1@2.20.118
  - @wso2is/admin.userstores.v1@2.20.118
  - @wso2is/admin.validation.v1@2.20.118

## 2.20.117

### Patch Changes

- [#6757](https://github.com/wso2/identity-apps/pull/6757) [`1669568cf17b4aa9dda387194bd38cdf32ac3212`](https://github.com/wso2/identity-apps/commit/1669568cf17b4aa9dda387194bd38cdf32ac3212) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Fix appearance of learn more links in the console UI

- Updated dependencies [[`1669568cf17b4aa9dda387194bd38cdf32ac3212`](https://github.com/wso2/identity-apps/commit/1669568cf17b4aa9dda387194bd38cdf32ac3212)]:
  - @wso2is/admin.extensions.v1@2.22.5
  - @wso2is/admin.claims.v1@2.20.117
  - @wso2is/admin.users.v1@2.20.117
  - @wso2is/admin.core.v1@2.24.10
  - @wso2is/admin.server-configurations.v1@2.21.59
  - @wso2is/admin.validation.v1@2.20.117
  - @wso2is/admin.userstores.v1@2.20.117

## 2.20.116

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.24.9
  - @wso2is/admin.extensions.v1@2.22.4
  - @wso2is/admin.claims.v1@2.20.116
  - @wso2is/admin.server-configurations.v1@2.21.58
  - @wso2is/admin.users.v1@2.20.116
  - @wso2is/admin.userstores.v1@2.20.116
  - @wso2is/admin.validation.v1@2.20.116

## 2.20.115

### Patch Changes

- Updated dependencies [[`1281af1dca7078ba22cbab3323b281e84b80a3d7`](https://github.com/wso2/identity-apps/commit/1281af1dca7078ba22cbab3323b281e84b80a3d7)]:
  - @wso2is/admin.extensions.v1@2.22.3
  - @wso2is/admin.core.v1@2.24.8
  - @wso2is/admin.claims.v1@2.20.115
  - @wso2is/admin.server-configurations.v1@2.21.57
  - @wso2is/admin.users.v1@2.20.115
  - @wso2is/admin.userstores.v1@2.20.115
  - @wso2is/admin.validation.v1@2.20.115

## 2.20.114

### Patch Changes

- Updated dependencies [[`327e4a7a1462e5529d53fb63bf7247d9ec40d043`](https://github.com/wso2/identity-apps/commit/327e4a7a1462e5529d53fb63bf7247d9ec40d043)]:
  - @wso2is/admin.extensions.v1@2.22.2
  - @wso2is/admin.claims.v1@2.20.114
  - @wso2is/admin.core.v1@2.24.7
  - @wso2is/admin.server-configurations.v1@2.21.56
  - @wso2is/admin.users.v1@2.20.114
  - @wso2is/admin.userstores.v1@2.20.114
  - @wso2is/admin.validation.v1@2.20.114

## 2.20.113

### Patch Changes

- Updated dependencies [[`d5b3f7c8d61759691a8fd6e271fbb145d39b68d3`](https://github.com/wso2/identity-apps/commit/d5b3f7c8d61759691a8fd6e271fbb145d39b68d3), [`d646c0baa3e0cdba239cc9fd8b4acf60ca336f84`](https://github.com/wso2/identity-apps/commit/d646c0baa3e0cdba239cc9fd8b4acf60ca336f84)]:
  - @wso2is/admin.core.v1@2.24.6
  - @wso2is/admin.extensions.v1@2.22.1
  - @wso2is/form@2.1.1
  - @wso2is/i18n@2.5.18
  - @wso2is/admin.claims.v1@2.20.113
  - @wso2is/admin.server-configurations.v1@2.21.55
  - @wso2is/admin.users.v1@2.20.113
  - @wso2is/admin.userstores.v1@2.20.113
  - @wso2is/admin.validation.v1@2.20.113

## 2.20.112

### Patch Changes

- Updated dependencies [[`00ee3fbc87f646c936fcda1534d75f9359ad03db`](https://github.com/wso2/identity-apps/commit/00ee3fbc87f646c936fcda1534d75f9359ad03db), [`00ee3fbc87f646c936fcda1534d75f9359ad03db`](https://github.com/wso2/identity-apps/commit/00ee3fbc87f646c936fcda1534d75f9359ad03db), [`00ee3fbc87f646c936fcda1534d75f9359ad03db`](https://github.com/wso2/identity-apps/commit/00ee3fbc87f646c936fcda1534d75f9359ad03db), [`48e1d0d66298fe8cd0ae822d5dc85abfc64cb610`](https://github.com/wso2/identity-apps/commit/48e1d0d66298fe8cd0ae822d5dc85abfc64cb610)]:
  - @wso2is/admin.extensions.v1@2.22.0
  - @wso2is/admin.core.v1@2.24.5
  - @wso2is/i18n@2.5.17
  - @wso2is/react-components@2.4.0
  - @wso2is/form@2.1.0
  - @wso2is/admin.claims.v1@2.20.112
  - @wso2is/admin.server-configurations.v1@2.21.54
  - @wso2is/admin.users.v1@2.20.112
  - @wso2is/admin.userstores.v1@2.20.112
  - @wso2is/admin.validation.v1@2.20.112
  - @wso2is/dynamic-forms@2.0.93

## 2.20.111

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.24.4
  - @wso2is/admin.extensions.v1@2.21.81
  - @wso2is/admin.users.v1@2.20.111
  - @wso2is/admin.validation.v1@2.20.111
  - @wso2is/admin.claims.v1@2.20.111
  - @wso2is/admin.server-configurations.v1@2.21.53
  - @wso2is/admin.userstores.v1@2.20.111

## 2.20.110

### Patch Changes

- Updated dependencies [[`19af0c45fd8fb2c5255b3486ef192710851d11a7`](https://github.com/wso2/identity-apps/commit/19af0c45fd8fb2c5255b3486ef192710851d11a7), [`6da9bb307f8b0168777a7d8ea44f67619c99d493`](https://github.com/wso2/identity-apps/commit/6da9bb307f8b0168777a7d8ea44f67619c99d493)]:
  - @wso2is/admin.extensions.v1@2.21.80
  - @wso2is/react-components@2.3.1
  - @wso2is/admin.core.v1@2.24.3
  - @wso2is/admin.claims.v1@2.20.110
  - @wso2is/admin.server-configurations.v1@2.21.52
  - @wso2is/admin.users.v1@2.20.110
  - @wso2is/admin.userstores.v1@2.20.110
  - @wso2is/admin.validation.v1@2.20.110
  - @wso2is/dynamic-forms@2.0.92
  - @wso2is/form@2.0.93

## 2.20.109

### Patch Changes

- Updated dependencies [[`21b2c8b62090ab72135c91a531af8d34af1d8101`](https://github.com/wso2/identity-apps/commit/21b2c8b62090ab72135c91a531af8d34af1d8101)]:
  - @wso2is/admin.core.v1@2.24.2
  - @wso2is/admin.claims.v1@2.20.109
  - @wso2is/admin.extensions.v1@2.21.79
  - @wso2is/admin.server-configurations.v1@2.21.51
  - @wso2is/admin.users.v1@2.20.109
  - @wso2is/admin.userstores.v1@2.20.109
  - @wso2is/admin.validation.v1@2.20.109

## 2.20.108

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.24.1
  - @wso2is/admin.extensions.v1@2.21.78
  - @wso2is/admin.users.v1@2.20.108
  - @wso2is/admin.validation.v1@2.20.108
  - @wso2is/admin.claims.v1@2.20.108
  - @wso2is/admin.server-configurations.v1@2.21.50
  - @wso2is/admin.userstores.v1@2.20.108

## 2.20.107

### Patch Changes

- Updated dependencies [[`dc9ac2782b9faa497d06d376c1e1fcf63168ee85`](https://github.com/wso2/identity-apps/commit/dc9ac2782b9faa497d06d376c1e1fcf63168ee85)]:
  - @wso2is/react-components@2.3.0
  - @wso2is/admin.core.v1@2.24.0
  - @wso2is/i18n@2.5.16
  - @wso2is/admin.extensions.v1@2.21.77
  - @wso2is/admin.users.v1@2.20.107
  - @wso2is/admin.validation.v1@2.20.107
  - @wso2is/admin.claims.v1@2.20.107
  - @wso2is/admin.server-configurations.v1@2.21.49
  - @wso2is/admin.userstores.v1@2.20.107
  - @wso2is/dynamic-forms@2.0.91
  - @wso2is/form@2.0.92

## 2.20.106

### Patch Changes

- Updated dependencies [[`8d2e9fced7e60158fb1fcdc35ab09bf93271d3e6`](https://github.com/wso2/identity-apps/commit/8d2e9fced7e60158fb1fcdc35ab09bf93271d3e6)]:
  - @wso2is/react-components@2.2.32
  - @wso2is/admin.claims.v1@2.20.106
  - @wso2is/admin.core.v1@2.23.36
  - @wso2is/admin.extensions.v1@2.21.76
  - @wso2is/admin.server-configurations.v1@2.21.48
  - @wso2is/admin.users.v1@2.20.106
  - @wso2is/admin.userstores.v1@2.20.106
  - @wso2is/admin.validation.v1@2.20.106
  - @wso2is/dynamic-forms@2.0.90
  - @wso2is/form@2.0.91

## 2.20.105

### Patch Changes

- Updated dependencies [[`f814c6b981e11bbc2c98b04f8a123b54d087b82c`](https://github.com/wso2/identity-apps/commit/f814c6b981e11bbc2c98b04f8a123b54d087b82c)]:
  - @wso2is/admin.extensions.v1@2.21.75
  - @wso2is/admin.claims.v1@2.20.105
  - @wso2is/admin.core.v1@2.23.35
  - @wso2is/admin.server-configurations.v1@2.21.47
  - @wso2is/admin.users.v1@2.20.105
  - @wso2is/admin.userstores.v1@2.20.105
  - @wso2is/admin.validation.v1@2.20.105

## 2.20.104

### Patch Changes

- [#6707](https://github.com/wso2/identity-apps/pull/6707) [`64d1d40cf664987e22e18a3cd7983a5e845829f3`](https://github.com/wso2/identity-apps/commit/64d1d40cf664987e22e18a3cd7983a5e845829f3) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Add missing learn more doc links

- Updated dependencies [[`64d1d40cf664987e22e18a3cd7983a5e845829f3`](https://github.com/wso2/identity-apps/commit/64d1d40cf664987e22e18a3cd7983a5e845829f3)]:
  - @wso2is/admin.extensions.v1@2.21.74
  - @wso2is/admin.claims.v1@2.20.104
  - @wso2is/react-components@2.2.31
  - @wso2is/admin.users.v1@2.20.104
  - @wso2is/admin.core.v1@2.23.34
  - @wso2is/admin.validation.v1@2.20.104
  - @wso2is/admin.server-configurations.v1@2.21.46
  - @wso2is/admin.userstores.v1@2.20.104
  - @wso2is/dynamic-forms@2.0.89
  - @wso2is/form@2.0.90

## 2.20.103

### Patch Changes

- Updated dependencies [[`b073a12775ff5acf9b2d8247e2e1b5d7bff24fd2`](https://github.com/wso2/identity-apps/commit/b073a12775ff5acf9b2d8247e2e1b5d7bff24fd2)]:
  - @wso2is/admin.extensions.v1@2.21.73
  - @wso2is/admin.claims.v1@2.20.103
  - @wso2is/admin.core.v1@2.23.33
  - @wso2is/admin.server-configurations.v1@2.21.45
  - @wso2is/admin.users.v1@2.20.103
  - @wso2is/admin.userstores.v1@2.20.103
  - @wso2is/admin.validation.v1@2.20.103

## 2.20.102

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.23.32
  - @wso2is/admin.extensions.v1@2.21.72
  - @wso2is/admin.claims.v1@2.20.102
  - @wso2is/admin.server-configurations.v1@2.21.44
  - @wso2is/admin.users.v1@2.20.102
  - @wso2is/admin.userstores.v1@2.20.102
  - @wso2is/admin.validation.v1@2.20.102

## 2.20.101

### Patch Changes

- [#6715](https://github.com/wso2/identity-apps/pull/6715) [`afeb344ddbc6a674f342893b3f8135977e52a468`](https://github.com/wso2/identity-apps/commit/afeb344ddbc6a674f342893b3f8135977e52a468) Thanks [@ashanthamara](https://github.com/ashanthamara)! - Bump oxygen ui version

- Updated dependencies [[`afeb344ddbc6a674f342893b3f8135977e52a468`](https://github.com/wso2/identity-apps/commit/afeb344ddbc6a674f342893b3f8135977e52a468)]:
  - @wso2is/admin.server-configurations.v1@2.21.43
  - @wso2is/admin.extensions.v1@2.21.71
  - @wso2is/admin.userstores.v1@2.20.101
  - @wso2is/admin.validation.v1@2.20.101
  - @wso2is/admin.claims.v1@2.20.101
  - @wso2is/react-components@2.2.30
  - @wso2is/admin.users.v1@2.20.101
  - @wso2is/admin.core.v1@2.23.31
  - @wso2is/dynamic-forms@2.0.88
  - @wso2is/form@2.0.89

## 2.20.100

### Patch Changes

- Updated dependencies [[`3533ef2c2cc693af44884f32e42e506d462704aa`](https://github.com/wso2/identity-apps/commit/3533ef2c2cc693af44884f32e42e506d462704aa)]:
  - @wso2is/admin.extensions.v1@2.21.70
  - @wso2is/admin.claims.v1@2.20.100
  - @wso2is/admin.core.v1@2.23.30
  - @wso2is/admin.server-configurations.v1@2.21.42
  - @wso2is/admin.users.v1@2.20.100
  - @wso2is/admin.userstores.v1@2.20.100
  - @wso2is/admin.validation.v1@2.20.100

## 2.20.99

### Patch Changes

- Updated dependencies [[`1f7f75c007d4c8c562c0d72d29db6760f20a15e6`](https://github.com/wso2/identity-apps/commit/1f7f75c007d4c8c562c0d72d29db6760f20a15e6)]:
  - @wso2is/admin.extensions.v1@2.21.69
  - @wso2is/admin.core.v1@2.23.29
  - @wso2is/admin.claims.v1@2.20.99
  - @wso2is/admin.server-configurations.v1@2.21.41
  - @wso2is/admin.users.v1@2.20.99
  - @wso2is/admin.userstores.v1@2.20.99
  - @wso2is/admin.validation.v1@2.20.99

## 2.20.98

### Patch Changes

- Updated dependencies [[`198c2432e6eacdc2bcf1bb9e7432ea7d700f7534`](https://github.com/wso2/identity-apps/commit/198c2432e6eacdc2bcf1bb9e7432ea7d700f7534)]:
  - @wso2is/react-components@2.2.29
  - @wso2is/admin.core.v1@2.23.28
  - @wso2is/admin.claims.v1@2.20.98
  - @wso2is/admin.extensions.v1@2.21.68
  - @wso2is/admin.server-configurations.v1@2.21.40
  - @wso2is/admin.users.v1@2.20.98
  - @wso2is/admin.userstores.v1@2.20.98
  - @wso2is/admin.validation.v1@2.20.98
  - @wso2is/dynamic-forms@2.0.87
  - @wso2is/form@2.0.88

## 2.20.97

### Patch Changes

- Updated dependencies [[`51f97383095dd3c797c596bb67027a35b92b15cf`](https://github.com/wso2/identity-apps/commit/51f97383095dd3c797c596bb67027a35b92b15cf)]:
  - @wso2is/admin.extensions.v1@2.21.67
  - @wso2is/admin.core.v1@2.23.27
  - @wso2is/admin.claims.v1@2.20.97
  - @wso2is/admin.server-configurations.v1@2.21.39
  - @wso2is/admin.users.v1@2.20.97
  - @wso2is/admin.userstores.v1@2.20.97
  - @wso2is/admin.validation.v1@2.20.97

## 2.20.96

### Patch Changes

- Updated dependencies [[`40fee44a8d9ca90909c0470fe1b38b8a919318c5`](https://github.com/wso2/identity-apps/commit/40fee44a8d9ca90909c0470fe1b38b8a919318c5)]:
  - @wso2is/admin.extensions.v1@2.21.66
  - @wso2is/admin.core.v1@2.23.26
  - @wso2is/admin.server-configurations.v1@2.21.38
  - @wso2is/admin.users.v1@2.20.96
  - @wso2is/admin.claims.v1@2.20.96
  - @wso2is/admin.userstores.v1@2.20.96
  - @wso2is/admin.validation.v1@2.20.96

## 2.20.95

### Patch Changes

- [#6689](https://github.com/wso2/identity-apps/pull/6689) [`8a642b219422f09a4be1d105bcf8521cd7957128`](https://github.com/wso2/identity-apps/commit/8a642b219422f09a4be1d105bcf8521cd7957128) Thanks [@NipuniBhagya](https://github.com/NipuniBhagya)! - Bump React SDK version

- Updated dependencies [[`d9615827f6e7c2f087c1debdb377e02e66ac4e62`](https://github.com/wso2/identity-apps/commit/d9615827f6e7c2f087c1debdb377e02e66ac4e62), [`8a642b219422f09a4be1d105bcf8521cd7957128`](https://github.com/wso2/identity-apps/commit/8a642b219422f09a4be1d105bcf8521cd7957128)]:
  - @wso2is/admin.extensions.v1@2.21.65
  - @wso2is/admin.core.v1@2.23.25
  - @wso2is/theme@2.0.98
  - @wso2is/admin.claims.v1@2.20.95
  - @wso2is/admin.server-configurations.v1@2.21.37
  - @wso2is/admin.users.v1@2.20.95
  - @wso2is/admin.userstores.v1@2.20.95
  - @wso2is/admin.validation.v1@2.20.95
  - @wso2is/react-components@2.2.28
  - @wso2is/dynamic-forms@2.0.86
  - @wso2is/form@2.0.87

## 2.20.94

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.23.24
  - @wso2is/admin.extensions.v1@2.21.64
  - @wso2is/admin.users.v1@2.20.94
  - @wso2is/admin.validation.v1@2.20.94
  - @wso2is/admin.claims.v1@2.20.94
  - @wso2is/admin.server-configurations.v1@2.21.36
  - @wso2is/admin.userstores.v1@2.20.94

## 2.20.93

### Patch Changes

- Updated dependencies [[`d742d26e18b04f96ec63d9bf54361a537402a3dc`](https://github.com/wso2/identity-apps/commit/d742d26e18b04f96ec63d9bf54361a537402a3dc)]:
  - @wso2is/admin.core.v1@2.23.23
  - @wso2is/admin.claims.v1@2.20.93
  - @wso2is/admin.extensions.v1@2.21.63
  - @wso2is/admin.server-configurations.v1@2.21.35
  - @wso2is/admin.users.v1@2.20.93
  - @wso2is/admin.userstores.v1@2.20.93
  - @wso2is/admin.validation.v1@2.20.93

## 2.20.92

### Patch Changes

- Updated dependencies [[`f30d2e0962fb1ee35063f9baf2f80490d6ff62e4`](https://github.com/wso2/identity-apps/commit/f30d2e0962fb1ee35063f9baf2f80490d6ff62e4)]:
  - @wso2is/admin.server-configurations.v1@2.21.34
  - @wso2is/admin.core.v1@2.23.22
  - @wso2is/admin.claims.v1@2.20.92
  - @wso2is/admin.extensions.v1@2.21.62
  - @wso2is/admin.users.v1@2.20.92
  - @wso2is/admin.validation.v1@2.20.92
  - @wso2is/admin.userstores.v1@2.20.92

## 2.20.91

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.23.21
  - @wso2is/admin.extensions.v1@2.21.61
  - @wso2is/admin.claims.v1@2.20.91
  - @wso2is/admin.server-configurations.v1@2.21.33
  - @wso2is/admin.users.v1@2.20.91
  - @wso2is/admin.userstores.v1@2.20.91
  - @wso2is/admin.validation.v1@2.20.91

## 2.20.90

### Patch Changes

- Updated dependencies [[`6cea776ef17bfc5ffce4590bb2785153408528b1`](https://github.com/wso2/identity-apps/commit/6cea776ef17bfc5ffce4590bb2785153408528b1)]:
  - @wso2is/admin.extensions.v1@2.21.60
  - @wso2is/admin.claims.v1@2.20.90
  - @wso2is/admin.core.v1@2.23.20
  - @wso2is/admin.server-configurations.v1@2.21.32
  - @wso2is/admin.users.v1@2.20.90
  - @wso2is/admin.userstores.v1@2.20.90
  - @wso2is/admin.validation.v1@2.20.90

## 2.20.89

### Patch Changes

- [#6676](https://github.com/wso2/identity-apps/pull/6676) [`43c13ae8c8067f87b65c95f8ec8416cd297024da`](https://github.com/wso2/identity-apps/commit/43c13ae8c8067f87b65c95f8ec8416cd297024da) Thanks [@Achintha444](https://github.com/Achintha444)! - Update oxygen-ui to `1.13.3`

- Updated dependencies [[`43c13ae8c8067f87b65c95f8ec8416cd297024da`](https://github.com/wso2/identity-apps/commit/43c13ae8c8067f87b65c95f8ec8416cd297024da)]:
  - @wso2is/admin.server-configurations.v1@2.21.31
  - @wso2is/admin.extensions.v1@2.21.59
  - @wso2is/admin.userstores.v1@2.20.89
  - @wso2is/admin.validation.v1@2.20.89
  - @wso2is/admin.claims.v1@2.20.89
  - @wso2is/react-components@2.2.27
  - @wso2is/admin.users.v1@2.20.89
  - @wso2is/admin.core.v1@2.23.19
  - @wso2is/access-control@3.0.20
  - @wso2is/dynamic-forms@2.0.85
  - @wso2is/validation@2.0.9
  - @wso2is/forms@2.0.50
  - @wso2is/theme@2.0.97
  - @wso2is/core@2.0.60
  - @wso2is/form@2.0.86
  - @wso2is/i18n@2.5.15

## 2.20.88

### Patch Changes

- Updated dependencies [[`5711502923725307d3c3dfb6e3953e493e9a3ab6`](https://github.com/wso2/identity-apps/commit/5711502923725307d3c3dfb6e3953e493e9a3ab6)]:
  - @wso2is/admin.extensions.v1@2.21.58
  - @wso2is/admin.core.v1@2.23.18
  - @wso2is/admin.claims.v1@2.20.88
  - @wso2is/admin.server-configurations.v1@2.21.30
  - @wso2is/admin.users.v1@2.20.88
  - @wso2is/admin.userstores.v1@2.20.88
  - @wso2is/admin.validation.v1@2.20.88

## 2.20.87

### Patch Changes

- Updated dependencies [[`ee0dc227a7e86ad7356ec222c1284e66d634d935`](https://github.com/wso2/identity-apps/commit/ee0dc227a7e86ad7356ec222c1284e66d634d935), [`ee0dc227a7e86ad7356ec222c1284e66d634d935`](https://github.com/wso2/identity-apps/commit/ee0dc227a7e86ad7356ec222c1284e66d634d935)]:
  - @wso2is/core@2.0.59
  - @wso2is/admin.extensions.v1@2.21.57
  - @wso2is/admin.core.v1@2.23.17
  - @wso2is/admin.claims.v1@2.20.87
  - @wso2is/admin.server-configurations.v1@2.21.29
  - @wso2is/admin.users.v1@2.20.87
  - @wso2is/admin.userstores.v1@2.20.87
  - @wso2is/admin.validation.v1@2.20.87
  - @wso2is/access-control@3.0.19
  - @wso2is/dynamic-forms@2.0.84
  - @wso2is/form@2.0.85
  - @wso2is/forms@2.0.49
  - @wso2is/i18n@2.5.14
  - @wso2is/react-components@2.2.26

## 2.20.86

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.23.16
  - @wso2is/admin.extensions.v1@2.21.56
  - @wso2is/admin.claims.v1@2.20.86
  - @wso2is/admin.server-configurations.v1@2.21.28
  - @wso2is/admin.users.v1@2.20.86
  - @wso2is/admin.userstores.v1@2.20.86
  - @wso2is/admin.validation.v1@2.20.86

## 2.20.85

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.23.15
  - @wso2is/admin.extensions.v1@2.21.55
  - @wso2is/admin.claims.v1@2.20.85
  - @wso2is/admin.server-configurations.v1@2.21.27
  - @wso2is/admin.users.v1@2.20.85
  - @wso2is/admin.userstores.v1@2.20.85
  - @wso2is/admin.validation.v1@2.20.85

## 2.20.84

### Patch Changes

- Updated dependencies [[`bb65dfe1d4c9f1c4d873f0edc58f05f903aa443d`](https://github.com/wso2/identity-apps/commit/bb65dfe1d4c9f1c4d873f0edc58f05f903aa443d)]:
  - @wso2is/admin.users.v1@2.20.84
  - @wso2is/admin.core.v1@2.23.14
  - @wso2is/admin.extensions.v1@2.21.54
  - @wso2is/admin.claims.v1@2.20.84
  - @wso2is/admin.server-configurations.v1@2.21.26
  - @wso2is/admin.validation.v1@2.20.84
  - @wso2is/admin.userstores.v1@2.20.84

## 2.20.83

### Patch Changes

- [#6651](https://github.com/wso2/identity-apps/pull/6651) [`6bdf8d9c726e3ee2bf575af014098ee5768ee672`](https://github.com/wso2/identity-apps/commit/6bdf8d9c726e3ee2bf575af014098ee5768ee672) Thanks [@Achintha444](https://github.com/Achintha444)! - Update the oxygen version to 1.13.2

- Updated dependencies [[`6bdf8d9c726e3ee2bf575af014098ee5768ee672`](https://github.com/wso2/identity-apps/commit/6bdf8d9c726e3ee2bf575af014098ee5768ee672)]:
  - @wso2is/admin.server-configurations.v1@2.21.25
  - @wso2is/admin.extensions.v1@2.21.53
  - @wso2is/admin.userstores.v1@2.20.83
  - @wso2is/admin.validation.v1@2.20.83
  - @wso2is/admin.claims.v1@2.20.83
  - @wso2is/react-components@2.2.25
  - @wso2is/admin.users.v1@2.20.83
  - @wso2is/admin.core.v1@2.23.13
  - @wso2is/access-control@3.0.18
  - @wso2is/dynamic-forms@2.0.83
  - @wso2is/validation@2.0.8
  - @wso2is/forms@2.0.48
  - @wso2is/theme@2.0.96
  - @wso2is/core@2.0.58
  - @wso2is/form@2.0.84
  - @wso2is/i18n@2.5.13

## 2.20.82

### Patch Changes

- Updated dependencies [[`6eea3816bd7cabfbf2137a9a8390ef72d8fe7b9d`](https://github.com/wso2/identity-apps/commit/6eea3816bd7cabfbf2137a9a8390ef72d8fe7b9d)]:
  - @wso2is/admin.extensions.v1@2.21.52
  - @wso2is/admin.core.v1@2.23.12
  - @wso2is/admin.users.v1@2.20.82
  - @wso2is/admin.validation.v1@2.20.82
  - @wso2is/admin.claims.v1@2.20.82
  - @wso2is/admin.server-configurations.v1@2.21.24
  - @wso2is/admin.userstores.v1@2.20.82

## 2.20.81

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.23.11
  - @wso2is/admin.extensions.v1@2.21.51
  - @wso2is/admin.claims.v1@2.20.81
  - @wso2is/admin.server-configurations.v1@2.21.23
  - @wso2is/admin.users.v1@2.20.81
  - @wso2is/admin.userstores.v1@2.20.81
  - @wso2is/admin.validation.v1@2.20.81

## 2.20.80

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.23.10
  - @wso2is/admin.extensions.v1@2.21.50
  - @wso2is/admin.claims.v1@2.20.80
  - @wso2is/admin.server-configurations.v1@2.21.22
  - @wso2is/admin.users.v1@2.20.80
  - @wso2is/admin.userstores.v1@2.20.80
  - @wso2is/admin.validation.v1@2.20.80

## 2.20.79

### Patch Changes

- Updated dependencies [[`9f8577942314da8308aeae398f6d7d0eaf1b93ed`](https://github.com/wso2/identity-apps/commit/9f8577942314da8308aeae398f6d7d0eaf1b93ed), [`196e3426e7f99b6741e5aada839d2ee3000f005a`](https://github.com/wso2/identity-apps/commit/196e3426e7f99b6741e5aada839d2ee3000f005a)]:
  - @wso2is/i18n@2.5.12
  - @wso2is/theme@2.0.95
  - @wso2is/admin.core.v1@2.23.9
  - @wso2is/admin.extensions.v1@2.21.49
  - @wso2is/admin.claims.v1@2.20.79
  - @wso2is/admin.server-configurations.v1@2.21.21
  - @wso2is/admin.users.v1@2.20.79
  - @wso2is/admin.userstores.v1@2.20.79
  - @wso2is/admin.validation.v1@2.20.79
  - @wso2is/react-components@2.2.24
  - @wso2is/dynamic-forms@2.0.82
  - @wso2is/form@2.0.83

## 2.20.78

### Patch Changes

- [#6635](https://github.com/wso2/identity-apps/pull/6635) [`411658f1efc46cf71ea40b6bae511f42891c7a43`](https://github.com/wso2/identity-apps/commit/411658f1efc46cf71ea40b6bae511f42891c7a43) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Fix some eslint warnings not being shown in vscode editor

* [#6487](https://github.com/wso2/identity-apps/pull/6487) [`0683e51ac6194dfa54c2a5f508d0a33b487b6ebf`](https://github.com/wso2/identity-apps/commit/0683e51ac6194dfa54c2a5f508d0a33b487b6ebf) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Remove unnecessary legacy mode configs and its usage

* Updated dependencies [[`411658f1efc46cf71ea40b6bae511f42891c7a43`](https://github.com/wso2/identity-apps/commit/411658f1efc46cf71ea40b6bae511f42891c7a43), [`0683e51ac6194dfa54c2a5f508d0a33b487b6ebf`](https://github.com/wso2/identity-apps/commit/0683e51ac6194dfa54c2a5f508d0a33b487b6ebf)]:
  - @wso2is/admin.server-configurations.v1@2.21.20
  - @wso2is/admin.extensions.v1@2.21.48
  - @wso2is/admin.userstores.v1@2.20.78
  - @wso2is/admin.validation.v1@2.20.78
  - @wso2is/admin.claims.v1@2.20.78
  - @wso2is/react-components@2.2.23
  - @wso2is/admin.users.v1@2.20.78
  - @wso2is/admin.core.v1@2.23.8
  - @wso2is/access-control@3.0.17
  - @wso2is/dynamic-forms@2.0.81
  - @wso2is/validation@2.0.7
  - @wso2is/forms@2.0.47
  - @wso2is/theme@2.0.94
  - @wso2is/core@2.0.57
  - @wso2is/form@2.0.82
  - @wso2is/i18n@2.5.11

## 2.20.77

### Patch Changes

- [#6632](https://github.com/wso2/identity-apps/pull/6632) [`9ad69fa0a41cc3e6ecbfbe26ecdb7f615242ef8a`](https://github.com/wso2/identity-apps/commit/9ad69fa0a41cc3e6ecbfbe26ecdb7f615242ef8a) Thanks [@Achintha444](https://github.com/Achintha444)! - Update the oxygen version to `1.13.1` to fix the issue in the design of the default Chip design.

- Updated dependencies [[`9ad69fa0a41cc3e6ecbfbe26ecdb7f615242ef8a`](https://github.com/wso2/identity-apps/commit/9ad69fa0a41cc3e6ecbfbe26ecdb7f615242ef8a)]:
  - @wso2is/admin.server-configurations.v1@2.21.19
  - @wso2is/admin.extensions.v1@2.21.47
  - @wso2is/admin.userstores.v1@2.20.77
  - @wso2is/admin.validation.v1@2.20.77
  - @wso2is/admin.claims.v1@2.20.77
  - @wso2is/react-components@2.2.22
  - @wso2is/admin.users.v1@2.20.77
  - @wso2is/admin.core.v1@2.23.7
  - @wso2is/access-control@3.0.16
  - @wso2is/dynamic-forms@2.0.80
  - @wso2is/forms@2.0.46
  - @wso2is/theme@2.0.93
  - @wso2is/core@2.0.56
  - @wso2is/form@2.0.81
  - @wso2is/i18n@2.5.10

## 2.20.76

### Patch Changes

- Updated dependencies [[`7071e4f719bbd10ae62f7bfc18fc12e6d9127bc3`](https://github.com/wso2/identity-apps/commit/7071e4f719bbd10ae62f7bfc18fc12e6d9127bc3)]:
  - @wso2is/admin.server-configurations.v1@2.21.18
  - @wso2is/admin.core.v1@2.23.6
  - @wso2is/i18n@2.5.9
  - @wso2is/admin.claims.v1@2.20.76
  - @wso2is/admin.extensions.v1@2.21.46
  - @wso2is/admin.users.v1@2.20.76
  - @wso2is/admin.validation.v1@2.20.76
  - @wso2is/admin.userstores.v1@2.20.76

## 2.20.75

### Patch Changes

- Updated dependencies [[`98ae1e51e5e4c1bbaf52ac814af1da1722efb596`](https://github.com/wso2/identity-apps/commit/98ae1e51e5e4c1bbaf52ac814af1da1722efb596)]:
  - @wso2is/theme@2.0.92
  - @wso2is/admin.core.v1@2.23.5
  - @wso2is/admin.extensions.v1@2.21.45
  - @wso2is/admin.claims.v1@2.20.75
  - @wso2is/admin.server-configurations.v1@2.21.17
  - @wso2is/admin.users.v1@2.20.75
  - @wso2is/admin.userstores.v1@2.20.75
  - @wso2is/admin.validation.v1@2.20.75
  - @wso2is/react-components@2.2.21
  - @wso2is/dynamic-forms@2.0.79
  - @wso2is/form@2.0.80

## 2.20.74

### Patch Changes

- Updated dependencies [[`6b0c7f6a7398b12f933ba753cf1f69ff4eabf853`](https://github.com/wso2/identity-apps/commit/6b0c7f6a7398b12f933ba753cf1f69ff4eabf853)]:
  - @wso2is/admin.server-configurations.v1@2.21.16
  - @wso2is/admin.core.v1@2.23.4
  - @wso2is/admin.extensions.v1@2.21.44
  - @wso2is/admin.claims.v1@2.20.74
  - @wso2is/admin.users.v1@2.20.74
  - @wso2is/admin.validation.v1@2.20.74
  - @wso2is/admin.userstores.v1@2.20.74

## 2.20.73

### Patch Changes

- Updated dependencies [[`0981cd4b6901ae53119de1bd63f36fba79ebd533`](https://github.com/wso2/identity-apps/commit/0981cd4b6901ae53119de1bd63f36fba79ebd533)]:
  - @wso2is/i18n@2.5.8
  - @wso2is/admin.core.v1@2.23.3
  - @wso2is/admin.extensions.v1@2.21.43
  - @wso2is/admin.claims.v1@2.20.73
  - @wso2is/admin.server-configurations.v1@2.21.15
  - @wso2is/admin.users.v1@2.20.73
  - @wso2is/admin.userstores.v1@2.20.73
  - @wso2is/admin.validation.v1@2.20.73

## 2.20.72

### Patch Changes

- [#6617](https://github.com/wso2/identity-apps/pull/6617) [`7e3bfd46f7a76dc74727dfe23ebbca66675dff85`](https://github.com/wso2/identity-apps/commit/7e3bfd46f7a76dc74727dfe23ebbca66675dff85) Thanks [@Achintha444](https://github.com/Achintha444)! - update the design of the Chip component

- Updated dependencies [[`7e3bfd46f7a76dc74727dfe23ebbca66675dff85`](https://github.com/wso2/identity-apps/commit/7e3bfd46f7a76dc74727dfe23ebbca66675dff85)]:
  - @wso2is/admin.server-configurations.v1@2.21.14
  - @wso2is/admin.extensions.v1@2.21.42
  - @wso2is/admin.userstores.v1@2.20.72
  - @wso2is/admin.validation.v1@2.20.72
  - @wso2is/admin.claims.v1@2.20.72
  - @wso2is/react-components@2.2.20
  - @wso2is/admin.users.v1@2.20.72
  - @wso2is/admin.core.v1@2.23.2
  - @wso2is/access-control@3.0.15
  - @wso2is/dynamic-forms@2.0.78
  - @wso2is/forms@2.0.45
  - @wso2is/theme@2.0.91
  - @wso2is/core@2.0.55
  - @wso2is/form@2.0.79
  - @wso2is/i18n@2.5.7

## 2.20.71

### Patch Changes

- [#6616](https://github.com/wso2/identity-apps/pull/6616) [`768bb7367149129d198d65d69f07e6f97a6a2ed7`](https://github.com/wso2/identity-apps/commit/768bb7367149129d198d65d69f07e6f97a6a2ed7) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Upgrade asgardeo react sdk version

- Updated dependencies [[`768bb7367149129d198d65d69f07e6f97a6a2ed7`](https://github.com/wso2/identity-apps/commit/768bb7367149129d198d65d69f07e6f97a6a2ed7)]:
  - @wso2is/admin.server-configurations.v1@2.21.13
  - @wso2is/admin.extensions.v1@2.21.41
  - @wso2is/admin.userstores.v1@2.20.71
  - @wso2is/admin.validation.v1@2.20.71
  - @wso2is/admin.claims.v1@2.20.71
  - @wso2is/admin.users.v1@2.20.71
  - @wso2is/admin.core.v1@2.23.1
  - @wso2is/core@2.0.54
  - @wso2is/access-control@3.0.14
  - @wso2is/dynamic-forms@2.0.77
  - @wso2is/form@2.0.78
  - @wso2is/forms@2.0.44
  - @wso2is/i18n@2.5.6
  - @wso2is/react-components@2.2.19

## 2.20.70

### Patch Changes

- Updated dependencies [[`5fc75427e1f0533085be5eea41f5eb1ada894b67`](https://github.com/wso2/identity-apps/commit/5fc75427e1f0533085be5eea41f5eb1ada894b67)]:
  - @wso2is/admin.core.v1@2.23.0
  - @wso2is/admin.claims.v1@2.20.70
  - @wso2is/admin.extensions.v1@2.21.40
  - @wso2is/admin.server-configurations.v1@2.21.12
  - @wso2is/admin.users.v1@2.20.70
  - @wso2is/admin.userstores.v1@2.20.70
  - @wso2is/admin.validation.v1@2.20.70

## 2.20.69

### Patch Changes

- [#6608](https://github.com/wso2/identity-apps/pull/6608) [`5d49c2defe346f4e2a4391f20689f5039d9b6066`](https://github.com/wso2/identity-apps/commit/5d49c2defe346f4e2a4391f20689f5039d9b6066) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Update asgardeo react sdk version

- Updated dependencies [[`5d49c2defe346f4e2a4391f20689f5039d9b6066`](https://github.com/wso2/identity-apps/commit/5d49c2defe346f4e2a4391f20689f5039d9b6066)]:
  - @wso2is/admin.server-configurations.v1@2.21.11
  - @wso2is/admin.extensions.v1@2.21.39
  - @wso2is/admin.userstores.v1@2.20.69
  - @wso2is/admin.validation.v1@2.20.69
  - @wso2is/admin.claims.v1@2.20.69
  - @wso2is/admin.users.v1@2.20.69
  - @wso2is/admin.core.v1@2.22.11
  - @wso2is/core@2.0.53
  - @wso2is/access-control@3.0.13
  - @wso2is/dynamic-forms@2.0.76
  - @wso2is/form@2.0.77
  - @wso2is/forms@2.0.43
  - @wso2is/i18n@2.5.5
  - @wso2is/react-components@2.2.18

## 2.20.68

### Patch Changes

- Updated dependencies [[`91db151942242a5829066d4b1d42cf8ce4feafe9`](https://github.com/wso2/identity-apps/commit/91db151942242a5829066d4b1d42cf8ce4feafe9)]:
  - @wso2is/i18n@2.5.4
  - @wso2is/admin.core.v1@2.22.10
  - @wso2is/admin.extensions.v1@2.21.38
  - @wso2is/admin.claims.v1@2.20.68
  - @wso2is/admin.server-configurations.v1@2.21.10
  - @wso2is/admin.users.v1@2.20.68
  - @wso2is/admin.userstores.v1@2.20.68
  - @wso2is/admin.validation.v1@2.20.68

## 2.20.67

### Patch Changes

- Updated dependencies [[`c958ec82e451e0b7b30eb6fa2a25de59abefe31e`](https://github.com/wso2/identity-apps/commit/c958ec82e451e0b7b30eb6fa2a25de59abefe31e)]:
  - @wso2is/admin.extensions.v1@2.21.37
  - @wso2is/admin.claims.v1@2.20.67
  - @wso2is/admin.core.v1@2.22.9
  - @wso2is/admin.server-configurations.v1@2.21.9
  - @wso2is/admin.users.v1@2.20.67
  - @wso2is/admin.userstores.v1@2.20.67
  - @wso2is/admin.validation.v1@2.20.67

## 2.20.66

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.22.8
  - @wso2is/admin.extensions.v1@2.21.36
  - @wso2is/admin.claims.v1@2.20.66
  - @wso2is/admin.server-configurations.v1@2.21.8
  - @wso2is/admin.users.v1@2.20.66
  - @wso2is/admin.userstores.v1@2.20.66
  - @wso2is/admin.validation.v1@2.20.66

## 2.20.65

### Patch Changes

- Updated dependencies [[`898d86fa22f8819db0961c6de429484c097bb3ab`](https://github.com/wso2/identity-apps/commit/898d86fa22f8819db0961c6de429484c097bb3ab)]:
  - @wso2is/admin.extensions.v1@2.21.35
  - @wso2is/react-components@2.2.17
  - @wso2is/admin.core.v1@2.22.7
  - @wso2is/core@2.0.52
  - @wso2is/admin.server-configurations.v1@2.21.7
  - @wso2is/admin.users.v1@2.20.65
  - @wso2is/admin.claims.v1@2.20.65
  - @wso2is/admin.userstores.v1@2.20.65
  - @wso2is/admin.validation.v1@2.20.65
  - @wso2is/dynamic-forms@2.0.75
  - @wso2is/form@2.0.76
  - @wso2is/access-control@3.0.12
  - @wso2is/forms@2.0.42
  - @wso2is/i18n@2.5.3

## 2.20.64

### Patch Changes

- Updated dependencies [[`e5b95f9ed5ab1c50c8339364f15dfab1eb0ee27d`](https://github.com/wso2/identity-apps/commit/e5b95f9ed5ab1c50c8339364f15dfab1eb0ee27d)]:
  - @wso2is/i18n@2.5.2
  - @wso2is/admin.claims.v1@2.20.64
  - @wso2is/admin.core.v1@2.22.6
  - @wso2is/admin.extensions.v1@2.21.34
  - @wso2is/admin.server-configurations.v1@2.21.6
  - @wso2is/admin.users.v1@2.20.64
  - @wso2is/admin.userstores.v1@2.20.64
  - @wso2is/admin.validation.v1@2.20.64

## 2.20.63

### Patch Changes

- Updated dependencies [[`b0e396cc7b02051c9191337dc207a851d1aea360`](https://github.com/wso2/identity-apps/commit/b0e396cc7b02051c9191337dc207a851d1aea360)]:
  - @wso2is/theme@2.0.90
  - @wso2is/admin.core.v1@2.22.5
  - @wso2is/admin.extensions.v1@2.21.33
  - @wso2is/admin.claims.v1@2.20.63
  - @wso2is/admin.server-configurations.v1@2.21.5
  - @wso2is/admin.users.v1@2.20.63
  - @wso2is/admin.userstores.v1@2.20.63
  - @wso2is/admin.validation.v1@2.20.63
  - @wso2is/react-components@2.2.16
  - @wso2is/dynamic-forms@2.0.74
  - @wso2is/form@2.0.75

## 2.20.62

### Patch Changes

- Updated dependencies [[`2cb42f81fd5acddb6dcb534183f6c0332ec53bff`](https://github.com/wso2/identity-apps/commit/2cb42f81fd5acddb6dcb534183f6c0332ec53bff)]:
  - @wso2is/admin.core.v1@2.22.4
  - @wso2is/admin.claims.v1@2.20.62
  - @wso2is/admin.extensions.v1@2.21.32
  - @wso2is/admin.server-configurations.v1@2.21.4
  - @wso2is/admin.users.v1@2.20.62
  - @wso2is/admin.userstores.v1@2.20.62
  - @wso2is/admin.validation.v1@2.20.62

## 2.20.61

### Patch Changes

- Updated dependencies [[`6500ca1be1c4bbc939c7a0024b80f2aa5be123f1`](https://github.com/wso2/identity-apps/commit/6500ca1be1c4bbc939c7a0024b80f2aa5be123f1)]:
  - @wso2is/react-components@2.2.15
  - @wso2is/admin.claims.v1@2.20.61
  - @wso2is/admin.core.v1@2.22.3
  - @wso2is/admin.extensions.v1@2.21.31
  - @wso2is/admin.server-configurations.v1@2.21.3
  - @wso2is/admin.users.v1@2.20.61
  - @wso2is/admin.userstores.v1@2.20.61
  - @wso2is/admin.validation.v1@2.20.61
  - @wso2is/dynamic-forms@2.0.73
  - @wso2is/form@2.0.74

## 2.20.60

### Patch Changes

- Updated dependencies [[`3392011ce0dddf65ac9072a1a153f28c0e7e846f`](https://github.com/wso2/identity-apps/commit/3392011ce0dddf65ac9072a1a153f28c0e7e846f)]:
  - @wso2is/admin.core.v1@2.22.2
  - @wso2is/admin.claims.v1@2.20.60
  - @wso2is/admin.extensions.v1@2.21.30
  - @wso2is/admin.server-configurations.v1@2.21.2
  - @wso2is/admin.users.v1@2.20.60
  - @wso2is/admin.userstores.v1@2.20.60
  - @wso2is/admin.validation.v1@2.20.60

## 2.20.59

### Patch Changes

- Updated dependencies [[`7f50838d255ffeea0d8c65e1a696f6a923738146`](https://github.com/wso2/identity-apps/commit/7f50838d255ffeea0d8c65e1a696f6a923738146)]:
  - @wso2is/react-components@2.2.14
  - @wso2is/i18n@2.5.1
  - @wso2is/admin.core.v1@2.22.1
  - @wso2is/admin.extensions.v1@2.21.29
  - @wso2is/admin.claims.v1@2.20.59
  - @wso2is/admin.server-configurations.v1@2.21.1
  - @wso2is/admin.users.v1@2.20.59
  - @wso2is/admin.userstores.v1@2.20.59
  - @wso2is/admin.validation.v1@2.20.59
  - @wso2is/dynamic-forms@2.0.72
  - @wso2is/form@2.0.73

## 2.20.58

### Patch Changes

- Updated dependencies [[`a7d0c020b04ba382733280407fc202910f4fc8f4`](https://github.com/wso2/identity-apps/commit/a7d0c020b04ba382733280407fc202910f4fc8f4)]:
  - @wso2is/admin.server-configurations.v1@2.21.0
  - @wso2is/admin.core.v1@2.22.0
  - @wso2is/i18n@2.5.0
  - @wso2is/admin.claims.v1@2.20.58
  - @wso2is/admin.extensions.v1@2.21.28
  - @wso2is/admin.users.v1@2.20.58
  - @wso2is/admin.validation.v1@2.20.58
  - @wso2is/admin.userstores.v1@2.20.58

## 2.20.57

### Patch Changes

- Updated dependencies [[`f1d9b7ccbe14f1a42b6d3360da664acf39ba6909`](https://github.com/wso2/identity-apps/commit/f1d9b7ccbe14f1a42b6d3360da664acf39ba6909)]:
  - @wso2is/theme@2.0.89
  - @wso2is/admin.claims.v1@2.20.57
  - @wso2is/admin.extensions.v1@2.21.27
  - @wso2is/admin.server-configurations.v1@2.20.57
  - @wso2is/admin.users.v1@2.20.57
  - @wso2is/admin.userstores.v1@2.20.57
  - @wso2is/admin.validation.v1@2.20.57
  - @wso2is/react-components@2.2.13
  - @wso2is/admin.core.v1@2.21.27
  - @wso2is/dynamic-forms@2.0.71
  - @wso2is/form@2.0.72

## 2.20.56

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.21.26
  - @wso2is/admin.extensions.v1@2.21.26
  - @wso2is/admin.claims.v1@2.20.56
  - @wso2is/admin.server-configurations.v1@2.20.56
  - @wso2is/admin.users.v1@2.20.56
  - @wso2is/admin.userstores.v1@2.20.56
  - @wso2is/admin.validation.v1@2.20.56

## 2.20.55

### Patch Changes

- Updated dependencies [[`82bbbf2303853076342ef80ef7d987bed16df01f`](https://github.com/wso2/identity-apps/commit/82bbbf2303853076342ef80ef7d987bed16df01f)]:
  - @wso2is/admin.core.v1@2.21.25
  - @wso2is/i18n@2.4.8
  - @wso2is/admin.extensions.v1@2.21.25
  - @wso2is/admin.claims.v1@2.20.55
  - @wso2is/admin.server-configurations.v1@2.20.55
  - @wso2is/admin.users.v1@2.20.55
  - @wso2is/admin.userstores.v1@2.20.55
  - @wso2is/admin.validation.v1@2.20.55

## 2.20.54

### Patch Changes

- Updated dependencies [[`1820d54f7dd5fa826c4747964fd2c1af9b7c3d8c`](https://github.com/wso2/identity-apps/commit/1820d54f7dd5fa826c4747964fd2c1af9b7c3d8c)]:
  - @wso2is/admin.core.v1@2.21.24
  - @wso2is/admin.claims.v1@2.20.54
  - @wso2is/admin.extensions.v1@2.21.24
  - @wso2is/admin.server-configurations.v1@2.20.54
  - @wso2is/admin.users.v1@2.20.54
  - @wso2is/admin.userstores.v1@2.20.54
  - @wso2is/admin.validation.v1@2.20.54

## 2.20.53

### Patch Changes

- Updated dependencies [[`a533e58d21d759f0a27d804f17b042a2819a8955`](https://github.com/wso2/identity-apps/commit/a533e58d21d759f0a27d804f17b042a2819a8955)]:
  - @wso2is/admin.extensions.v1@2.21.23
  - @wso2is/i18n@2.4.7
  - @wso2is/admin.core.v1@2.21.23
  - @wso2is/admin.claims.v1@2.20.53
  - @wso2is/admin.server-configurations.v1@2.20.53
  - @wso2is/admin.users.v1@2.20.53
  - @wso2is/admin.userstores.v1@2.20.53
  - @wso2is/admin.validation.v1@2.20.53

## 2.20.52

### Patch Changes

- Updated dependencies [[`1201f1179cda981617c35b6d9839abe768d5a394`](https://github.com/wso2/identity-apps/commit/1201f1179cda981617c35b6d9839abe768d5a394)]:
  - @wso2is/admin.extensions.v1@2.21.22
  - @wso2is/theme@2.0.88
  - @wso2is/admin.core.v1@2.21.22
  - @wso2is/admin.claims.v1@2.20.52
  - @wso2is/admin.server-configurations.v1@2.20.52
  - @wso2is/admin.users.v1@2.20.52
  - @wso2is/admin.userstores.v1@2.20.52
  - @wso2is/admin.validation.v1@2.20.52
  - @wso2is/react-components@2.2.12
  - @wso2is/dynamic-forms@2.0.70
  - @wso2is/form@2.0.71

## 2.20.51

### Patch Changes

- Updated dependencies [[`8fa06039e0791823d9de3c290cb4e93557f77f81`](https://github.com/wso2/identity-apps/commit/8fa06039e0791823d9de3c290cb4e93557f77f81)]:
  - @wso2is/admin.extensions.v1@2.21.21
  - @wso2is/admin.core.v1@2.21.21
  - @wso2is/admin.claims.v1@2.20.51
  - @wso2is/admin.server-configurations.v1@2.20.51
  - @wso2is/admin.users.v1@2.20.51
  - @wso2is/admin.userstores.v1@2.20.51
  - @wso2is/admin.validation.v1@2.20.51

## 2.20.50

### Patch Changes

- Updated dependencies [[`d376f489cceae4ab415dcf6ae1ffd536baa47f9a`](https://github.com/wso2/identity-apps/commit/d376f489cceae4ab415dcf6ae1ffd536baa47f9a)]:
  - @wso2is/admin.extensions.v1@2.21.20
  - @wso2is/admin.claims.v1@2.20.50
  - @wso2is/admin.core.v1@2.21.20
  - @wso2is/admin.server-configurations.v1@2.20.50
  - @wso2is/admin.users.v1@2.20.50
  - @wso2is/admin.userstores.v1@2.20.50
  - @wso2is/admin.validation.v1@2.20.50

## 2.20.49

### Patch Changes

- Updated dependencies [[`8b4b5e35cc4ec7a96f5d68bf2cf65c8400c72b57`](https://github.com/wso2/identity-apps/commit/8b4b5e35cc4ec7a96f5d68bf2cf65c8400c72b57)]:
  - @wso2is/admin.users.v1@2.20.49
  - @wso2is/admin.claims.v1@2.20.49
  - @wso2is/admin.core.v1@2.21.19
  - @wso2is/admin.extensions.v1@2.21.19
  - @wso2is/admin.server-configurations.v1@2.20.49
  - @wso2is/admin.validation.v1@2.20.49
  - @wso2is/admin.userstores.v1@2.20.49

## 2.20.48

### Patch Changes

- Updated dependencies [[`1e079568c0ba1f4e158ec9a666df58c2f7c17d02`](https://github.com/wso2/identity-apps/commit/1e079568c0ba1f4e158ec9a666df58c2f7c17d02)]:
  - @wso2is/admin.extensions.v1@2.21.18
  - @wso2is/admin.core.v1@2.21.18
  - @wso2is/admin.server-configurations.v1@2.20.48
  - @wso2is/admin.users.v1@2.20.48
  - @wso2is/admin.claims.v1@2.20.48
  - @wso2is/admin.userstores.v1@2.20.48
  - @wso2is/admin.validation.v1@2.20.48

## 2.20.47

### Patch Changes

- Updated dependencies [[`c58df1f13afd6ccc28cc129518ac86bab6419744`](https://github.com/wso2/identity-apps/commit/c58df1f13afd6ccc28cc129518ac86bab6419744)]:
  - @wso2is/admin.extensions.v1@2.21.17
  - @wso2is/admin.claims.v1@2.20.47
  - @wso2is/admin.core.v1@2.21.17
  - @wso2is/admin.server-configurations.v1@2.20.47
  - @wso2is/admin.users.v1@2.20.47
  - @wso2is/admin.userstores.v1@2.20.47
  - @wso2is/admin.validation.v1@2.20.47

## 2.20.46

### Patch Changes

- Updated dependencies [[`85600f55bcb1db924b28681c903a4e98b9558116`](https://github.com/wso2/identity-apps/commit/85600f55bcb1db924b28681c903a4e98b9558116)]:
  - @wso2is/react-components@2.2.11
  - @wso2is/access-control@3.0.11
  - @wso2is/dynamic-forms@2.0.69
  - @wso2is/validation@2.0.6
  - @wso2is/forms@2.0.41
  - @wso2is/theme@2.0.87
  - @wso2is/core@2.0.51
  - @wso2is/form@2.0.70
  - @wso2is/i18n@2.4.6
  - @wso2is/admin.claims.v1@2.20.46
  - @wso2is/admin.core.v1@2.21.16
  - @wso2is/admin.extensions.v1@2.21.16
  - @wso2is/admin.server-configurations.v1@2.20.46
  - @wso2is/admin.users.v1@2.20.46
  - @wso2is/admin.userstores.v1@2.20.46
  - @wso2is/admin.validation.v1@2.20.46

## 2.20.45

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.21.15
  - @wso2is/admin.extensions.v1@2.21.15
  - @wso2is/admin.claims.v1@2.20.45
  - @wso2is/admin.server-configurations.v1@2.20.45
  - @wso2is/admin.users.v1@2.20.45
  - @wso2is/admin.userstores.v1@2.20.45
  - @wso2is/admin.validation.v1@2.20.45

## 2.20.44

### Patch Changes

- Updated dependencies [[`2ba92ddb826fded335a6264d598a5183dc5d79d0`](https://github.com/wso2/identity-apps/commit/2ba92ddb826fded335a6264d598a5183dc5d79d0)]:
  - @wso2is/admin.extensions.v1@2.21.14
  - @wso2is/admin.users.v1@2.20.44
  - @wso2is/admin.claims.v1@2.20.44
  - @wso2is/admin.core.v1@2.21.14
  - @wso2is/admin.server-configurations.v1@2.20.44
  - @wso2is/admin.userstores.v1@2.20.44
  - @wso2is/admin.validation.v1@2.20.44

## 2.20.43

### Patch Changes

- Updated dependencies [[`f19ab7f15f718590204385c8522e3fc83a6055b3`](https://github.com/wso2/identity-apps/commit/f19ab7f15f718590204385c8522e3fc83a6055b3)]:
  - @wso2is/admin.extensions.v1@2.21.13
  - @wso2is/admin.claims.v1@2.20.43
  - @wso2is/admin.core.v1@2.21.13
  - @wso2is/admin.server-configurations.v1@2.20.43
  - @wso2is/admin.users.v1@2.20.43
  - @wso2is/admin.userstores.v1@2.20.43
  - @wso2is/admin.validation.v1@2.20.43

## 2.20.42

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.21.12
  - @wso2is/admin.extensions.v1@2.21.12
  - @wso2is/admin.users.v1@2.20.42
  - @wso2is/admin.claims.v1@2.20.42
  - @wso2is/admin.server-configurations.v1@2.20.42
  - @wso2is/admin.userstores.v1@2.20.42
  - @wso2is/admin.validation.v1@2.20.42

## 2.20.41

### Patch Changes

- [#6492](https://github.com/wso2/identity-apps/pull/6492) [`fb99538a3379188e56c3a537281a2ba880c34804`](https://github.com/wso2/identity-apps/commit/fb99538a3379188e56c3a537281a2ba880c34804) Thanks [@dasuni-30](https://github.com/dasuni-30)! - Dynamically change the button text for scim attribute tabs

- Updated dependencies [[`df3842a93f108a90146d8e8b9b1bb90fc6a32465`](https://github.com/wso2/identity-apps/commit/df3842a93f108a90146d8e8b9b1bb90fc6a32465), [`fb99538a3379188e56c3a537281a2ba880c34804`](https://github.com/wso2/identity-apps/commit/fb99538a3379188e56c3a537281a2ba880c34804)]:
  - @wso2is/admin.extensions.v1@2.21.11
  - @wso2is/admin.claims.v1@2.20.41
  - @wso2is/i18n@2.4.5
  - @wso2is/admin.core.v1@2.21.11
  - @wso2is/admin.server-configurations.v1@2.20.41
  - @wso2is/admin.users.v1@2.20.41
  - @wso2is/admin.userstores.v1@2.20.41
  - @wso2is/admin.validation.v1@2.20.41

## 2.20.40

### Patch Changes

- Updated dependencies [[`dea861307c887c802107a741662d0413399aba03`](https://github.com/wso2/identity-apps/commit/dea861307c887c802107a741662d0413399aba03)]:
  - @wso2is/admin.extensions.v1@2.21.10
  - @wso2is/admin.claims.v1@2.20.40
  - @wso2is/admin.core.v1@2.21.10
  - @wso2is/admin.server-configurations.v1@2.20.40
  - @wso2is/admin.users.v1@2.20.40
  - @wso2is/admin.userstores.v1@2.20.40
  - @wso2is/admin.validation.v1@2.20.40

## 2.20.39

### Patch Changes

- Updated dependencies [[`2a0f4df1570a146aaf079cfc50b2fb52ff3c9465`](https://github.com/wso2/identity-apps/commit/2a0f4df1570a146aaf079cfc50b2fb52ff3c9465)]:
  - @wso2is/i18n@2.4.4
  - @wso2is/admin.core.v1@2.21.9
  - @wso2is/admin.claims.v1@2.20.39
  - @wso2is/admin.extensions.v1@2.21.9
  - @wso2is/admin.server-configurations.v1@2.20.39
  - @wso2is/admin.users.v1@2.20.39
  - @wso2is/admin.userstores.v1@2.20.39
  - @wso2is/admin.validation.v1@2.20.39

## 2.20.38

### Patch Changes

- Updated dependencies [[`6cbe0406657561063905c5c35e6981f16ef87387`](https://github.com/wso2/identity-apps/commit/6cbe0406657561063905c5c35e6981f16ef87387)]:
  - @wso2is/admin.extensions.v1@2.21.8
  - @wso2is/admin.core.v1@2.21.8
  - @wso2is/admin.server-configurations.v1@2.20.38
  - @wso2is/admin.users.v1@2.20.38
  - @wso2is/admin.claims.v1@2.20.38
  - @wso2is/admin.userstores.v1@2.20.38
  - @wso2is/admin.validation.v1@2.20.38

## 2.20.37

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.21.7
  - @wso2is/admin.extensions.v1@2.21.7
  - @wso2is/admin.server-configurations.v1@2.20.37
  - @wso2is/admin.users.v1@2.20.37
  - @wso2is/admin.claims.v1@2.20.37
  - @wso2is/admin.userstores.v1@2.20.37
  - @wso2is/admin.validation.v1@2.20.37

## 2.20.36

### Patch Changes

- Updated dependencies [[`e44d40bd90aeb8b04042aa3b4836f9b4883d0e34`](https://github.com/wso2/identity-apps/commit/e44d40bd90aeb8b04042aa3b4836f9b4883d0e34)]:
  - @wso2is/i18n@2.4.3
  - @wso2is/admin.claims.v1@2.20.36
  - @wso2is/admin.core.v1@2.21.6
  - @wso2is/admin.extensions.v1@2.21.6
  - @wso2is/admin.server-configurations.v1@2.20.36
  - @wso2is/admin.users.v1@2.20.36
  - @wso2is/admin.userstores.v1@2.20.36
  - @wso2is/admin.validation.v1@2.20.36

## 2.20.35

### Patch Changes

- Updated dependencies [[`b1e9c3064894e54fce5dcaa9c5afcf3be68cde49`](https://github.com/wso2/identity-apps/commit/b1e9c3064894e54fce5dcaa9c5afcf3be68cde49)]:
  - @wso2is/admin.extensions.v1@2.21.5
  - @wso2is/admin.core.v1@2.21.5
  - @wso2is/theme@2.0.86
  - @wso2is/admin.server-configurations.v1@2.20.35
  - @wso2is/admin.users.v1@2.20.35
  - @wso2is/admin.claims.v1@2.20.35
  - @wso2is/admin.userstores.v1@2.20.35
  - @wso2is/admin.validation.v1@2.20.35
  - @wso2is/react-components@2.2.10
  - @wso2is/dynamic-forms@2.0.68
  - @wso2is/form@2.0.69

## 2.20.34

### Patch Changes

- Updated dependencies [[`724b808017d8ed4649eb672ba53d95dc59251741`](https://github.com/wso2/identity-apps/commit/724b808017d8ed4649eb672ba53d95dc59251741)]:
  - @wso2is/admin.extensions.v1@2.21.4
  - @wso2is/admin.core.v1@2.21.4
  - @wso2is/admin.server-configurations.v1@2.20.34
  - @wso2is/admin.users.v1@2.20.34
  - @wso2is/admin.claims.v1@2.20.34
  - @wso2is/admin.userstores.v1@2.20.34
  - @wso2is/admin.validation.v1@2.20.34

## 2.20.33

### Patch Changes

- Updated dependencies [[`6cd6be837b6bee2ba92bb745bf9470f47d080a90`](https://github.com/wso2/identity-apps/commit/6cd6be837b6bee2ba92bb745bf9470f47d080a90)]:
  - @wso2is/admin.extensions.v1@2.21.3
  - @wso2is/admin.claims.v1@2.20.33
  - @wso2is/admin.core.v1@2.21.3
  - @wso2is/admin.server-configurations.v1@2.20.33
  - @wso2is/admin.users.v1@2.20.33
  - @wso2is/admin.userstores.v1@2.20.33
  - @wso2is/admin.validation.v1@2.20.33

## 2.20.32

### Patch Changes

- Updated dependencies [[`d6a846aec10597470a11ecce90c27cdf0c6b240d`](https://github.com/wso2/identity-apps/commit/d6a846aec10597470a11ecce90c27cdf0c6b240d), [`1e59bc54a206b22f49ddeae4ef3645e5ca351188`](https://github.com/wso2/identity-apps/commit/1e59bc54a206b22f49ddeae4ef3645e5ca351188)]:
  - @wso2is/admin.extensions.v1@2.21.2
  - @wso2is/admin.users.v1@2.20.32
  - @wso2is/admin.core.v1@2.21.2
  - @wso2is/access-control@3.0.10
  - @wso2is/core@2.0.50
  - @wso2is/admin.server-configurations.v1@2.20.32
  - @wso2is/i18n@2.4.2
  - @wso2is/admin.validation.v1@2.20.32
  - @wso2is/admin.claims.v1@2.20.32
  - @wso2is/admin.userstores.v1@2.20.32
  - @wso2is/dynamic-forms@2.0.67
  - @wso2is/form@2.0.68
  - @wso2is/forms@2.0.40
  - @wso2is/react-components@2.2.9

## 2.20.31

### Patch Changes

- Updated dependencies [[`2539cb9a769fdeedb6c44985dd76fee91114ced6`](https://github.com/wso2/identity-apps/commit/2539cb9a769fdeedb6c44985dd76fee91114ced6), [`0215c1a74a2f8940d7049e54ec2425b996e50d78`](https://github.com/wso2/identity-apps/commit/0215c1a74a2f8940d7049e54ec2425b996e50d78)]:
  - @wso2is/i18n@2.4.1
  - @wso2is/core@2.0.49
  - @wso2is/admin.claims.v1@2.20.31
  - @wso2is/admin.core.v1@2.21.1
  - @wso2is/admin.extensions.v1@2.21.1
  - @wso2is/admin.server-configurations.v1@2.20.31
  - @wso2is/admin.users.v1@2.20.31
  - @wso2is/admin.userstores.v1@2.20.31
  - @wso2is/admin.validation.v1@2.20.31
  - @wso2is/access-control@3.0.9
  - @wso2is/dynamic-forms@2.0.66
  - @wso2is/form@2.0.67
  - @wso2is/forms@2.0.39
  - @wso2is/react-components@2.2.8

## 2.20.30

### Patch Changes

- Updated dependencies [[`5fb9e9e3037d4f04e586e4fd9c39d577b994c4b1`](https://github.com/wso2/identity-apps/commit/5fb9e9e3037d4f04e586e4fd9c39d577b994c4b1), [`b339d3a607f060015b115a90219989d663ec02bf`](https://github.com/wso2/identity-apps/commit/b339d3a607f060015b115a90219989d663ec02bf)]:
  - @wso2is/admin.extensions.v1@2.21.0
  - @wso2is/admin.core.v1@2.21.0
  - @wso2is/i18n@2.4.0
  - @wso2is/admin.claims.v1@2.20.30
  - @wso2is/admin.server-configurations.v1@2.20.30
  - @wso2is/admin.users.v1@2.20.30
  - @wso2is/admin.userstores.v1@2.20.30
  - @wso2is/admin.validation.v1@2.20.30

## 2.20.29

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.20.29
  - @wso2is/admin.claims.v1@2.20.29
  - @wso2is/admin.extensions.v1@2.20.29
  - @wso2is/admin.server-configurations.v1@2.20.29
  - @wso2is/admin.users.v1@2.20.29
  - @wso2is/admin.userstores.v1@2.20.29
  - @wso2is/admin.validation.v1@2.20.29

## 2.20.28

### Patch Changes

- Updated dependencies [[`6f31b8cffa067bfd9c6df26ef425375c528985a6`](https://github.com/wso2/identity-apps/commit/6f31b8cffa067bfd9c6df26ef425375c528985a6), [`0d2c754bd252c3933db2709a5220240efa8bdd96`](https://github.com/wso2/identity-apps/commit/0d2c754bd252c3933db2709a5220240efa8bdd96), [`3bd1bdc4d403f3d4cd06a05813394fba91721e85`](https://github.com/wso2/identity-apps/commit/3bd1bdc4d403f3d4cd06a05813394fba91721e85)]:
  - @wso2is/admin.extensions.v1@2.20.28
  - @wso2is/admin.core.v1@2.20.28
  - @wso2is/admin.claims.v1@2.20.28
  - @wso2is/admin.server-configurations.v1@2.20.28
  - @wso2is/admin.users.v1@2.20.28
  - @wso2is/admin.userstores.v1@2.20.28
  - @wso2is/admin.validation.v1@2.20.28

## 2.20.27

### Patch Changes

- Updated dependencies [[`8af53128066b4b6368193fc9e77db0b5131725c7`](https://github.com/wso2/identity-apps/commit/8af53128066b4b6368193fc9e77db0b5131725c7), [`4b2a916ee2a152d9158f2f6746da35c5f0ec1e0d`](https://github.com/wso2/identity-apps/commit/4b2a916ee2a152d9158f2f6746da35c5f0ec1e0d)]:
  - @wso2is/admin.users.v1@2.20.27
  - @wso2is/admin.extensions.v1@2.20.27
  - @wso2is/admin.claims.v1@2.20.27
  - @wso2is/admin.core.v1@2.20.27
  - @wso2is/admin.server-configurations.v1@2.20.27
  - @wso2is/admin.validation.v1@2.20.27
  - @wso2is/admin.userstores.v1@2.20.27

## 2.20.26

### Patch Changes

- Updated dependencies [[`31d2e8976ff8d02de3409840b979301ae8a2ea27`](https://github.com/wso2/identity-apps/commit/31d2e8976ff8d02de3409840b979301ae8a2ea27), [`70604ae98b23ca3d9c061c56c5bad7a6d144c0f4`](https://github.com/wso2/identity-apps/commit/70604ae98b23ca3d9c061c56c5bad7a6d144c0f4), [`305f37225bcb656a16ce616e0a48b3c27c7da3ab`](https://github.com/wso2/identity-apps/commit/305f37225bcb656a16ce616e0a48b3c27c7da3ab)]:
  - @wso2is/admin.server-configurations.v1@2.20.26
  - @wso2is/admin.extensions.v1@2.20.26
  - @wso2is/i18n@2.3.9
  - @wso2is/admin.core.v1@2.20.26
  - @wso2is/admin.users.v1@2.20.26
  - @wso2is/admin.claims.v1@2.20.26
  - @wso2is/admin.validation.v1@2.20.26
  - @wso2is/admin.userstores.v1@2.20.26

## 2.20.25

### Patch Changes

- Updated dependencies [[`9b3e0fdb829ec2f4bb9000f599ad2b1153a03642`](https://github.com/wso2/identity-apps/commit/9b3e0fdb829ec2f4bb9000f599ad2b1153a03642), [`76d6a48c92070eb6716197c5488f16fce7dc8bf2`](https://github.com/wso2/identity-apps/commit/76d6a48c92070eb6716197c5488f16fce7dc8bf2)]:
  - @wso2is/admin.core.v1@2.20.25
  - @wso2is/admin.claims.v1@2.20.25
  - @wso2is/admin.extensions.v1@2.20.25
  - @wso2is/admin.server-configurations.v1@2.20.25
  - @wso2is/admin.users.v1@2.20.25
  - @wso2is/admin.userstores.v1@2.20.25
  - @wso2is/admin.validation.v1@2.20.25

## 2.20.24

### Patch Changes

- Updated dependencies [[`1aedc77eff0290d8263e290fef298039e4c98e34`](https://github.com/wso2/identity-apps/commit/1aedc77eff0290d8263e290fef298039e4c98e34)]:
  - @wso2is/admin.extensions.v1@2.20.24
  - @wso2is/admin.core.v1@2.20.24
  - @wso2is/admin.claims.v1@2.20.24
  - @wso2is/admin.server-configurations.v1@2.20.24
  - @wso2is/admin.users.v1@2.20.24
  - @wso2is/admin.userstores.v1@2.20.24
  - @wso2is/admin.validation.v1@2.20.24

## 2.20.23

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.20.23
  - @wso2is/admin.extensions.v1@2.20.23
  - @wso2is/admin.claims.v1@2.20.23
  - @wso2is/admin.server-configurations.v1@2.20.23
  - @wso2is/admin.users.v1@2.20.23
  - @wso2is/admin.userstores.v1@2.20.23
  - @wso2is/admin.validation.v1@2.20.23

## 2.20.22

### Patch Changes

- Updated dependencies [[`7b935a53556b71947711536e95f548b28aa69eaf`](https://github.com/wso2/identity-apps/commit/7b935a53556b71947711536e95f548b28aa69eaf)]:
  - @wso2is/admin.core.v1@2.20.22
  - @wso2is/admin.claims.v1@2.20.22
  - @wso2is/admin.extensions.v1@2.20.22
  - @wso2is/admin.server-configurations.v1@2.20.22
  - @wso2is/admin.users.v1@2.20.22
  - @wso2is/admin.userstores.v1@2.20.22
  - @wso2is/admin.validation.v1@2.20.22

## 2.20.21

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.20.21
  - @wso2is/admin.extensions.v1@2.20.21
  - @wso2is/admin.users.v1@2.20.21
  - @wso2is/admin.validation.v1@2.20.21
  - @wso2is/admin.claims.v1@2.20.21
  - @wso2is/admin.server-configurations.v1@2.20.21
  - @wso2is/admin.userstores.v1@2.20.21

## 2.20.20

### Patch Changes

- Updated dependencies [[`bcbc6964f411192de78ed35f10d8628fa14f2c49`](https://github.com/wso2/identity-apps/commit/bcbc6964f411192de78ed35f10d8628fa14f2c49)]:
  - @wso2is/admin.extensions.v1@2.20.20
  - @wso2is/admin.core.v1@2.20.20
  - @wso2is/admin.claims.v1@2.20.20
  - @wso2is/admin.server-configurations.v1@2.20.20
  - @wso2is/admin.users.v1@2.20.20
  - @wso2is/admin.userstores.v1@2.20.20
  - @wso2is/admin.validation.v1@2.20.20

## 2.20.19

### Patch Changes

- Updated dependencies [[`873362943e2514b84759027c10a555827f12a1ef`](https://github.com/wso2/identity-apps/commit/873362943e2514b84759027c10a555827f12a1ef)]:
  - @wso2is/admin.extensions.v1@2.20.19
  - @wso2is/admin.claims.v1@2.20.19
  - @wso2is/admin.core.v1@2.20.19
  - @wso2is/admin.server-configurations.v1@2.20.19
  - @wso2is/admin.users.v1@2.20.19
  - @wso2is/admin.userstores.v1@2.20.19
  - @wso2is/admin.validation.v1@2.20.19

## 2.20.18

### Patch Changes

- Updated dependencies [[`2ed2890039a51739721918c224da1b0ffc51d7d0`](https://github.com/wso2/identity-apps/commit/2ed2890039a51739721918c224da1b0ffc51d7d0)]:
  - @wso2is/i18n@2.3.8
  - @wso2is/admin.claims.v1@2.20.18
  - @wso2is/admin.core.v1@2.20.18
  - @wso2is/admin.extensions.v1@2.20.18
  - @wso2is/admin.server-configurations.v1@2.20.18
  - @wso2is/admin.users.v1@2.20.18
  - @wso2is/admin.userstores.v1@2.20.18
  - @wso2is/admin.validation.v1@2.20.18

## 2.20.17

### Patch Changes

- Updated dependencies [[`1777f087c138d37bc23104e6fe23302ccd561953`](https://github.com/wso2/identity-apps/commit/1777f087c138d37bc23104e6fe23302ccd561953)]:
  - @wso2is/admin.extensions.v1@2.20.17
  - @wso2is/admin.claims.v1@2.20.17
  - @wso2is/admin.core.v1@2.20.17
  - @wso2is/admin.server-configurations.v1@2.20.17
  - @wso2is/admin.users.v1@2.20.17
  - @wso2is/admin.userstores.v1@2.20.17
  - @wso2is/admin.validation.v1@2.20.17

## 2.20.16

### Patch Changes

- Updated dependencies [[`e96de7f6afc24c3117a2e833eb5229ca1ebb88e4`](https://github.com/wso2/identity-apps/commit/e96de7f6afc24c3117a2e833eb5229ca1ebb88e4), [`5906e411dd31ceb41711159eddfdea025781288d`](https://github.com/wso2/identity-apps/commit/5906e411dd31ceb41711159eddfdea025781288d)]:
  - @wso2is/admin.server-configurations.v1@2.20.16
  - @wso2is/admin.extensions.v1@2.20.16
  - @wso2is/admin.core.v1@2.20.16
  - @wso2is/i18n@2.3.7
  - @wso2is/admin.claims.v1@2.20.16
  - @wso2is/admin.users.v1@2.20.16
  - @wso2is/admin.validation.v1@2.20.16
  - @wso2is/admin.userstores.v1@2.20.16

## 2.20.15

### Patch Changes

- Updated dependencies [[`9dd72ff479e019a6a342f501f14b7d3c6b45a1d3`](https://github.com/wso2/identity-apps/commit/9dd72ff479e019a6a342f501f14b7d3c6b45a1d3)]:
  - @wso2is/admin.users.v1@2.20.15
  - @wso2is/admin.core.v1@2.20.15
  - @wso2is/admin.extensions.v1@2.20.15
  - @wso2is/admin.claims.v1@2.20.15
  - @wso2is/admin.server-configurations.v1@2.20.15
  - @wso2is/admin.validation.v1@2.20.15
  - @wso2is/admin.userstores.v1@2.20.15

## 2.20.14

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.20.14
  - @wso2is/admin.extensions.v1@2.20.14
  - @wso2is/admin.claims.v1@2.20.14
  - @wso2is/admin.server-configurations.v1@2.20.14
  - @wso2is/admin.users.v1@2.20.14
  - @wso2is/admin.userstores.v1@2.20.14
  - @wso2is/admin.validation.v1@2.20.14

## 2.20.13

### Patch Changes

- Updated dependencies [[`788230e914a98711b0b8643f0e3a5ce837e3bcb0`](https://github.com/wso2/identity-apps/commit/788230e914a98711b0b8643f0e3a5ce837e3bcb0), [`ac34e645160b42ebdae83a8e3d157bd0ecb1d73a`](https://github.com/wso2/identity-apps/commit/ac34e645160b42ebdae83a8e3d157bd0ecb1d73a), [`1f57b6c10e29e820f0518f15c96e6f463f5bda41`](https://github.com/wso2/identity-apps/commit/1f57b6c10e29e820f0518f15c96e6f463f5bda41)]:
  - @wso2is/admin.users.v1@2.20.13
  - @wso2is/admin.core.v1@2.20.13
  - @wso2is/admin.extensions.v1@2.20.13
  - @wso2is/admin.claims.v1@2.20.13
  - @wso2is/admin.server-configurations.v1@2.20.13
  - @wso2is/admin.validation.v1@2.20.13
  - @wso2is/admin.userstores.v1@2.20.13

## 2.20.12

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.20.12
  - @wso2is/admin.extensions.v1@2.20.12
  - @wso2is/admin.claims.v1@2.20.12
  - @wso2is/admin.server-configurations.v1@2.20.12
  - @wso2is/admin.users.v1@2.20.12
  - @wso2is/admin.userstores.v1@2.20.12
  - @wso2is/admin.validation.v1@2.20.12

## 2.20.11

### Patch Changes

- Updated dependencies [[`5f2605962390d4a6055d744e138c5daf10f72b91`](https://github.com/wso2/identity-apps/commit/5f2605962390d4a6055d744e138c5daf10f72b91)]:
  - @wso2is/admin.extensions.v1@2.20.11
  - @wso2is/admin.core.v1@2.20.11
  - @wso2is/admin.users.v1@2.20.11
  - @wso2is/admin.claims.v1@2.20.11
  - @wso2is/admin.server-configurations.v1@2.20.11
  - @wso2is/admin.userstores.v1@2.20.11
  - @wso2is/admin.validation.v1@2.20.11

## 2.20.10

### Patch Changes

- Updated dependencies [[`aaee6df156311d50d3852ee332d6894fa5bfd2cf`](https://github.com/wso2/identity-apps/commit/aaee6df156311d50d3852ee332d6894fa5bfd2cf)]:
  - @wso2is/admin.extensions.v1@2.20.10
  - @wso2is/admin.claims.v1@2.20.10
  - @wso2is/admin.core.v1@2.20.10
  - @wso2is/admin.server-configurations.v1@2.20.10
  - @wso2is/admin.users.v1@2.20.10
  - @wso2is/admin.userstores.v1@2.20.10
  - @wso2is/admin.validation.v1@2.20.10

## 2.20.9

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.20.9
  - @wso2is/admin.extensions.v1@2.20.9
  - @wso2is/admin.users.v1@2.20.9
  - @wso2is/admin.claims.v1@2.20.9
  - @wso2is/admin.server-configurations.v1@2.20.9
  - @wso2is/admin.userstores.v1@2.20.9
  - @wso2is/admin.validation.v1@2.20.9

## 2.20.8

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.20.8
  - @wso2is/admin.extensions.v1@2.20.8
  - @wso2is/admin.claims.v1@2.20.8
  - @wso2is/admin.server-configurations.v1@2.20.8
  - @wso2is/admin.users.v1@2.20.8
  - @wso2is/admin.userstores.v1@2.20.8
  - @wso2is/admin.validation.v1@2.20.8

## 2.20.7

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.20.7
  - @wso2is/admin.extensions.v1@2.20.7
  - @wso2is/admin.claims.v1@2.20.7
  - @wso2is/admin.server-configurations.v1@2.20.7
  - @wso2is/admin.users.v1@2.20.7
  - @wso2is/admin.userstores.v1@2.20.7
  - @wso2is/admin.validation.v1@2.20.7

## 2.20.6

### Patch Changes

- Updated dependencies [[`e01cad085da65461dce7337ef71a1ace2fbfff85`](https://github.com/wso2/identity-apps/commit/e01cad085da65461dce7337ef71a1ace2fbfff85)]:
  - @wso2is/i18n@2.3.6
  - @wso2is/admin.core.v1@2.20.6
  - @wso2is/admin.extensions.v1@2.20.6
  - @wso2is/admin.claims.v1@2.20.6
  - @wso2is/admin.server-configurations.v1@2.20.6
  - @wso2is/admin.users.v1@2.20.6
  - @wso2is/admin.userstores.v1@2.20.6
  - @wso2is/admin.validation.v1@2.20.6

## 2.20.5

### Patch Changes

- Updated dependencies [[`12c6333330c4e22d30f5644800dc9b57b4ca4471`](https://github.com/wso2/identity-apps/commit/12c6333330c4e22d30f5644800dc9b57b4ca4471)]:
  - @wso2is/i18n@2.3.5
  - @wso2is/admin.core.v1@2.20.5
  - @wso2is/admin.extensions.v1@2.20.5
  - @wso2is/admin.claims.v1@2.20.5
  - @wso2is/admin.server-configurations.v1@2.20.5
  - @wso2is/admin.users.v1@2.20.5
  - @wso2is/admin.userstores.v1@2.20.5
  - @wso2is/admin.validation.v1@2.20.5

## 2.20.4

### Patch Changes

- Updated dependencies [[`d615c10f5fd308dbfc8b5e14149dd29fcec1b99e`](https://github.com/wso2/identity-apps/commit/d615c10f5fd308dbfc8b5e14149dd29fcec1b99e)]:
  - @wso2is/theme@2.0.85
  - @wso2is/react-components@2.2.7
  - @wso2is/admin.claims.v1@2.20.4
  - @wso2is/admin.extensions.v1@2.20.4
  - @wso2is/admin.server-configurations.v1@2.20.4
  - @wso2is/admin.users.v1@2.20.4
  - @wso2is/admin.userstores.v1@2.20.4
  - @wso2is/admin.validation.v1@2.20.4
  - @wso2is/admin.core.v1@2.20.4
  - @wso2is/dynamic-forms@2.0.65
  - @wso2is/form@2.0.66

## 2.20.3

### Patch Changes

- [#6348](https://github.com/wso2/identity-apps/pull/6348) [`de4201d75c779ee49c5bea1a63955f88f4b6b966`](https://github.com/wso2/identity-apps/commit/de4201d75c779ee49c5bea1a63955f88f4b6b966) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Remove unused dependencies and fix version inconsistencies

- Updated dependencies [[`de4201d75c779ee49c5bea1a63955f88f4b6b966`](https://github.com/wso2/identity-apps/commit/de4201d75c779ee49c5bea1a63955f88f4b6b966)]:
  - @wso2is/admin.server-configurations.v1@2.20.3
  - @wso2is/admin.extensions.v1@2.20.3
  - @wso2is/admin.userstores.v1@2.20.3
  - @wso2is/admin.validation.v1@2.20.3
  - @wso2is/admin.claims.v1@2.20.3
  - @wso2is/admin.users.v1@2.20.3
  - @wso2is/admin.core.v1@2.20.3

## 2.20.2

### Patch Changes

- Updated dependencies [[`6cee2b738be4d56d8eba01a78d7e3549ca54b717`](https://github.com/wso2/identity-apps/commit/6cee2b738be4d56d8eba01a78d7e3549ca54b717)]:
  - @wso2is/core@2.0.48
  - @wso2is/admin.claims.v1@2.20.2
  - @wso2is/admin.core.v1@2.20.2
  - @wso2is/admin.extensions.v1@2.20.2
  - @wso2is/admin.server-configurations.v1@2.20.2
  - @wso2is/admin.users.v1@2.20.2
  - @wso2is/admin.userstores.v1@2.20.2
  - @wso2is/admin.validation.v1@2.20.2
  - @wso2is/access-control@3.0.8
  - @wso2is/dynamic-forms@2.0.64
  - @wso2is/form@2.0.65
  - @wso2is/forms@2.0.38
  - @wso2is/i18n@2.3.4
  - @wso2is/react-components@2.2.6

## 2.20.1

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.20.1
  - @wso2is/admin.extensions.v1@2.20.1
  - @wso2is/admin.server-configurations.v1@2.20.1
  - @wso2is/admin.users.v1@2.20.1
  - @wso2is/admin.claims.v1@2.20.1
  - @wso2is/admin.userstores.v1@2.20.1
  - @wso2is/admin.validation.v1@2.20.1

## 2.20.0

### Minor Changes

- [#6328](https://github.com/wso2/identity-apps/pull/6328) [`a48348d610accf5e6d946579c71475a79bb7a0f8`](https://github.com/wso2/identity-apps/commit/a48348d610accf5e6d946579c71475a79bb7a0f8) Thanks [@jathushan-r](https://github.com/jathushan-r)! - Standardize import paths by changing relative paths to package names for consistency across features.

### Patch Changes

- Updated dependencies [[`a48348d610accf5e6d946579c71475a79bb7a0f8`](https://github.com/wso2/identity-apps/commit/a48348d610accf5e6d946579c71475a79bb7a0f8)]:
  - @wso2is/admin.server-configurations.v1@2.20.0
  - @wso2is/admin.extensions.v1@2.20.0
  - @wso2is/admin.userstores.v1@2.20.0
  - @wso2is/admin.validation.v1@2.20.0
  - @wso2is/admin.claims.v1@2.20.0
  - @wso2is/admin.users.v1@2.20.0
  - @wso2is/admin.core.v1@2.20.0
