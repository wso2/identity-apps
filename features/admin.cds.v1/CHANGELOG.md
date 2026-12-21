# @wso2is/admin.cds.v1

## 1.14.5

### Patch Changes

- [#11040](https://github.com/wso2/identity-apps/pull/11040) [`8d540e99b6a060bfb1362317aed1bb9927ee78e3`](https://github.com/wso2/identity-apps/commit/8d540e99b6a060bfb1362317aed1bb9927ee78e3) Thanks [@PasanMadhuranga](https://github.com/PasanMadhuranga)! - Remove the Export option from the customer data profile page

## 1.14.4

### Patch Changes

- [#11013](https://github.com/wso2/identity-apps/pull/11013) [`6e6779238cf82d6235be7f81c3f516a4cb891ad5`](https://github.com/wso2/identity-apps/commit/6e6779238cf82d6235be7f81c3f516a4cb891ad5) Thanks [@PasanMadhuranga](https://github.com/PasanMadhuranga)! - Show Customer Data Service as enabled in a child organization only when the organization access of the root organization includes it

## 1.14.3

### Patch Changes

- [#11011](https://github.com/wso2/identity-apps/pull/11011) [`b5952d93f17113150efa8c839aa772153217bfa0`](https://github.com/wso2/identity-apps/commit/b5952d93f17113150efa8c839aa772153217bfa0) Thanks [@PasanMadhuranga](https://github.com/PasanMadhuranga)! - Keep the customer profiles and profile schema of one organization out of another organization's Customer Data pages after switching organizations

## 1.14.2

### Patch Changes

- [#10992](https://github.com/wso2/identity-apps/pull/10992) [`1f9807de8d8df795eda84637e185900fa74a4fc8`](https://github.com/wso2/identity-apps/commit/1f9807de8d8df795eda84637e185900fa74a4fc8) Thanks [@SujanSanjula96](https://github.com/SujanSanjula96)! - Let the Customer Data Service enable toggle work before CDS has a configuration for the organization, so that the first enable through the Identity Server can run

## 1.14.1

### Patch Changes

- [#10990](https://github.com/wso2/identity-apps/pull/10990) [`e8e6a3e2b51a7f01014f05165c0470ec46c23046`](https://github.com/wso2/identity-apps/commit/e8e6a3e2b51a7f01014f05165c0470ec46c23046) Thanks [@SujanSanjula96](https://github.com/SujanSanjula96)! - Let the Customer Data Service toggle enable CDS through the Identity Server when the Console cannot read the CDS configuration yet, as before the first enable with service credentials, and remove the Customer Data Service from the preview features

- Updated dependencies [[`e8e6a3e2b51a7f01014f05165c0470ec46c23046`](https://github.com/wso2/identity-apps/commit/e8e6a3e2b51a7f01014f05165c0470ec46c23046)]:
  - @wso2is/admin.core.v1@2.65.3

## 1.14.0

### Minor Changes

- [#10904](https://github.com/wso2/identity-apps/pull/10904) [`52fdffe8a4a20198ef8dd96454b114bc549fc09b`](https://github.com/wso2/identity-apps/commit/52fdffe8a4a20198ef8dd96454b114bc549fc09b) Thanks [@SujanSanjula96](https://github.com/SujanSanjula96)! - Add an option to get and set the CDS status with the Identity Server configuration API

### Patch Changes

- Updated dependencies [[`52fdffe8a4a20198ef8dd96454b114bc549fc09b`](https://github.com/wso2/identity-apps/commit/52fdffe8a4a20198ef8dd96454b114bc549fc09b)]:
  - @wso2is/admin.core.v1@2.65.1

## 1.13.0

### Minor Changes

- [#10961](https://github.com/wso2/identity-apps/pull/10961) [`b78983d1bc38f56b7cdfb2911f468d1b7a15f053`](https://github.com/wso2/identity-apps/commit/b78983d1bc38f56b7cdfb2911f468d1b7a15f053) Thanks [@roshanemoraes](https://github.com/roshanemoraes)! - Let an organization set how long temporary customer profiles are kept and how often they are cleaned up

## 1.12.1

### Patch Changes

- [#10949](https://github.com/wso2/identity-apps/pull/10949) [`b0382d941b22097e3bf5d8b2ba02a9818610fc94`](https://github.com/wso2/identity-apps/commit/b0382d941b22097e3bf5d8b2ba02a9818610fc94) Thanks [@SujanSanjula96](https://github.com/SujanSanjula96)! - Make the unification rule name read-only after the rule is created

## 1.12.0

### Minor Changes

- [#10942](https://github.com/wso2/identity-apps/pull/10942) [`08bb30e3e35955629b420cb9bb77f34ffc9665ec`](https://github.com/wso2/identity-apps/commit/08bb30e3e35955629b420cb9bb77f34ffc9665ec) Thanks [@VivekVinushanth](https://github.com/VivekVinushanth)! - Add the applications allowed all customer data on a profile, including that of every app, to the Customer Data settings page

## 1.11.0

### Minor Changes

- [#10926](https://github.com/wso2/identity-apps/pull/10926) [`9c9ca42e64d953c78eef13cb70f090fc974a60b8`](https://github.com/wso2/identity-apps/commit/9c9ca42e64d953c78eef13cb70f090fc974a60b8) Thanks [@SujanSanjula96](https://github.com/SujanSanjula96)! - Let an organization share a complex profile attribute with its sub-attributes from the Customer Data profile attributes page

## 1.10.0

### Minor Changes

- [#10920](https://github.com/wso2/identity-apps/pull/10920) [`4e32db1f171e6b7b51223001af46079515e70b0d`](https://github.com/wso2/identity-apps/commit/4e32db1f171e6b7b51223001af46079515e70b0d) Thanks [@VivekVinushanth](https://github.com/VivekVinushanth)! - Add the browser origins of its own apps that an organization allows to call Customer Data Service to the Customer Data settings page

## 1.9.1

### Patch Changes

- [#10892](https://github.com/wso2/identity-apps/pull/10892) [`3ca0ac651457638688765335fc8d42cb65a0ec13`](https://github.com/wso2/identity-apps/commit/3ca0ac651457638688765335fc8d42cb65a0ec13) Thanks [@SujanSanjula96](https://github.com/SujanSanjula96)! - Stop showing the owner organization of shared and inherited Customer Data Service items

## 1.9.0

### Minor Changes

- [#10846](https://github.com/wso2/identity-apps/pull/10846) [`924b8d07a30af4a204b7b9c0cbeb7bc6fb8348bf`](https://github.com/wso2/identity-apps/commit/924b8d07a30af4a204b7b9c0cbeb7bc6fb8348bf) Thanks [@VivekVinushanth](https://github.com/VivekVinushanth)! - Explain why a profile pair is in the review queue, rule by rule, from the explanation the Customer Data Service records with each review task

## 1.8.0

### Minor Changes

- [#10751](https://github.com/wso2/identity-apps/pull/10751) [`3ae52dfac2943baf2b39db6e1f4b8a2b7414bc07`](https://github.com/wso2/identity-apps/commit/3ae52dfac2943baf2b39db6e1f4b8a2b7414bc07) Thanks [@SujanSanjula96](https://github.com/SujanSanjula96)! - Add organization management support to the Customer Data Service pages: an Organization Settings page with the organization sync and the organization access, share settings for profile attributes and unification rules, shared and inherited attributes and rules, and the Customer Data pages in child organizations

### Patch Changes

- Updated dependencies [[`3ae52dfac2943baf2b39db6e1f4b8a2b7414bc07`](https://github.com/wso2/identity-apps/commit/3ae52dfac2943baf2b39db6e1f4b8a2b7414bc07)]:
  - @wso2is/admin.core.v1@2.63.4

## 1.7.2

### Patch Changes

- [#10828](https://github.com/wso2/identity-apps/pull/10828) [`d1055546586111ca48b8a44d3860b9d7feff955a`](https://github.com/wso2/identity-apps/commit/d1055546586111ca48b8a44d3860b9d7feff955a) Thanks [@VivekVinushanth](https://github.com/VivekVinushanth)! - Rework the Customer Data profile unification settings into automatic unification, administrator review and match handling sections, show the exact-rule auto-unification setting, and default the automatic unification threshold to 1

## 1.7.1

### Patch Changes

- [#10772](https://github.com/wso2/identity-apps/pull/10772) [`f296568a23ae2df505a3d5aa36afdb8b43eb46fc`](https://github.com/wso2/identity-apps/commit/f296568a23ae2df505a3d5aa36afdb8b43eb46fc) Thanks [@VivekVinushanth](https://github.com/VivekVinushanth)! - Send a unification rule's matching fields only where tolerant matching is enabled, so rule creation still works against a Customer Data Service that predates typed matching

## 1.7.0

### Minor Changes

- [#10721](https://github.com/wso2/identity-apps/pull/10721) [`765bf48b42fcae117e82de6b02eeb81b3f3fb479`](https://github.com/wso2/identity-apps/commit/765bf48b42fcae117e82de6b02eeb81b3f3fb479) Thanks [@VivekVinushanth](https://github.com/VivekVinushanth)! - Let unification rules choose an attribute type and tolerant matching, expose the matching confidence settings, and add the profile match review queue

### Patch Changes

- Updated dependencies [[`765bf48b42fcae117e82de6b02eeb81b3f3fb479`](https://github.com/wso2/identity-apps/commit/765bf48b42fcae117e82de6b02eeb81b3f3fb479)]:
  - @wso2is/admin.core.v1@2.61.0
  - @wso2is/admin.feature-gate.v1@1.12.0

## 1.6.10

### Patch Changes

- [#10720](https://github.com/wso2/identity-apps/pull/10720) [`4d71ee6f88433fcc5c0193a62087df6c34740229`](https://github.com/wso2/identity-apps/commit/4d71ee6f88433fcc5c0193a62087df6c34740229) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Bundle the Monaco editor with the Console instead of loading it from a CDN.

- Updated dependencies [[`4d71ee6f88433fcc5c0193a62087df6c34740229`](https://github.com/wso2/identity-apps/commit/4d71ee6f88433fcc5c0193a62087df6c34740229)]:
  - @wso2is/admin.core.v1@2.60.1

## 1.6.9

### Patch Changes

- [#10543](https://github.com/wso2/identity-apps/pull/10543) [`df07d6d1045f1296f42a36963d92e4d0ec2c4d19`](https://github.com/wso2/identity-apps/commit/df07d6d1045f1296f42a36963d92e4d0ec2c4d19) Thanks [@SujanSanjula96](https://github.com/SujanSanjula96)! - Fix Customer Data Service navigation issues in the unified Customer Data view. The Feature Preview menu no longer appears empty when there are no accessible preview features, the home-page CDS banner routes to the Customer Data page, and the profile details page returns to the Customer Data page.

- Updated dependencies [[`df07d6d1045f1296f42a36963d92e4d0ec2c4d19`](https://github.com/wso2/identity-apps/commit/df07d6d1045f1296f42a36963d92e4d0ec2c4d19), [`68f2289f4500b32f9f65e2e0988a791a5d63be79`](https://github.com/wso2/identity-apps/commit/68f2289f4500b32f9f65e2e0988a791a5d63be79)]:
  - @wso2is/admin.core.v1@2.57.31
  - @wso2is/admin.applications.v1@2.43.11

## 1.6.8

### Patch Changes

- [#10534](https://github.com/wso2/identity-apps/pull/10534) [`ffd6bf3bde1f5a40c2a4e6edd5c040e204d5cebf`](https://github.com/wso2/identity-apps/commit/ffd6bf3bde1f5a40c2a4e6edd5c040e204d5cebf) Thanks [@SujanSanjula96](https://github.com/SujanSanjula96)! - Add a config-switchable unified Customer Data page for the Customer Data Service

- Updated dependencies [[`ffd6bf3bde1f5a40c2a4e6edd5c040e204d5cebf`](https://github.com/wso2/identity-apps/commit/ffd6bf3bde1f5a40c2a4e6edd5c040e204d5cebf)]:
  - @wso2is/admin.core.v1@2.57.30

## 1.6.7

### Patch Changes

- [#10514](https://github.com/wso2/identity-apps/pull/10514) [`436349cca347d8b68b4fd78dca3832e93167d71b`](https://github.com/wso2/identity-apps/commit/436349cca347d8b68b4fd78dca3832e93167d71b) Thanks [@SujanSanjula96](https://github.com/SujanSanjula96)! - Support app ID as the CDS application identifier based on a config and always display application names in CDS UIs

- Updated dependencies [[`436349cca347d8b68b4fd78dca3832e93167d71b`](https://github.com/wso2/identity-apps/commit/436349cca347d8b68b4fd78dca3832e93167d71b)]:
  - @wso2is/admin.applications.v1@2.43.10
  - @wso2is/admin.core.v1@2.57.29

## 1.6.6

### Patch Changes

- [#10492](https://github.com/wso2/identity-apps/pull/10492) [`31a1e7fd14857e6f49415ab7a37edda4d50d66f4`](https://github.com/wso2/identity-apps/commit/31a1e7fd14857e6f49415ab7a37edda4d50d66f4) Thanks [@SujanSanjula96](https://github.com/SujanSanjula96)! - Add seperate host support for CDS

- Updated dependencies [[`31a1e7fd14857e6f49415ab7a37edda4d50d66f4`](https://github.com/wso2/identity-apps/commit/31a1e7fd14857e6f49415ab7a37edda4d50d66f4)]:
  - @wso2is/admin.core.v1@2.57.25

## 1.6.5

### Patch Changes

- [#10263](https://github.com/wso2/identity-apps/pull/10263) [`cfeb2b7fea5af98845e44feec8035575e0abc6f2`](https://github.com/wso2/identity-apps/commit/cfeb2b7fea5af98845e44feec8035575e0abc6f2) Thanks [@KD23243](https://github.com/KD23243)! - Show server error description in delete attribute error modal

- Updated dependencies [[`2de3739f867501a0d18a29253f5091e37432d2bd`](https://github.com/wso2/identity-apps/commit/2de3739f867501a0d18a29253f5091e37432d2bd), [`3b11c4f98352aa1584865ea84e096665a6f7d608`](https://github.com/wso2/identity-apps/commit/3b11c4f98352aa1584865ea84e096665a6f7d608)]:
  - @wso2is/admin.core.v1@2.57.8
  - @wso2is/admin.applications.v1@2.42.27

## 1.6.4

### Patch Changes

- [#10219](https://github.com/wso2/identity-apps/pull/10219) [`783edc1aa96f58facf455b05d204b3bb066ba65c`](https://github.com/wso2/identity-apps/commit/783edc1aa96f58facf455b05d204b3bb066ba65c) Thanks [@NotoriousTechWorker](https://github.com/NotoriousTechWorker)! - Remove duplicate exports

- Updated dependencies [[`783edc1aa96f58facf455b05d204b3bb066ba65c`](https://github.com/wso2/identity-apps/commit/783edc1aa96f58facf455b05d204b3bb066ba65c)]:
  - @wso2is/admin.applications.v1@2.42.24
  - @wso2is/admin.core.v1@2.57.6

## 1.6.3

### Patch Changes

- [#10197](https://github.com/wso2/identity-apps/pull/10197) [`efdbe1f5d9b50bb492883db7f39c8b4c858c6423`](https://github.com/wso2/identity-apps/commit/efdbe1f5d9b50bb492883db7f39c8b4c858c6423) Thanks [@NotoriousTechWorker](https://github.com/NotoriousTechWorker)! - Remove unused dependencies

- Updated dependencies [[`efdbe1f5d9b50bb492883db7f39c8b4c858c6423`](https://github.com/wso2/identity-apps/commit/efdbe1f5d9b50bb492883db7f39c8b4c858c6423)]:
  - @wso2is/admin.applications.v1@2.42.23
  - @wso2is/admin.core.v1@2.57.3

## 1.6.2

### Patch Changes

- [#9891](https://github.com/wso2/identity-apps/pull/9891) [`64e059c49d13c18c390d22644330c34276857a76`](https://github.com/wso2/identity-apps/commit/64e059c49d13c18c390d22644330c34276857a76) Thanks [@VivekVinushanth](https://github.com/VivekVinushanth)! - Remove unified profiles and introduce display name

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.55.7
  - @wso2is/admin.applications.v1@2.41.32

## 1.6.1

### Patch Changes

- [#9875](https://github.com/wso2/identity-apps/pull/9875) [`75dc24fe314a0c3e90fba9b52eb2974801bd464d`](https://github.com/wso2/identity-apps/commit/75dc24fe314a0c3e90fba9b52eb2974801bd464d) Thanks [@RavindiFernando](https://github.com/RavindiFernando)! - Revert Axios and SDK version bumps

- Updated dependencies [[`c834b18928cdfc09710c5e7067668206d006e68a`](https://github.com/wso2/identity-apps/commit/c834b18928cdfc09710c5e7067668206d006e68a), [`877d726905edf898c33c615cd887f8ed0a071a0e`](https://github.com/wso2/identity-apps/commit/877d726905edf898c33c615cd887f8ed0a071a0e), [`75dc24fe314a0c3e90fba9b52eb2974801bd464d`](https://github.com/wso2/identity-apps/commit/75dc24fe314a0c3e90fba9b52eb2974801bd464d), [`b75bb804c799c0e795e8580d35eedb8993d0ecc4`](https://github.com/wso2/identity-apps/commit/b75bb804c799c0e795e8580d35eedb8993d0ecc4)]:
  - @wso2is/admin.applications.v1@2.41.28
  - @wso2is/admin.core.v1@2.55.3
  - @wso2is/access-control@3.5.3
  - @wso2is/core@2.12.10

## 1.6.0

### Minor Changes

- [#9851](https://github.com/wso2/identity-apps/pull/9851) [`889ba146a770d03968eed6bd8ecdf9b2f41df5e4`](https://github.com/wso2/identity-apps/commit/889ba146a770d03968eed6bd8ecdf9b2f41df5e4) Thanks [@VivekVinushanth](https://github.com/VivekVinushanth)! - improve cds ux

### Patch Changes

- Updated dependencies [[`06f2828341ff02da1d328e9cb9c03a2c0038c324`](https://github.com/wso2/identity-apps/commit/06f2828341ff02da1d328e9cb9c03a2c0038c324), [`889ba146a770d03968eed6bd8ecdf9b2f41df5e4`](https://github.com/wso2/identity-apps/commit/889ba146a770d03968eed6bd8ecdf9b2f41df5e4)]:
  - @wso2is/admin.applications.v1@2.41.25
  - @wso2is/admin.core.v1@2.55.0

## 1.5.0

### Minor Changes

- [#9691](https://github.com/wso2/identity-apps/pull/9691) [`379ee617965223d218f80b41c51b1125a672f7e9`](https://github.com/wso2/identity-apps/commit/379ee617965223d218f80b41c51b1125a672f7e9) Thanks [@VivekVinushanth](https://github.com/VivekVinushanth)! - Fix cds enable

### Patch Changes

- Updated dependencies [[`7875b8053d9af4ca38138818bf15596946c83ebe`](https://github.com/wso2/identity-apps/commit/7875b8053d9af4ca38138818bf15596946c83ebe), [`89273a887431c2e7e2bf346bc166dea0667cfc45`](https://github.com/wso2/identity-apps/commit/89273a887431c2e7e2bf346bc166dea0667cfc45)]:
  - @wso2is/admin.applications.v1@2.41.13
  - @wso2is/admin.core.v1@2.54.7

## 1.4.0

### Minor Changes

- [#9651](https://github.com/wso2/identity-apps/pull/9651) [`d034eb37fd3d1e9c16570d89bd01381303570be7`](https://github.com/wso2/identity-apps/commit/d034eb37fd3d1e9c16570d89bd01381303570be7) Thanks [@VivekVinushanth](https://github.com/VivekVinushanth)! - Add profile attributes support for cds

### Patch Changes

- Updated dependencies [[`d034eb37fd3d1e9c16570d89bd01381303570be7`](https://github.com/wso2/identity-apps/commit/d034eb37fd3d1e9c16570d89bd01381303570be7), [`9c98499dd77a7ac7d4f30be22710342f4e000257`](https://github.com/wso2/identity-apps/commit/9c98499dd77a7ac7d4f30be22710342f4e000257)]:
  - @wso2is/admin.core.v1@2.54.0
  - @wso2is/admin.applications.v1@2.41.8

## 1.3.0

### Minor Changes

- [#9626](https://github.com/wso2/identity-apps/pull/9626) [`e170e8b339e5d52b509c0ace9dafaf04a60bc41f`](https://github.com/wso2/identity-apps/commit/e170e8b339e5d52b509c0ace9dafaf04a60bc41f) Thanks [@VivekVinushanth](https://github.com/VivekVinushanth)! - add cds unification rules

### Patch Changes

- Updated dependencies [[`e170e8b339e5d52b509c0ace9dafaf04a60bc41f`](https://github.com/wso2/identity-apps/commit/e170e8b339e5d52b509c0ace9dafaf04a60bc41f)]:
  - @wso2is/admin.core.v1@2.53.0

## 1.2.0

### Minor Changes

- [#9608](https://github.com/wso2/identity-apps/pull/9608) [`b741e9f50c869949a986ef34fe6fde1539908d50`](https://github.com/wso2/identity-apps/commit/b741e9f50c869949a986ef34fe6fde1539908d50) Thanks [@VivekVinushanth](https://github.com/VivekVinushanth)! - Improve cds sidepanels

### Patch Changes

- Updated dependencies [[`b741e9f50c869949a986ef34fe6fde1539908d50`](https://github.com/wso2/identity-apps/commit/b741e9f50c869949a986ef34fe6fde1539908d50)]:
  - @wso2is/admin.core.v1@2.52.0

## 1.1.0

### Minor Changes

- [#9593](https://github.com/wso2/identity-apps/pull/9593) [`90460f77442dd987d1564dfe8e40ddf9e6fd5060`](https://github.com/wso2/identity-apps/commit/90460f77442dd987d1564dfe8e40ddf9e6fd5060) Thanks [@VivekVinushanth](https://github.com/VivekVinushanth)! - Onboard cds

### Patch Changes

- Updated dependencies [[`90460f77442dd987d1564dfe8e40ddf9e6fd5060`](https://github.com/wso2/identity-apps/commit/90460f77442dd987d1564dfe8e40ddf9e6fd5060)]:
  - @wso2is/admin.core.v1@2.51.0
