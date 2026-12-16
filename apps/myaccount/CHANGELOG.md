# @wso2is/myaccount

## 4.6.6

### Patch Changes

- [#11058](https://github.com/wso2/identity-apps/pull/11058) [`98de41d6f49eca4a46f2c689a26b55e71982662d`](https://github.com/wso2/identity-apps/commit/98de41d6f49eca4a46f2c689a26b55e71982662d) Thanks [@VIHANGAGIT](https://github.com/VIHANGAGIT)! - Publish Maven releases to Nexus 3 at maven.choreolabs.com

## 4.6.5

### Patch Changes

- [#11010](https://github.com/wso2/identity-apps/pull/11010) [`b4642eed0f244bb6f87a562af85c98995d1b368a`](https://github.com/wso2/identity-apps/commit/b4642eed0f244bb6f87a562af85c98995d1b368a) Thanks [@AmshikaH](https://github.com/AmshikaH)! - Align the special character check in the password validation indicators with the server rule

- Updated dependencies [[`b4642eed0f244bb6f87a562af85c98995d1b368a`](https://github.com/wso2/identity-apps/commit/b4642eed0f244bb6f87a562af85c98995d1b368a)]:
  - @wso2is/react-components@2.10.8

## 4.6.4

### Patch Changes

- [#11022](https://github.com/wso2/identity-apps/pull/11022) [`389cbace811bacb0659b4f7c12f9d4a619a74074`](https://github.com/wso2/identity-apps/commit/389cbace811bacb0659b4f7c12f9d4a619a74074) Thanks [@ManadaHerath](https://github.com/ManadaHerath)! - Keep the values of hidden sub-attributes when updating complex multi-valued attributes in the user profile.

## 4.6.3

### Patch Changes

- [#10968](https://github.com/wso2/identity-apps/pull/10968) [`54281cb05440f618afaff041165ddbaf706ce548`](https://github.com/wso2/identity-apps/commit/54281cb05440f618afaff041165ddbaf706ce548) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Improve the login page background image: validate the image URL, cover the viewport on long pages, and apply the background styles only when an image is set

- Updated dependencies [[`54281cb05440f618afaff041165ddbaf706ce548`](https://github.com/wso2/identity-apps/commit/54281cb05440f618afaff041165ddbaf706ce548)]:
  - @wso2is/common.branding.v1@2.31.1

## 4.6.2

### Patch Changes

- [#10933](https://github.com/wso2/identity-apps/pull/10933) [`a3175ece261531487da7e0c0972396b914e44037`](https://github.com/wso2/identity-apps/commit/a3175ece261531487da7e0c0972396b914e44037) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Add the `[myaccount.personal_info] hidden_attributes` config to hide attributes from the My Account profile, such as Enterprise attributes in migrated environments that duplicate a core attribute

## 4.6.1

### Patch Changes

- [#10941](https://github.com/wso2/identity-apps/pull/10941) [`b86c49e061f718e50e84136d6a29baa1efeba9bc`](https://github.com/wso2/identity-apps/commit/b86c49e061f718e50e84136d6a29baa1efeba9bc) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Remove the user store domain from generated device names in the device lists

## 4.6.0

### Minor Changes

- [#10930](https://github.com/wso2/identity-apps/pull/10930) [`46fff723a942f682784140f5042679959d9c8c9e`](https://github.com/wso2/identity-apps/commit/46fff723a942f682784140f5042679959d9c8c9e) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Add self device registration through the device registration flow

### Patch Changes

- Updated dependencies [[`46fff723a942f682784140f5042679959d9c8c9e`](https://github.com/wso2/identity-apps/commit/46fff723a942f682784140f5042679959d9c8c9e)]:
  - @wso2is/i18n@2.63.0

## 4.5.3

### Patch Changes

- [#10905](https://github.com/wso2/identity-apps/pull/10905) [`602315c0ab1226fc707b37ed1794e949e96a3e90`](https://github.com/wso2/identity-apps/commit/602315c0ab1226fc707b37ed1794e949e96a3e90) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Upgrade axios to 1.20.0 and the Asgardeo SDKs to @asgardeo/auth-react 5.6.3 and @asgardeo/auth-spa 3.5.3

## 4.5.2

### Patch Changes

- [#10889](https://github.com/wso2/identity-apps/pull/10889) [`f589a3cd0e785abe8de64d775f701cb436673257`](https://github.com/wso2/identity-apps/commit/f589a3cd0e785abe8de64d775f701cb436673257) Thanks [@hwupathum](https://github.com/hwupathum)! - Consolidate open dependabot npm dependency bumps:

  - js-yaml 3.13.1 -> 3.15.0 (modules/core)
  - axios 1.7.9 -> 1.18.0 (features/admin.copilot.v1)
  - simple-git 1.129.0 -> 3.36.0 (root devDependency)
  - storybook 9.1.9 -> 9.1.19 (root devDependency)
  - @storybook/react-webpack5 9.1.9 -> 9.1.19 (root devDependency, kept in sync with `storybook`)
  - fast-xml-parser 3.15.0 -> 5.7.0 (root devDependency)
  - immutable 5.1.6 -> 5.1.9 (transitive, lockfile update)
  - @babel/core 7.29.0 -> 7.29.7 (transitive, lockfile update; matches the version master already resolves)
  - joi 17.13.3 -> 17.13.9 (transitive, lockfile update)
  - dompurify 3.4.11 -> 3.4.17 (transitive, lockfile update)

- Updated dependencies [[`f589a3cd0e785abe8de64d775f701cb436673257`](https://github.com/wso2/identity-apps/commit/f589a3cd0e785abe8de64d775f701cb436673257)]:
  - @wso2is/core@2.13.8
  - @wso2is/validation@2.4.5

## 4.5.1

### Patch Changes

- [#10856](https://github.com/wso2/identity-apps/pull/10856) [`e8c0896f2a39a7fa287cc01f549c6471607162f8`](https://github.com/wso2/identity-apps/commit/e8c0896f2a39a7fa287cc01f549c6471607162f8) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Show the devices that shared users inherit from their resident organization as read only

- Updated dependencies [[`e8c0896f2a39a7fa287cc01f549c6471607162f8`](https://github.com/wso2/identity-apps/commit/e8c0896f2a39a7fa287cc01f549c6471607162f8)]:
  - @wso2is/i18n@2.58.4

## 4.5.0

### Minor Changes

- [#10840](https://github.com/wso2/identity-apps/pull/10840) [`9396352cb4a9f5215f298b035074d433ecfa12f5`](https://github.com/wso2/identity-apps/commit/9396352cb4a9f5215f298b035074d433ecfa12f5) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Add self-service device management to My Account

### Patch Changes

- Updated dependencies [[`9396352cb4a9f5215f298b035074d433ecfa12f5`](https://github.com/wso2/identity-apps/commit/9396352cb4a9f5215f298b035074d433ecfa12f5)]:
  - @wso2is/i18n@2.56.0

## 4.4.4

### Patch Changes

- [#10809](https://github.com/wso2/identity-apps/pull/10809) [`4250b3c9a0ab341411f1e6217964dc3479299d0b`](https://github.com/wso2/identity-apps/commit/4250b3c9a0ab341411f1e6217964dc3479299d0b) Thanks [@ManadaHerath](https://github.com/ManadaHerath)! - Add the Incode connection logo and flow builder icon

- Updated dependencies [[`4250b3c9a0ab341411f1e6217964dc3479299d0b`](https://github.com/wso2/identity-apps/commit/4250b3c9a0ab341411f1e6217964dc3479299d0b)]:
  - @wso2is/theme@2.11.3

## 4.4.3

### Patch Changes

- [#10614](https://github.com/wso2/identity-apps/pull/10614) [`cdf04d8ce7e53b0086321a66f4909ffba17c67ab`](https://github.com/wso2/identity-apps/commit/cdf04d8ce7e53b0086321a66f4909ffba17c67ab) Thanks [@VIHANGAGIT](https://github.com/VIHANGAGIT)! - Add console support for the Daon TrustX connection templates: hide the tabs the templates do not use,
  resolve the registration and recovery redirect URIs in the create wizard help panel, and ship the
  connection logo
- Updated dependencies [[`cdf04d8ce7e53b0086321a66f4909ffba17c67ab`](https://github.com/wso2/identity-apps/commit/cdf04d8ce7e53b0086321a66f4909ffba17c67ab)]:
  - @wso2is/theme@2.11.1

## 4.4.2

### Patch Changes

- [#10651](https://github.com/wso2/identity-apps/pull/10651) [`3694e431ce7255f87924ae5d6312b13415902f33`](https://github.com/wso2/identity-apps/commit/3694e431ce7255f87924ae5d6312b13415902f33) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Add proxy_context_path support for console and myaccount apps

## 4.4.1

### Patch Changes

- [#10599](https://github.com/wso2/identity-apps/pull/10599) [`4b360cbb7575caa5fb184b07a67de613f031997a`](https://github.com/wso2/identity-apps/commit/4b360cbb7575caa5fb184b07a67de613f031997a) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Improve locale field in myaccount app to list all locales

## 4.4.0

### Minor Changes

- [#10431](https://github.com/wso2/identity-apps/pull/10431) [`7900686092940a4f64f79a98642597a70172f1cb`](https://github.com/wso2/identity-apps/commit/7900686092940a4f64f79a98642597a70172f1cb) Thanks [@raviendalpatadu](https://github.com/raviendalpatadu)! - Add multi-device support for push authentication

### Patch Changes

- Updated dependencies [[`8f5d3fd4df580bdc261480a14cb9d1d0ba981f62`](https://github.com/wso2/identity-apps/commit/8f5d3fd4df580bdc261480a14cb9d1d0ba981f62), [`7900686092940a4f64f79a98642597a70172f1cb`](https://github.com/wso2/identity-apps/commit/7900686092940a4f64f79a98642597a70172f1cb), [`5dd6c52261fe099eb7e21fe17a61684faadc900a`](https://github.com/wso2/identity-apps/commit/5dd6c52261fe099eb7e21fe17a61684faadc900a)]:
  - @wso2is/i18n@2.44.0

## 4.3.11

### Patch Changes

- [#10494](https://github.com/wso2/identity-apps/pull/10494) [`0d0af7d35586a9280d7a1a99e35148cdf837ab9f`](https://github.com/wso2/identity-apps/commit/0d0af7d35586a9280d7a1a99e35148cdf837ab9f) Thanks [@hwupathum](https://github.com/hwupathum)! - Update consent API uri

## 4.3.10

### Patch Changes

- [#10471](https://github.com/wso2/identity-apps/pull/10471) [`332bfac5067a0b3c21794a24a3c4a2c05fbef6f3`](https://github.com/wso2/identity-apps/commit/332bfac5067a0b3c21794a24a3c4a2c05fbef6f3) Thanks [@Miranlfk](https://github.com/Miranlfk)! - Add a dedicated loading state to the danger zone revert button and prevent the revert request from racing with the update request on governance configuration pages.

## 4.3.9

### Patch Changes

- [#10444](https://github.com/wso2/identity-apps/pull/10444) [`5591da87a12f72f05d60a131d325ca7dc409af6b`](https://github.com/wso2/identity-apps/commit/5591da87a12f72f05d60a131d325ca7dc409af6b) Thanks [@savindi7](https://github.com/savindi7)! - Add tenant ID field in Microsoft Connection.

- Updated dependencies [[`5591da87a12f72f05d60a131d325ca7dc409af6b`](https://github.com/wso2/identity-apps/commit/5591da87a12f72f05d60a131d325ca7dc409af6b)]:
  - @wso2is/i18n@2.43.7
  - @wso2is/theme@2.10.7

## 4.3.8

### Patch Changes

- [#10438](https://github.com/wso2/identity-apps/pull/10438) [`202d2372fafa3283f7f41b68683ad2b69492fdc1`](https://github.com/wso2/identity-apps/commit/202d2372fafa3283f7f41b68683ad2b69492fdc1) Thanks [@NipuniBhagya](https://github.com/NipuniBhagya)! - Refactor super tenant resolution logic in Console and My Account

- Updated dependencies [[`5036ddbed5a42d6bbee5880fb81c0626b510580f`](https://github.com/wso2/identity-apps/commit/5036ddbed5a42d6bbee5880fb81c0626b510580f)]:
  - @wso2is/i18n@2.43.5

## 4.3.7

### Patch Changes

- [#10424](https://github.com/wso2/identity-apps/pull/10424) [`d613370ee9bea4e28642aa1f43da09270c3919db`](https://github.com/wso2/identity-apps/commit/d613370ee9bea4e28642aa1f43da09270c3919db) Thanks [@savindi7](https://github.com/savindi7)! - Update My Account styles.

## 4.3.6

### Patch Changes

- [#10402](https://github.com/wso2/identity-apps/pull/10402) [`400a055697a394b1e53b72c71cbf00196357718e`](https://github.com/wso2/identity-apps/commit/400a055697a394b1e53b72c71cbf00196357718e) Thanks [@savindi7](https://github.com/savindi7)! - Remove unused pre-loader.css file.

## 4.3.5

### Patch Changes

- [#10393](https://github.com/wso2/identity-apps/pull/10393) [`097524fc6fdeb7e7a1f521920bee48c6de11f2f5`](https://github.com/wso2/identity-apps/commit/097524fc6fdeb7e7a1f521920bee48c6de11f2f5) Thanks [@savindi7](https://github.com/savindi7)! - Bump all app versions.

* [#10387](https://github.com/wso2/identity-apps/pull/10387) [`828551c05cf9df33e51508fc5402f494881c714d`](https://github.com/wso2/identity-apps/commit/828551c05cf9df33e51508fc5402f494881c714d) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Use defined home route path in the root route in myaccount

## 4.3.4

### Patch Changes

- [#10383](https://github.com/wso2/identity-apps/pull/10383) [`17a0486041eef1a4d34df0361fca7a862954fc2d`](https://github.com/wso2/identity-apps/commit/17a0486041eef1a4d34df0361fca7a862954fc2d) Thanks [@savindi7](https://github.com/savindi7)! - Update Header styles.

## 4.3.3

### Patch Changes

- [#10249](https://github.com/wso2/identity-apps/pull/10249) [`58f4a671d7ea3620d2b248f0773573b4521dad60`](https://github.com/wso2/identity-apps/commit/58f4a671d7ea3620d2b248f0773573b4521dad60) Thanks [@savindi7](https://github.com/savindi7)! - Update product branding.

- Updated dependencies [[`58f4a671d7ea3620d2b248f0773573b4521dad60`](https://github.com/wso2/identity-apps/commit/58f4a671d7ea3620d2b248f0773573b4521dad60)]:
  - @wso2is/theme@2.10.5

## 4.3.2

### Patch Changes

- [#10329](https://github.com/wso2/identity-apps/pull/10329) [`3b9b7c925601820a0105f0c016bb288cfda2f5b0`](https://github.com/wso2/identity-apps/commit/3b9b7c925601820a0105f0c016bb288cfda2f5b0) Thanks [@hwupathum](https://github.com/hwupathum)! - Add preference management management UI

- Updated dependencies [[`3b9b7c925601820a0105f0c016bb288cfda2f5b0`](https://github.com/wso2/identity-apps/commit/3b9b7c925601820a0105f0c016bb288cfda2f5b0)]:
  - @wso2is/i18n@2.42.3

## 4.3.1

### Patch Changes

- [#10323](https://github.com/wso2/identity-apps/pull/10323) [`b455f6cf1c5235a326b3e64c24abd93c460ac3d3`](https://github.com/wso2/identity-apps/commit/b455f6cf1c5235a326b3e64c24abd93c460ac3d3) Thanks [@hwupathum](https://github.com/hwupathum)! - Fix consents UI configs

- Updated dependencies [[`8137a2c71bf3875adc38bfa40a4d0791789974d1`](https://github.com/wso2/identity-apps/commit/8137a2c71bf3875adc38bfa40a4d0791789974d1)]:
  - @wso2is/i18n@2.42.1

## 4.3.0

### Minor Changes

- [#10304](https://github.com/wso2/identity-apps/pull/10304) [`6ef23019c6c3d04ebcb9bbe5379075bce65ca30f`](https://github.com/wso2/identity-apps/commit/6ef23019c6c3d04ebcb9bbe5379075bce65ca30f) Thanks [@Shazaanashraff](https://github.com/Shazaanashraff)! - Add Dutch (nl-NL) language translations for the authentication portal, recovery portal, accounts portal, x509 certificate authentication portal, console and myaccount

### Patch Changes

- Updated dependencies [[`6ef23019c6c3d04ebcb9bbe5379075bce65ca30f`](https://github.com/wso2/identity-apps/commit/6ef23019c6c3d04ebcb9bbe5379075bce65ca30f)]:
  - @wso2is/i18n@2.42.0

## 4.2.3

### Patch Changes

- [#10317](https://github.com/wso2/identity-apps/pull/10317) [`77e6e9244500674b29d03af82abfacad43b117c4`](https://github.com/wso2/identity-apps/commit/77e6e9244500674b29d03af82abfacad43b117c4) Thanks [@Malith-19](https://github.com/Malith-19)! - Update the apple totp app link.

## 4.2.2

### Patch Changes

- [#10313](https://github.com/wso2/identity-apps/pull/10313) [`99e9a4d928211d9616b48d7a03bed71331968f6c`](https://github.com/wso2/identity-apps/commit/99e9a4d928211d9616b48d7a03bed71331968f6c) Thanks [@hwupathum](https://github.com/hwupathum)! - Fix UI issues in policy consent UI

- Updated dependencies [[`ac975d561432967173e01ca6242e27bf2259c455`](https://github.com/wso2/identity-apps/commit/ac975d561432967173e01ca6242e27bf2259c455), [`99e9a4d928211d9616b48d7a03bed71331968f6c`](https://github.com/wso2/identity-apps/commit/99e9a4d928211d9616b48d7a03bed71331968f6c)]:
  - @wso2is/i18n@2.41.3

## 4.2.1

### Patch Changes

- [#10308](https://github.com/wso2/identity-apps/pull/10308) [`98543ddc65499bd5fb7671c4994a91fa001ed614`](https://github.com/wso2/identity-apps/commit/98543ddc65499bd5fb7671c4994a91fa001ed614) Thanks [@hwupathum](https://github.com/hwupathum)! - Add policy consent management related UIs

- Updated dependencies [[`98543ddc65499bd5fb7671c4994a91fa001ed614`](https://github.com/wso2/identity-apps/commit/98543ddc65499bd5fb7671c4994a91fa001ed614)]:
  - @wso2is/core@2.13.3

## 4.2.0

### Minor Changes

- [#10286](https://github.com/wso2/identity-apps/pull/10286) [`ae1042b0dc0214dd9a5fbddb9d1b05194cb814c0`](https://github.com/wso2/identity-apps/commit/ae1042b0dc0214dd9a5fbddb9d1b05194cb814c0) Thanks [@hwupathum](https://github.com/hwupathum)! - Add consent management related features

### Patch Changes

- Updated dependencies [[`ae1042b0dc0214dd9a5fbddb9d1b05194cb814c0`](https://github.com/wso2/identity-apps/commit/ae1042b0dc0214dd9a5fbddb9d1b05194cb814c0)]:
  - @wso2is/common.branding.v1@2.28.4
  - @wso2is/i18n@2.41.2

## 4.1.29

### Patch Changes

- [#10297](https://github.com/wso2/identity-apps/pull/10297) [`c4f86e4adf5f3cb9c47024a4fc6d60ad83241ad7`](https://github.com/wso2/identity-apps/commit/c4f86e4adf5f3cb9c47024a4fc6d60ad83241ad7) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Fix console maven release build

## 4.1.28

### Patch Changes

- [#10295](https://github.com/wso2/identity-apps/pull/10295) [`30700a694dbf0be23a13c5f7b28ccfba7d6c4449`](https://github.com/wso2/identity-apps/commit/30700a694dbf0be23a13c5f7b28ccfba7d6c4449) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Close silent failure points of the release workflow

## 4.1.27

### Patch Changes

- [#10285](https://github.com/wso2/identity-apps/pull/10285) [`86edd97f85adc0496cc78ec2a8c8d1db7c434006`](https://github.com/wso2/identity-apps/commit/86edd97f85adc0496cc78ec2a8c8d1db7c434006) Thanks [@savindi7](https://github.com/savindi7)! - Add Changeset for revert branding PR changes.

- Updated dependencies [[`1b282113955a70809c1beb686757845a894bc512`](https://github.com/wso2/identity-apps/commit/1b282113955a70809c1beb686757845a894bc512), [`86edd97f85adc0496cc78ec2a8c8d1db7c434006`](https://github.com/wso2/identity-apps/commit/86edd97f85adc0496cc78ec2a8c8d1db7c434006)]:
  - @wso2is/i18n@2.41.1
  - @wso2is/theme@2.10.3

## 4.1.26

### Patch Changes

- [#10272](https://github.com/wso2/identity-apps/pull/10272) [`80f84ddeb8e4a73882f889b48660824ad364e30f`](https://github.com/wso2/identity-apps/commit/80f84ddeb8e4a73882f889b48660824ad364e30f) Thanks [@savindi7](https://github.com/savindi7)! - Update Branding logos.

- Updated dependencies [[`80f84ddeb8e4a73882f889b48660824ad364e30f`](https://github.com/wso2/identity-apps/commit/80f84ddeb8e4a73882f889b48660824ad364e30f)]:
  - @wso2is/theme@2.10.2

## 4.1.25

### Patch Changes

- [#10250](https://github.com/wso2/identity-apps/pull/10250) [`ba3ab8dd9bf2548d3a4c02da71d90cfddf0f6de6`](https://github.com/wso2/identity-apps/commit/ba3ab8dd9bf2548d3a4c02da71d90cfddf0f6de6) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Unify in-house form libraries

- Updated dependencies [[`ba3ab8dd9bf2548d3a4c02da71d90cfddf0f6de6`](https://github.com/wso2/identity-apps/commit/ba3ab8dd9bf2548d3a4c02da71d90cfddf0f6de6)]:
  - @wso2is/forms@2.10.3

## 4.1.24

### Patch Changes

- [#10239](https://github.com/wso2/identity-apps/pull/10239) [`63d41fe8acdaec032e340ffe42e8596fc26baad9`](https://github.com/wso2/identity-apps/commit/63d41fe8acdaec032e340ffe42e8596fc26baad9) Thanks [@NotoriousTechWorker](https://github.com/NotoriousTechWorker)! - Remove unused dev dependencies

* [#10241](https://github.com/wso2/identity-apps/pull/10241) [`0ff7cdd4e8c8d35d63080e867f0af18e0907ad56`](https://github.com/wso2/identity-apps/commit/0ff7cdd4e8c8d35d63080e867f0af18e0907ad56) Thanks [@NotoriousTechWorker](https://github.com/NotoriousTechWorker)! - Migrate myaccount app to vite

## 4.1.23

### Patch Changes

- [#10235](https://github.com/wso2/identity-apps/pull/10235) [`2721c0a576d38e16a6f5dceca4d61f88f6510147`](https://github.com/wso2/identity-apps/commit/2721c0a576d38e16a6f5dceca4d61f88f6510147) Thanks [@NotoriousTechWorker](https://github.com/NotoriousTechWorker)! - Remove unused dependencies

## 4.1.22

### Patch Changes

- [#10231](https://github.com/wso2/identity-apps/pull/10231) [`fb88f19e4099e71f42bb9a0d286b53e045eca9d0`](https://github.com/wso2/identity-apps/commit/fb88f19e4099e71f42bb9a0d286b53e045eca9d0) Thanks [@NotoriousTechWorker](https://github.com/NotoriousTechWorker)! - Remove unused exports

## 4.1.21

### Patch Changes

- [#10223](https://github.com/wso2/identity-apps/pull/10223) [`7d6c89fe5e01a71db518ba2ae0b7f527e37dfd1f`](https://github.com/wso2/identity-apps/commit/7d6c89fe5e01a71db518ba2ae0b7f527e37dfd1f) Thanks [@NotoriousTechWorker](https://github.com/NotoriousTechWorker)! - Remove unused exported enum members and unlisted dependencies

## 4.1.20

### Patch Changes

- [#10219](https://github.com/wso2/identity-apps/pull/10219) [`783edc1aa96f58facf455b05d204b3bb066ba65c`](https://github.com/wso2/identity-apps/commit/783edc1aa96f58facf455b05d204b3bb066ba65c) Thanks [@NotoriousTechWorker](https://github.com/NotoriousTechWorker)! - Remove duplicate exports

- Updated dependencies [[`783edc1aa96f58facf455b05d204b3bb066ba65c`](https://github.com/wso2/identity-apps/commit/783edc1aa96f58facf455b05d204b3bb066ba65c)]:
  - @wso2is/forms@2.3.27

## 4.1.19

### Patch Changes

- [#10212](https://github.com/wso2/identity-apps/pull/10212) [`49e1a4ac7b047b2e5f6f75e3958831a889407859`](https://github.com/wso2/identity-apps/commit/49e1a4ac7b047b2e5f6f75e3958831a889407859) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Enhance feature checks for account linking feature

## 4.1.18

### Patch Changes

- [#10208](https://github.com/wso2/identity-apps/pull/10208) [`acee8bcc6cde7d212cf28a40ccde208768643c53`](https://github.com/wso2/identity-apps/commit/acee8bcc6cde7d212cf28a40ccde208768643c53) Thanks [@RavindiFernando](https://github.com/RavindiFernando)! - update @asgardeo/auth-react dependency to version 5.6.1

## 4.1.17

### Patch Changes

- [#10199](https://github.com/wso2/identity-apps/pull/10199) [`8b5c2d0feea5f6335ab9b27e7d661e0a2a813452`](https://github.com/wso2/identity-apps/commit/8b5c2d0feea5f6335ab9b27e7d661e0a2a813452) Thanks [@NotoriousTechWorker](https://github.com/NotoriousTechWorker)! - Fix build errors

## 4.1.16

### Patch Changes

- [#10197](https://github.com/wso2/identity-apps/pull/10197) [`efdbe1f5d9b50bb492883db7f39c8b4c858c6423`](https://github.com/wso2/identity-apps/commit/efdbe1f5d9b50bb492883db7f39c8b4c858c6423) Thanks [@NotoriousTechWorker](https://github.com/NotoriousTechWorker)! - Remove unused dependencies

- Updated dependencies [[`efdbe1f5d9b50bb492883db7f39c8b4c858c6423`](https://github.com/wso2/identity-apps/commit/efdbe1f5d9b50bb492883db7f39c8b4c858c6423)]:
  - @wso2is/admin.organizations.v1@2.28.4

## 4.1.15

### Patch Changes

- [#10195](https://github.com/wso2/identity-apps/pull/10195) [`d523920c1cc4f169e1c4afab767a67925e0811e3`](https://github.com/wso2/identity-apps/commit/d523920c1cc4f169e1c4afab767a67925e0811e3) Thanks [@NotoriousTechWorker](https://github.com/NotoriousTechWorker)! - Move dependencies to pnpm catalog

## 4.1.14

### Patch Changes

- [#10191](https://github.com/wso2/identity-apps/pull/10191) [`b9e6800caaa5314f028ac61b00e2906bde20b359`](https://github.com/wso2/identity-apps/commit/b9e6800caaa5314f028ac61b00e2906bde20b359) Thanks [@NotoriousTechWorker](https://github.com/NotoriousTechWorker)! - Remove unused files in `identity-apps` project

## 4.1.13

### Patch Changes

- [#10179](https://github.com/wso2/identity-apps/pull/10179) [`7a45b8862c5ec081691f5b9269a85f48bf662caa`](https://github.com/wso2/identity-apps/commit/7a45b8862c5ec081691f5b9269a85f48bf662caa) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Remove deprecated feature modules and unused code

## 4.1.12

### Patch Changes

- [#10158](https://github.com/wso2/identity-apps/pull/10158) [`1defa5e08666c1223fe3f39e18e6c06fedb3974a`](https://github.com/wso2/identity-apps/commit/1defa5e08666c1223fe3f39e18e6c06fedb3974a) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Upgrade pnpm to v10 (latest)

## 4.1.11

### Patch Changes

- [#10142](https://github.com/wso2/identity-apps/pull/10142) [`14de41b658ba6b91ef6ac0b8ee5f947a046da967`](https://github.com/wso2/identity-apps/commit/14de41b658ba6b91ef6ac0b8ee5f947a046da967) Thanks [@github-actions](https://github.com/apps/github-actions)! - Show new password API error response when password update fails

## 4.1.10

### Patch Changes

- [#10090](https://github.com/wso2/identity-apps/pull/10090) [`737246c00a28b8582a5100e854550de03c18b0a3`](https://github.com/wso2/identity-apps/commit/737246c00a28b8582a5100e854550de03c18b0a3) Thanks [@github-actions](https://github.com/apps/github-actions)! - Fix IDP logo icon inconsistency

* [#10130](https://github.com/wso2/identity-apps/pull/10130) [`8ffe97ffe949b7846fb511dea88ff4672faf7001`](https://github.com/wso2/identity-apps/commit/8ffe97ffe949b7846fb511dea88ff4672faf7001) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Migrate `identity-apps` to nx 21

* Updated dependencies [[`737246c00a28b8582a5100e854550de03c18b0a3`](https://github.com/wso2/identity-apps/commit/737246c00a28b8582a5100e854550de03c18b0a3), [`8ffe97ffe949b7846fb511dea88ff4672faf7001`](https://github.com/wso2/identity-apps/commit/8ffe97ffe949b7846fb511dea88ff4672faf7001)]:
  - @wso2is/theme@2.10.1
  - @wso2is/react-components@2.10.1
  - @wso2is/access-control@3.5.7
  - @wso2is/validation@2.4.4
  - @wso2is/core@2.13.1

## 4.1.9

### Patch Changes

- [#10110](https://github.com/wso2/identity-apps/pull/10110) [`40ad448baf71d68d4a854a771215e246b47164d0`](https://github.com/wso2/identity-apps/commit/40ad448baf71d68d4a854a771215e246b47164d0) Thanks [@github-actions](https://github.com/apps/github-actions)! - Fix primary mobile number delete icon enabled when mobile number is marked as required in MyAccount

- Updated dependencies [[`dd01f38682fd189b94802e06b3473a312c1bf7b1`](https://github.com/wso2/identity-apps/commit/dd01f38682fd189b94802e06b3473a312c1bf7b1)]:
  - @wso2is/access-control@3.5.6

## 4.1.8

### Patch Changes

- [#10098](https://github.com/wso2/identity-apps/pull/10098) [`77852b794dd5b1c85fd82357e5157ad69d0be7fa`](https://github.com/wso2/identity-apps/commit/77852b794dd5b1c85fd82357e5157ad69d0be7fa) Thanks [@github-actions](https://github.com/apps/github-actions)! - Update logos in identity server portal UIs

- Updated dependencies [[`77852b794dd5b1c85fd82357e5157ad69d0be7fa`](https://github.com/wso2/identity-apps/commit/77852b794dd5b1c85fd82357e5157ad69d0be7fa)]:
  - @wso2is/theme@2.9.6

## 4.1.7

### Patch Changes

- [#10095](https://github.com/wso2/identity-apps/pull/10095) [`8552889ba63327114d7ca213f8ed78fcdbf5e5b1`](https://github.com/wso2/identity-apps/commit/8552889ba63327114d7ca213f8ed78fcdbf5e5b1) Thanks [@github-actions](https://github.com/apps/github-actions)! - Add tenanted wellknown endpoint support.

- Updated dependencies [[`56fa246c730d17f1f727d3286bc25ca34b05f3d9`](https://github.com/wso2/identity-apps/commit/56fa246c730d17f1f727d3286bc25ca34b05f3d9), [`a27ac0c8a6d65ac6995b5a70db973a14b32fdcfe`](https://github.com/wso2/identity-apps/commit/a27ac0c8a6d65ac6995b5a70db973a14b32fdcfe), [`c308be01f69c5ffd4d0b057a59a3a6e42292759e`](https://github.com/wso2/identity-apps/commit/c308be01f69c5ffd4d0b057a59a3a6e42292759e)]:
  - @wso2is/i18n@2.38.7
  - @wso2is/access-control@3.5.5

## 4.1.6

### Patch Changes

- [#10057](https://github.com/wso2/identity-apps/pull/10057) [`3f656293f585acc7d34a3288477e5ef4c43dcbf4`](https://github.com/wso2/identity-apps/commit/3f656293f585acc7d34a3288477e5ef4c43dcbf4) Thanks [@github-actions](https://github.com/apps/github-actions)! - Fix email verification issue

- Updated dependencies [[`3f656293f585acc7d34a3288477e5ef4c43dcbf4`](https://github.com/wso2/identity-apps/commit/3f656293f585acc7d34a3288477e5ef4c43dcbf4)]:
  - @wso2is/common.users.v1@1.1.2

## 4.1.5

### Patch Changes

- [#10046](https://github.com/wso2/identity-apps/pull/10046) [`ed27582ef2e9568fe568eb9a0db66924bb6d8a3a`](https://github.com/wso2/identity-apps/commit/ed27582ef2e9568fe568eb9a0db66924bb6d8a3a) Thanks [@github-actions](https://github.com/apps/github-actions)! - User management team UI fixes

- Updated dependencies [[`ed27582ef2e9568fe568eb9a0db66924bb6d8a3a`](https://github.com/wso2/identity-apps/commit/ed27582ef2e9568fe568eb9a0db66924bb6d8a3a)]:
  - @wso2is/common.users.v1@1.1.1

## 4.1.4

### Patch Changes

- [#10032](https://github.com/wso2/identity-apps/pull/10032) [`0bba04263ff9c829de64ad871282454572ff00fa`](https://github.com/wso2/identity-apps/commit/0bba04263ff9c829de64ad871282454572ff00fa) Thanks [@github-actions](https://github.com/apps/github-actions)! - Multiple email & mobile number display improvement

## 4.1.3

### Patch Changes

- [#10020](https://github.com/wso2/identity-apps/pull/10020) [`bcb014a1f88998b61d27632549c6e1f7a2f69811`](https://github.com/wso2/identity-apps/commit/bcb014a1f88998b61d27632549c6e1f7a2f69811) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Update application versions and core module version to the next patch version

- Updated dependencies [[`bcb014a1f88998b61d27632549c6e1f7a2f69811`](https://github.com/wso2/identity-apps/commit/bcb014a1f88998b61d27632549c6e1f7a2f69811)]:
  - @wso2is/core@2.12.13

## 4.1.2

### Patch Changes

- [#10015](https://github.com/wso2/identity-apps/pull/10015) [`05a402441d9e42c9b26045578ea7fe4201be8828`](https://github.com/wso2/identity-apps/commit/05a402441d9e42c9b26045578ea7fe4201be8828) Thanks [@github-actions](https://github.com/apps/github-actions)! - Approval task filtering by operation type and request ID UI

- Updated dependencies [[`b609194419f35a004fa33f5a80f57ffe09d5e4a4`](https://github.com/wso2/identity-apps/commit/b609194419f35a004fa33f5a80f57ffe09d5e4a4), [`05a402441d9e42c9b26045578ea7fe4201be8828`](https://github.com/wso2/identity-apps/commit/05a402441d9e42c9b26045578ea7fe4201be8828)]:
  - @wso2is/core@2.12.12
  - @wso2is/common.workflow-approvals.v1@1.0.15
  - @wso2is/i18n@2.38.3

## 4.1.1

### Patch Changes

- [#10001](https://github.com/wso2/identity-apps/pull/10001) [`103172df448a1b16f3600a111167f5b26eaad938`](https://github.com/wso2/identity-apps/commit/103172df448a1b16f3600a111167f5b26eaad938) Thanks [@github-actions](https://github.com/apps/github-actions)! - Axios and SDK version bumps and Type error fixes

## 4.1.0

### Minor Changes

- [#9921](https://github.com/wso2/identity-apps/pull/9921) [`61cd356ee61eaf81e40f4a7118c1af7a66438361`](https://github.com/wso2/identity-apps/commit/61cd356ee61eaf81e40f4a7118c1af7a66438361) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Implement Email OTP verification on claim update

### Patch Changes

- Updated dependencies [[`61cd356ee61eaf81e40f4a7118c1af7a66438361`](https://github.com/wso2/identity-apps/commit/61cd356ee61eaf81e40f4a7118c1af7a66438361)]:
  - @wso2is/common.users.v1@1.1.0
  - @wso2is/core@2.12.11
  - @wso2is/i18n@2.38.2

## 4.0.0

### Major Changes

- [#9924](https://github.com/wso2/identity-apps/pull/9924) [`cb2c85f94d7386f073e2bec84983ce4bda891a02`](https://github.com/wso2/identity-apps/commit/cb2c85f94d7386f073e2bec84983ce4bda891a02) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Prepare for next iteration

### Patch Changes

- Updated dependencies [[`cb2c85f94d7386f073e2bec84983ce4bda891a02`](https://github.com/wso2/identity-apps/commit/cb2c85f94d7386f073e2bec84983ce4bda891a02), [`9bcec65e59f18eab653c3762ac41d4e61c45e4e9`](https://github.com/wso2/identity-apps/commit/9bcec65e59f18eab653c3762ac41d4e61c45e4e9)]:
  - @wso2is/i18n@2.37.11

## 3.0.4

### Patch Changes

- [#9898](https://github.com/wso2/identity-apps/pull/9898) [`8ba669268e37c2c75809ba5cbbde403538540b0f`](https://github.com/wso2/identity-apps/commit/8ba669268e37c2c75809ba5cbbde403538540b0f) Thanks [@NutharaNR](https://github.com/NutharaNR)! - Modify pendingEmails call to honour to complex attribute type

- Updated dependencies [[`8ba669268e37c2c75809ba5cbbde403538540b0f`](https://github.com/wso2/identity-apps/commit/8ba669268e37c2c75809ba5cbbde403538540b0f), [`51d4c127b2aae10e8dbf5d16800fbd20f562458b`](https://github.com/wso2/identity-apps/commit/51d4c127b2aae10e8dbf5d16800fbd20f562458b)]:
  - @wso2is/common.users.v1@1.0.8
  - @wso2is/i18n@2.37.9

## 3.0.3

### Patch Changes

- [#9875](https://github.com/wso2/identity-apps/pull/9875) [`92ffc185ecaa5fa6f027d2b4d596f93e31577102`](https://github.com/wso2/identity-apps/commit/92ffc185ecaa5fa6f027d2b4d596f93e31577102) Thanks [@RavindiFernando](https://github.com/RavindiFernando)! - Revert: Axios and SDK version bump

* [#9875](https://github.com/wso2/identity-apps/pull/9875) [`75dc24fe314a0c3e90fba9b52eb2974801bd464d`](https://github.com/wso2/identity-apps/commit/75dc24fe314a0c3e90fba9b52eb2974801bd464d) Thanks [@RavindiFernando](https://github.com/RavindiFernando)! - Revert Axios and SDK version bumps

* Updated dependencies [[`c834b18928cdfc09710c5e7067668206d006e68a`](https://github.com/wso2/identity-apps/commit/c834b18928cdfc09710c5e7067668206d006e68a), [`877d726905edf898c33c615cd887f8ed0a071a0e`](https://github.com/wso2/identity-apps/commit/877d726905edf898c33c615cd887f8ed0a071a0e), [`75dc24fe314a0c3e90fba9b52eb2974801bd464d`](https://github.com/wso2/identity-apps/commit/75dc24fe314a0c3e90fba9b52eb2974801bd464d)]:
  - @wso2is/i18n@2.37.5
  - @wso2is/common.workflow-approvals.v1@1.0.14
  - @wso2is/admin.organizations.v1@2.28.2
  - @wso2is/common.branding.v1@2.28.3
  - @wso2is/common.users.v1@1.0.7
  - @wso2is/access-control@3.5.3
  - @wso2is/theme@2.9.5
  - @wso2is/core@2.12.10

## 3.0.2

### Patch Changes

- [#9849](https://github.com/wso2/identity-apps/pull/9849) [`8773dc284b272d8668f9051c52257549d6db97d5`](https://github.com/wso2/identity-apps/commit/8773dc284b272d8668f9051c52257549d6db97d5) Thanks [@Malith-19](https://github.com/Malith-19)! - Update the password reset confirmation message.

- Updated dependencies [[`8773dc284b272d8668f9051c52257549d6db97d5`](https://github.com/wso2/identity-apps/commit/8773dc284b272d8668f9051c52257549d6db97d5)]:
  - @wso2is/i18n@2.37.4

## 3.0.1

### Patch Changes

- [#9859](https://github.com/wso2/identity-apps/pull/9859) [`440143c068fbf44bf75a7860f1c754d4aff56a63`](https://github.com/wso2/identity-apps/commit/440143c068fbf44bf75a7860f1c754d4aff56a63) Thanks [@RavindiFernando](https://github.com/RavindiFernando)! - Axios and SDK version bump

- Updated dependencies [[`8a1e91278bc6b376e8e82bddbf94f98ceb76f6fc`](https://github.com/wso2/identity-apps/commit/8a1e91278bc6b376e8e82bddbf94f98ceb76f6fc)]:
  - @wso2is/i18n@2.37.3

## 3.0.0

### Major Changes

- [#9825](https://github.com/wso2/identity-apps/pull/9825) [`2a5a8feb389c2476e50e730a11142f78ded5aed9`](https://github.com/wso2/identity-apps/commit/2a5a8feb389c2476e50e730a11142f78ded5aed9) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Major version bump for the upcoming release

## 2.29.0

### Minor Changes

- [#9770](https://github.com/wso2/identity-apps/pull/9770) [`487fe9485a488b8272e10befdbe0a66028d388e2`](https://github.com/wso2/identity-apps/commit/487fe9485a488b8272e10befdbe0a66028d388e2) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Prepare identity apps for next iteration

## 2.28.0

### Minor Changes

- [#9763](https://github.com/wso2/identity-apps/pull/9763) [`adf78d43ea9f836c456f5f7e326e93a58a93aa73`](https://github.com/wso2/identity-apps/commit/adf78d43ea9f836c456f5f7e326e93a58a93aa73) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Prepare for identity server 7.3.0

## 2.27.0

### Minor Changes

- [#9639](https://github.com/wso2/identity-apps/pull/9639) [`ea10762573ace80ce4905ac23494ecd9ab97f7e9`](https://github.com/wso2/identity-apps/commit/ea10762573ace80ce4905ac23494ecd9ab97f7e9) Thanks [@Zeta201](https://github.com/Zeta201)! - Add support for java 21

### Patch Changes

- Updated dependencies [[`37f1eae32f0b30c5a060432e41fe5e13285aef01`](https://github.com/wso2/identity-apps/commit/37f1eae32f0b30c5a060432e41fe5e13285aef01)]:
  - @wso2is/i18n@2.34.10

## 2.26.2

### Patch Changes

- [#9357](https://github.com/wso2/identity-apps/pull/9357) [`07f6716b1fb74010d40790837f025f29195a1c0a`](https://github.com/wso2/identity-apps/commit/07f6716b1fb74010d40790837f025f29195a1c0a) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Fix CSS issue in Approvals Page in My Account app in dark theme

- Updated dependencies [[`07f6716b1fb74010d40790837f025f29195a1c0a`](https://github.com/wso2/identity-apps/commit/07f6716b1fb74010d40790837f025f29195a1c0a)]:
  - @wso2is/common.workflow-approvals.v1@1.0.13
  - @wso2is/common.branding.v1@2.28.2

## 2.26.1

### Patch Changes

- [#9692](https://github.com/wso2/identity-apps/pull/9692) [`15b2661e06810ccfc88be3fb355b1a9ea03013fe`](https://github.com/wso2/identity-apps/commit/15b2661e06810ccfc88be3fb355b1a9ea03013fe) Thanks [@Malith-19](https://github.com/Malith-19)! - Update the password update API usage in my account.

## 2.26.0

### Minor Changes

- [#9610](https://github.com/wso2/identity-apps/pull/9610) [`7ee7c85fe57835628c6f9a46490bd7898617f65b`](https://github.com/wso2/identity-apps/commit/7ee7c85fe57835628c6f9a46490bd7898617f65b) Thanks [@NipuniBhagya](https://github.com/NipuniBhagya)! - Display TOTP masked secret

### Patch Changes

- Updated dependencies [[`7ee7c85fe57835628c6f9a46490bd7898617f65b`](https://github.com/wso2/identity-apps/commit/7ee7c85fe57835628c6f9a46490bd7898617f65b)]:
  - @wso2is/i18n@2.34.0
  - @wso2is/theme@2.9.3

## 2.25.22

### Patch Changes

- [#9620](https://github.com/wso2/identity-apps/pull/9620) [`26ebaef3394b43c7b8241c2914d0c09dcaf8cd91`](https://github.com/wso2/identity-apps/commit/26ebaef3394b43c7b8241c2914d0c09dcaf8cd91) Thanks [@sadilchamishka](https://github.com/sadilchamishka)! - SCIM compliant email handling

- Updated dependencies [[`26ebaef3394b43c7b8241c2914d0c09dcaf8cd91`](https://github.com/wso2/identity-apps/commit/26ebaef3394b43c7b8241c2914d0c09dcaf8cd91)]:
  - @wso2is/common.users.v1@1.0.6

## 2.25.21

### Patch Changes

- [#9572](https://github.com/wso2/identity-apps/pull/9572) [`04cbc551c944c2dc0f0f4961a2ebe6c51ac8f02e`](https://github.com/wso2/identity-apps/commit/04cbc551c944c2dc0f0f4961a2ebe6c51ac8f02e) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Fix flash of disabled features during app initialization

- Updated dependencies [[`6a610a51801cefbc7be622af214e6867d07f8fb1`](https://github.com/wso2/identity-apps/commit/6a610a51801cefbc7be622af214e6867d07f8fb1)]:
  - @wso2is/i18n@2.31.8

## 2.25.20

### Patch Changes

- [#9419](https://github.com/wso2/identity-apps/pull/9419) [`caaf2a112a77d03004170326307d8a706f8ea07e`](https://github.com/wso2/identity-apps/commit/caaf2a112a77d03004170326307d8a706f8ea07e) Thanks [@PasinduYeshan](https://github.com/PasinduYeshan)! - Implement managed in user store attribute property.

- Updated dependencies [[`caaf2a112a77d03004170326307d8a706f8ea07e`](https://github.com/wso2/identity-apps/commit/caaf2a112a77d03004170326307d8a706f8ea07e), [`d8da0f3e69015ce94b4b2686408e30c6b56d8ae8`](https://github.com/wso2/identity-apps/commit/d8da0f3e69015ce94b4b2686408e30c6b56d8ae8), [`280eda61f7401701cf5557c549856f10cab9c554`](https://github.com/wso2/identity-apps/commit/280eda61f7401701cf5557c549856f10cab9c554)]:
  - @wso2is/core@2.12.6
  - @wso2is/i18n@2.30.57

## 2.25.19

### Patch Changes

- [#9445](https://github.com/wso2/identity-apps/pull/9445) [`3ce175a4603f2dd5a8abf110a74dc9e35b0cccc2`](https://github.com/wso2/identity-apps/commit/3ce175a4603f2dd5a8abf110a74dc9e35b0cccc2) Thanks [@Malith-19](https://github.com/Malith-19)! - Fix the timestamp formatting issue in user sessions page.

## 2.25.18

### Patch Changes

- [#9442](https://github.com/wso2/identity-apps/pull/9442) [`e254727623263d9cd79e945836f5fb454df4a543`](https://github.com/wso2/identity-apps/commit/e254727623263d9cd79e945836f5fb454df4a543) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Hide meta attributes in My Account user profile UI

- Updated dependencies [[`aa67836d051e760f914a810a48a0c25c047e89f9`](https://github.com/wso2/identity-apps/commit/aa67836d051e760f914a810a48a0c25c047e89f9), [`e254727623263d9cd79e945836f5fb454df4a543`](https://github.com/wso2/identity-apps/commit/e254727623263d9cd79e945836f5fb454df4a543)]:
  - @wso2is/common.workflow-approvals.v1@1.0.12
  - @wso2is/common.users.v1@1.0.5

## 2.25.17

### Patch Changes

- [#9438](https://github.com/wso2/identity-apps/pull/9438) [`67b67f4d3bd95f507a54196a1f8c0e5a5531baff`](https://github.com/wso2/identity-apps/commit/67b67f4d3bd95f507a54196a1f8c0e5a5531baff) Thanks [@bhagyasakalanka](https://github.com/bhagyasakalanka)! - Fix daysjs fromnow function not found issue

## 2.25.16

### Patch Changes

- [#9421](https://github.com/wso2/identity-apps/pull/9421) [`fb7129ebdeedce6b0d53238f81c157691bfc11f9`](https://github.com/wso2/identity-apps/commit/fb7129ebdeedce6b0d53238f81c157691bfc11f9) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Remove stale moment.js dependency

* [#9394](https://github.com/wso2/identity-apps/pull/9394) [`c42c203fcde0a376e6a7a2857956b9ca78ac5836`](https://github.com/wso2/identity-apps/commit/c42c203fcde0a376e6a7a2857956b9ca78ac5836) Thanks [@Ratheshan03](https://github.com/Ratheshan03)! - Fix mobile side panel toggle button not responding on mobile viewports

## 2.25.15

### Patch Changes

- [#9366](https://github.com/wso2/identity-apps/pull/9366) [`d87ae1a2408120ed149b22f69851c3a79a579e29`](https://github.com/wso2/identity-apps/commit/d87ae1a2408120ed149b22f69851c3a79a579e29) Thanks [@s-vamshi](https://github.com/s-vamshi)! - Replaced **Moment.js** with **day.js** in `console` and `myaccount` apps to reduce bundle size and improve performance

- Updated dependencies [[`d87ae1a2408120ed149b22f69851c3a79a579e29`](https://github.com/wso2/identity-apps/commit/d87ae1a2408120ed149b22f69851c3a79a579e29)]:
  - @wso2is/common.workflow-approvals.v1@1.0.11
  - @wso2is/admin.organizations.v1@2.27.11

## 2.25.14

### Patch Changes

- [#9324](https://github.com/wso2/identity-apps/pull/9324) [`428be49ea1d8f245ca9217c126b4152e5caf1a9e`](https://github.com/wso2/identity-apps/commit/428be49ea1d8f245ca9217c126b4152e5caf1a9e) Thanks [@ashanthamara](https://github.com/ashanthamara)! - Fix showing client error messages in user profile pages in console and myaccount

- Updated dependencies [[`428be49ea1d8f245ca9217c126b4152e5caf1a9e`](https://github.com/wso2/identity-apps/commit/428be49ea1d8f245ca9217c126b4152e5caf1a9e)]:
  - @wso2is/i18n@2.30.49

## 2.25.13

### Patch Changes

- [#9310](https://github.com/wso2/identity-apps/pull/9310) [`c851e8d81a93f1674e501cb7a6a634ede441e1f3`](https://github.com/wso2/identity-apps/commit/c851e8d81a93f1674e501cb7a6a634ede441e1f3) Thanks [@NutharaNR](https://github.com/NutharaNR)! - Add confirmation resend alert message for orchestrated flows.

- Updated dependencies [[`eb9eea6dacb6bc1fab9a305387d75714e18e3309`](https://github.com/wso2/identity-apps/commit/eb9eea6dacb6bc1fab9a305387d75714e18e3309), [`939bb25524a0a248cc482bd1022942583547ebc0`](https://github.com/wso2/identity-apps/commit/939bb25524a0a248cc482bd1022942583547ebc0), [`b84d5d4cab5f0b2201cda15d30196df29af50c36`](https://github.com/wso2/identity-apps/commit/b84d5d4cab5f0b2201cda15d30196df29af50c36)]:
  - @wso2is/admin.organizations.v1@2.27.8
  - @wso2is/i18n@2.30.48
  - @wso2is/core@2.12.3

## 2.25.12

### Patch Changes

- [#9287](https://github.com/wso2/identity-apps/pull/9287) [`b30883031712f353d4fd4cef97ef31440b4f930e`](https://github.com/wso2/identity-apps/commit/b30883031712f353d4fd4cef97ef31440b4f930e) Thanks [@brionmario](https://github.com/brionmario)! - Add legacy recovery method status check feature to account recovery

- Updated dependencies [[`e88528f09538a6eddcb630e34595becd5c4b546e`](https://github.com/wso2/identity-apps/commit/e88528f09538a6eddcb630e34595becd5c4b546e), [`a80c98397d5ad8dccce306eba62f7f91ccbf0aa9`](https://github.com/wso2/identity-apps/commit/a80c98397d5ad8dccce306eba62f7f91ccbf0aa9)]:
  - @wso2is/i18n@2.30.47

## 2.25.11

### Patch Changes

- [#9291](https://github.com/wso2/identity-apps/pull/9291) [`63e781a91599b7fa77df7adf4032a1d2f5b32d13`](https://github.com/wso2/identity-apps/commit/63e781a91599b7fa77df7adf4032a1d2f5b32d13) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Implement success message for Approval request status changes

* [#9293](https://github.com/wso2/identity-apps/pull/9293) [`79ff1d8eee4f33de656a00e5340b75784c054913`](https://github.com/wso2/identity-apps/commit/79ff1d8eee4f33de656a00e5340b75784c054913) Thanks [@SujanSanjula96](https://github.com/SujanSanjula96)! - Fix unnecessary preferences calls during impersonation

* Updated dependencies [[`63e781a91599b7fa77df7adf4032a1d2f5b32d13`](https://github.com/wso2/identity-apps/commit/63e781a91599b7fa77df7adf4032a1d2f5b32d13), [`792e6851be17a77111319ef1978263b76723238c`](https://github.com/wso2/identity-apps/commit/792e6851be17a77111319ef1978263b76723238c)]:
  - @wso2is/common.workflow-approvals.v1@1.0.10
  - @wso2is/i18n@2.30.45
  - @wso2is/access-control@3.5.0

## 2.25.10

### Patch Changes

- [#9290](https://github.com/wso2/identity-apps/pull/9290) [`2b60f22f2055b51d6643fa19f5b23f19af9ba10c`](https://github.com/wso2/identity-apps/commit/2b60f22f2055b51d6643fa19f5b23f19af9ba10c) Thanks [@brionmario](https://github.com/brionmario)! - Fix typo in web.xml

- Updated dependencies [[`3b8fb556dd0314724bad7337ac804d1dcb94d936`](https://github.com/wso2/identity-apps/commit/3b8fb556dd0314724bad7337ac804d1dcb94d936), [`3f0c51e30a8e6565ffcbe5028de71a00fcdb95d8`](https://github.com/wso2/identity-apps/commit/3f0c51e30a8e6565ffcbe5028de71a00fcdb95d8)]:
  - @wso2is/i18n@2.30.44

## 2.25.9

### Patch Changes

- [#9282](https://github.com/wso2/identity-apps/pull/9282) [`b6fc0b0609e40d20dc551b4f26868dbfbcbb9b0a`](https://github.com/wso2/identity-apps/commit/b6fc0b0609e40d20dc551b4f26868dbfbcbb9b0a) Thanks [@brionmario](https://github.com/brionmario)! - Show update level on Console UI

## 2.25.8

### Patch Changes

- [#9278](https://github.com/wso2/identity-apps/pull/9278) [`52c5fdd916c73a0d7388203345ecde708ed37e4a`](https://github.com/wso2/identity-apps/commit/52c5fdd916c73a0d7388203345ecde708ed37e4a) Thanks [@sadilchamishka](https://github.com/sadilchamishka)! - Update Approval API to v2

- Updated dependencies [[`52c5fdd916c73a0d7388203345ecde708ed37e4a`](https://github.com/wso2/identity-apps/commit/52c5fdd916c73a0d7388203345ecde708ed37e4a)]:
  - @wso2is/common.workflow-approvals.v1@1.0.9

## 2.25.7

### Patch Changes

- [#9273](https://github.com/wso2/identity-apps/pull/9273) [`8c22c1643d0fec6d23a4e32d89dff8280c5f343b`](https://github.com/wso2/identity-apps/commit/8c22c1643d0fec6d23a4e32d89dff8280c5f343b) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Add required icon for field labels in My Account user profile

* [#9273](https://github.com/wso2/identity-apps/pull/9273) [`8c22c1643d0fec6d23a4e32d89dff8280c5f343b`](https://github.com/wso2/identity-apps/commit/8c22c1643d0fec6d23a4e32d89dff8280c5f343b) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Fix issues in User Profile multi valued text field

* Updated dependencies [[`8c22c1643d0fec6d23a4e32d89dff8280c5f343b`](https://github.com/wso2/identity-apps/commit/8c22c1643d0fec6d23a4e32d89dff8280c5f343b), [`3dd8b975c7b8340a528e056286e91bd8118ffd71`](https://github.com/wso2/identity-apps/commit/3dd8b975c7b8340a528e056286e91bd8118ffd71), [`907bfbefeefd22d6266bb2ff871506665653baa4`](https://github.com/wso2/identity-apps/commit/907bfbefeefd22d6266bb2ff871506665653baa4)]:
  - @wso2is/common.users.v1@1.0.4
  - @wso2is/i18n@2.30.43

## 2.25.6

### Patch Changes

- [#9240](https://github.com/wso2/identity-apps/pull/9240) [`c087eea2da8b97a9e93ab9863b7e1b7e6c76f0fc`](https://github.com/wso2/identity-apps/commit/c087eea2da8b97a9e93ab9863b7e1b7e6c76f0fc) Thanks [@ShanChathusanda93](https://github.com/ShanChathusanda93)! - Fix isSuperTenantRequiredInUrl not properly defined issue

## 2.25.5

### Patch Changes

- [#9191](https://github.com/wso2/identity-apps/pull/9191) [`9774621131f97b08f0f73d0b80e604211a9a4fbc`](https://github.com/wso2/identity-apps/commit/9774621131f97b08f0f73d0b80e604211a9a4fbc) Thanks [@ShanChathusanda93](https://github.com/ShanChathusanda93)! - honor requireSuperTenantInUrls in Console and MyAccount

- Updated dependencies [[`a97a74480293e24fa031bb905cb70329282078ef`](https://github.com/wso2/identity-apps/commit/a97a74480293e24fa031bb905cb70329282078ef), [`a86ff9545d3adc08aaf69a3ccdd3c170eccaabaa`](https://github.com/wso2/identity-apps/commit/a86ff9545d3adc08aaf69a3ccdd3c170eccaabaa)]:
  - @wso2is/common.users.v1@1.0.3
  - @wso2is/i18n@2.30.31
  - @wso2is/admin.organizations.v1@2.27.7

## 2.25.4

### Patch Changes

- [#9176](https://github.com/wso2/identity-apps/pull/9176) [`1d8308465c85057da989ded194090c95dea5161b`](https://github.com/wso2/identity-apps/commit/1d8308465c85057da989ded194090c95dea5161b) Thanks [@Thumimku](https://github.com/Thumimku)! - stop user session call during impersonated my account

## 2.25.3

### Patch Changes

- [#9149](https://github.com/wso2/identity-apps/pull/9149) [`796415b4f2d2e95a3421cf748e9cadf2681a5717`](https://github.com/wso2/identity-apps/commit/796415b4f2d2e95a3421cf748e9cadf2681a5717) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Fix null pointer issue in multi value fields

* [#9143](https://github.com/wso2/identity-apps/pull/9143) [`bf0c30427b553fe92322dceece85df02f01cb520`](https://github.com/wso2/identity-apps/commit/bf0c30427b553fe92322dceece85df02f01cb520) Thanks [@shashimalcse](https://github.com/shashimalcse)! - Add preview label ws-fed protocol template

* Updated dependencies [[`bf0c30427b553fe92322dceece85df02f01cb520`](https://github.com/wso2/identity-apps/commit/bf0c30427b553fe92322dceece85df02f01cb520)]:
  - @wso2is/react-components@2.9.23
  - @wso2is/theme@2.8.7

## 2.25.2

### Patch Changes

- [#9140](https://github.com/wso2/identity-apps/pull/9140) [`fac7e36a8a3bb489ed6b43022682ddbd6e010480`](https://github.com/wso2/identity-apps/commit/fac7e36a8a3bb489ed6b43022682ddbd6e010480) Thanks [@PasinduYeshan](https://github.com/PasinduYeshan)! - Hide approval tabs in my account for cloud admin users

- Updated dependencies [[`bdf3588410eef19d07e202c5d0726f523a61c1c5`](https://github.com/wso2/identity-apps/commit/bdf3588410eef19d07e202c5d0726f523a61c1c5)]:
  - @wso2is/i18n@2.30.27

## 2.25.1

### Patch Changes

- [#9136](https://github.com/wso2/identity-apps/pull/9136) [`3f4e0b85bfeb253ed6443060844225d285c3b649`](https://github.com/wso2/identity-apps/commit/3f4e0b85bfeb253ed6443060844225d285c3b649) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Fix issues in User Profile UIs

- Updated dependencies [[`33dc5b7386afe5cc275ce960ba45452cce7e6c30`](https://github.com/wso2/identity-apps/commit/33dc5b7386afe5cc275ce960ba45452cce7e6c30)]:
  - @wso2is/i18n@2.30.26

## 2.25.0

### Minor Changes

- [#9132](https://github.com/wso2/identity-apps/pull/9132) [`379363b7c9f1d828709fb17570ab21fab4d0d382`](https://github.com/wso2/identity-apps/commit/379363b7c9f1d828709fb17570ab21fab4d0d382) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Release minor version for cloud deployment

## 2.24.0

### Minor Changes

- [#9118](https://github.com/wso2/identity-apps/pull/9118) [`b1f0836ff5cf38215fcf3e3845f4b41ded664f19`](https://github.com/wso2/identity-apps/commit/b1f0836ff5cf38215fcf3e3845f4b41ded664f19) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Release minor version for cloud deployment

### Patch Changes

- [#9118](https://github.com/wso2/identity-apps/pull/9118) [`4975f1232482847ddc0496b85ca54b505bf6a8a4`](https://github.com/wso2/identity-apps/commit/4975f1232482847ddc0496b85ca54b505bf6a8a4) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Introduce date picker field support for user profile UIs

- Updated dependencies [[`4975f1232482847ddc0496b85ca54b505bf6a8a4`](https://github.com/wso2/identity-apps/commit/4975f1232482847ddc0496b85ca54b505bf6a8a4)]:
  - @wso2is/theme@2.8.6

## 2.23.18

### Patch Changes

- [#9099](https://github.com/wso2/identity-apps/pull/9099) [`411ebb9a510a118c5b76c54de7dc0e8241503f5a`](https://github.com/wso2/identity-apps/commit/411ebb9a510a118c5b76c54de7dc0e8241503f5a) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Fix null pointer issue in multi email/mobile fields

## 2.23.17

### Patch Changes

- [#9072](https://github.com/wso2/identity-apps/pull/9072) [`4f9d9e29ea9e5620e6d3198514f7db431591ec92`](https://github.com/wso2/identity-apps/commit/4f9d9e29ea9e5620e6d3198514f7db431591ec92) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Fix issue with empty field in My Account user profile

## 2.23.16

### Patch Changes

- Updated dependencies [[`00860d487e6a193e990def381194598ebe326452`](https://github.com/wso2/identity-apps/commit/00860d487e6a193e990def381194598ebe326452)]:
  - @wso2is/common.users.v1@1.0.2

## 2.23.15

### Patch Changes

- [#8989](https://github.com/wso2/identity-apps/pull/8989) [`263274761affba5af6edde8a411bad72f23b5cdb`](https://github.com/wso2/identity-apps/commit/263274761affba5af6edde8a411bad72f23b5cdb) Thanks [@brionmario](https://github.com/brionmario)! - Fix URL fragments getting lost during session refresh / recovery

* [#9055](https://github.com/wso2/identity-apps/pull/9055) [`bc710b1e036147d8880a739ec5259d234e6c0b0a`](https://github.com/wso2/identity-apps/commit/bc710b1e036147d8880a739ec5259d234e6c0b0a) Thanks [@PasinduYeshan](https://github.com/PasinduYeshan)! - Introduce SELF_REGISTER_USER operation type to workflow

* Updated dependencies [[`e2fc86c51bf6e720ed865a81e13fae036dd1f049`](https://github.com/wso2/identity-apps/commit/e2fc86c51bf6e720ed865a81e13fae036dd1f049), [`bc710b1e036147d8880a739ec5259d234e6c0b0a`](https://github.com/wso2/identity-apps/commit/bc710b1e036147d8880a739ec5259d234e6c0b0a)]:
  - @wso2is/i18n@2.30.22
  - @wso2is/common.workflow-approvals.v1@1.0.7

## 2.23.14

### Patch Changes

- [#9038](https://github.com/wso2/identity-apps/pull/9038) [`262799599950b401142f81c161fc26bbf688ee9c`](https://github.com/wso2/identity-apps/commit/262799599950b401142f81c161fc26bbf688ee9c) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Fix issues in My Account user profile
  - Refactors how user profile data is flattened and passed down to input fields
  - Implements separate components for single-value email address and single-value mobile number fields.
  - Centralizes profile data flattening logic to the common feature module - `common.users.v1`.
  - Fixes an issue with not displaying boolean attribute fields in read-only mode.
- Updated dependencies [[`5beb8d0682573cdd09dd83a16b213a34b47831f1`](https://github.com/wso2/identity-apps/commit/5beb8d0682573cdd09dd83a16b213a34b47831f1), [`b39c23eb0446afefdbea872ee3b0cf6d5370671f`](https://github.com/wso2/identity-apps/commit/b39c23eb0446afefdbea872ee3b0cf6d5370671f), [`262799599950b401142f81c161fc26bbf688ee9c`](https://github.com/wso2/identity-apps/commit/262799599950b401142f81c161fc26bbf688ee9c)]:
  - @wso2is/i18n@2.30.21
  - @wso2is/react-components@2.9.22
  - @wso2is/common.users.v1@1.0.1

## 2.23.13

### Patch Changes

- [#9032](https://github.com/wso2/identity-apps/pull/9032) [`f9dd0922950b0b6b63a6c6cd64e09ca81f0869fa`](https://github.com/wso2/identity-apps/commit/f9dd0922950b0b6b63a6c6cd64e09ca81f0869fa) Thanks [@mpmadhavig](https://github.com/mpmadhavig)! - Stop loading overview tab before loading scopes.

## 2.23.12

### Patch Changes

- [#9022](https://github.com/wso2/identity-apps/pull/9022) [`ae7f142e91e36fe3aba2788a0bfd68b895db82a8`](https://github.com/wso2/identity-apps/commit/ae7f142e91e36fe3aba2788a0bfd68b895db82a8) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Rename feature: features/common.ui.profile.v1 -> features/common.users.v1

- Updated dependencies [[`ae7f142e91e36fe3aba2788a0bfd68b895db82a8`](https://github.com/wso2/identity-apps/commit/ae7f142e91e36fe3aba2788a0bfd68b895db82a8)]:
  - @wso2is/common.users.v1@1.0.0

## 2.23.11

### Patch Changes

- [#8986](https://github.com/wso2/identity-apps/pull/8986) [`b9b2e2c0977296e1539cbdeb92ffcdf179be3b5b`](https://github.com/wso2/identity-apps/commit/b9b2e2c0977296e1539cbdeb92ffcdf179be3b5b) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Improve multi valued fields in user profile

- Updated dependencies [[`103dc78848886bb10668320272116ad0c2a4e809`](https://github.com/wso2/identity-apps/commit/103dc78848886bb10668320272116ad0c2a4e809), [`b9b2e2c0977296e1539cbdeb92ffcdf179be3b5b`](https://github.com/wso2/identity-apps/commit/b9b2e2c0977296e1539cbdeb92ffcdf179be3b5b), [`680cb06832a8b37d2c4a5613faee079d4b9cce97`](https://github.com/wso2/identity-apps/commit/680cb06832a8b37d2c4a5613faee079d4b9cce97), [`4d6c2276f7044df95b7bc98f2ae22f4020e3a1bb`](https://github.com/wso2/identity-apps/commit/4d6c2276f7044df95b7bc98f2ae22f4020e3a1bb)]:
  - @wso2is/admin.organizations.v1@2.27.6
  - @wso2is/i18n@2.30.20
  - @wso2is/common.ui.profile.v1@0.1.1

## 2.23.10

### Patch Changes

- [#8942](https://github.com/wso2/identity-apps/pull/8942) [`1ef71598fd981195fb66939727d7c9e1a34ef76d`](https://github.com/wso2/identity-apps/commit/1ef71598fd981195fb66939727d7c9e1a34ef76d) Thanks [@PasinduYeshan](https://github.com/PasinduYeshan)! - Introduce pending state for approval tasks and fix UI alignment issue in workflow request filtering

* [#8796](https://github.com/wso2/identity-apps/pull/8796) [`fce4f826deb71eebf44dc3294dc61d41ac4f1b12`](https://github.com/wso2/identity-apps/commit/fce4f826deb71eebf44dc3294dc61d41ac4f1b12) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Fix issue in multi-value email/mobile fields

* Updated dependencies [[`1ef71598fd981195fb66939727d7c9e1a34ef76d`](https://github.com/wso2/identity-apps/commit/1ef71598fd981195fb66939727d7c9e1a34ef76d)]:
  - @wso2is/common.workflow-approvals.v1@1.0.6
  - @wso2is/i18n@2.30.18

## 2.23.9

### Patch Changes

- [#8957](https://github.com/wso2/identity-apps/pull/8957) [`bed972113fcb2fc43bdd779cc682bd030db3af08`](https://github.com/wso2/identity-apps/commit/bed972113fcb2fc43bdd779cc682bd030db3af08) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Fix an issue with number input in My Account

- Updated dependencies [[`cf10a84c5d67ce12686fa1c9d3d575af487cdfa6`](https://github.com/wso2/identity-apps/commit/cf10a84c5d67ce12686fa1c9d3d575af487cdfa6)]:
  - @wso2is/i18n@2.30.17

## 2.23.8

### Patch Changes

- [#8926](https://github.com/wso2/identity-apps/pull/8926) [`468b301983900cd3e2eb38a5e13777a5062e24c7`](https://github.com/wso2/identity-apps/commit/468b301983900cd3e2eb38a5e13777a5062e24c7) Thanks [@NutharaNR](https://github.com/NutharaNR)! - UI logic to avoid displaying complex type attributes.

## 2.23.7

### Patch Changes

- [#8904](https://github.com/wso2/identity-apps/pull/8904) [`cb25f14b943535c548a6e0f859d1dd97e50fd0a2`](https://github.com/wso2/identity-apps/commit/cb25f14b943535c548a6e0f859d1dd97e50fd0a2) Thanks [@PasinduYeshan](https://github.com/PasinduYeshan)! - Unify workflow approval operationType usages and UI improvements

- Updated dependencies [[`cb25f14b943535c548a6e0f859d1dd97e50fd0a2`](https://github.com/wso2/identity-apps/commit/cb25f14b943535c548a6e0f859d1dd97e50fd0a2)]:
  - @wso2is/common.workflow-approvals.v1@1.0.5
  - @wso2is/i18n@2.30.12

## 2.23.6

### Patch Changes

- [#8872](https://github.com/wso2/identity-apps/pull/8872) [`5d3b1a8fcebb3c61a4050be5ed55b8975e11d902`](https://github.com/wso2/identity-apps/commit/5d3b1a8fcebb3c61a4050be5ed55b8975e11d902) Thanks [@PasinduYeshan](https://github.com/PasinduYeshan)! - Ensure approval requests with invalid user data are properly validated and handled without throwing errors.

- Updated dependencies [[`13a47749f0f9eb970803c9e8ac40870a8fe1415a`](https://github.com/wso2/identity-apps/commit/13a47749f0f9eb970803c9e8ac40870a8fe1415a), [`5d3b1a8fcebb3c61a4050be5ed55b8975e11d902`](https://github.com/wso2/identity-apps/commit/5d3b1a8fcebb3c61a4050be5ed55b8975e11d902)]:
  - @wso2is/i18n@2.30.8
  - @wso2is/common.workflow-approvals.v1@1.0.4

## 2.23.5

### Patch Changes

- [#8810](https://github.com/wso2/identity-apps/pull/8810) [`30e7b1d044f156879ec320347726ff45a665ee43`](https://github.com/wso2/identity-apps/commit/30e7b1d044f156879ec320347726ff45a665ee43) Thanks [@brionmario](https://github.com/brionmario)! - Fix maven release issues

## 2.23.4

### Patch Changes

- [#8808](https://github.com/wso2/identity-apps/pull/8808) [`000789ba3448965fcbc11edff269ed2148f13a3c`](https://github.com/wso2/identity-apps/commit/000789ba3448965fcbc11edff269ed2148f13a3c) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Fix the nexus release issue

* [#8804](https://github.com/wso2/identity-apps/pull/8804) [`420dba817530ced6f3c850b999b352c71c864977`](https://github.com/wso2/identity-apps/commit/420dba817530ced6f3c850b999b352c71c864977) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Fix the nexus release issue

## 2.23.3

### Patch Changes

- [#8802](https://github.com/wso2/identity-apps/pull/8802) [`5c600756c157b3ed80bdbdce440eaeff576a4037`](https://github.com/wso2/identity-apps/commit/5c600756c157b3ed80bdbdce440eaeff576a4037) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Fix the nexus release issue

## 2.23.2

### Patch Changes

- [#8754](https://github.com/wso2/identity-apps/pull/8754) [`54edb88a66524a1547b3522a8fa0b6277bd9b3c7`](https://github.com/wso2/identity-apps/commit/54edb88a66524a1547b3522a8fa0b6277bd9b3c7) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Fix rendering issue in My Account user profile

## 2.23.1

### Patch Changes

- [#8675](https://github.com/wso2/identity-apps/pull/8675) [`2760e99ffe26961fbe9640906203dea947660257`](https://github.com/wso2/identity-apps/commit/2760e99ffe26961fbe9640906203dea947660257) Thanks [@HasiniSama](https://github.com/HasiniSama)! - Append organization handle instead of organizationId to userId for linked accounts

- Updated dependencies [[`832e4249a19ac9b0e09d8b864c84c8dc39d8b6f3`](https://github.com/wso2/identity-apps/commit/832e4249a19ac9b0e09d8b864c84c8dc39d8b6f3)]:
  - @wso2is/i18n@2.27.0

## 2.23.0

### Minor Changes

- [#8592](https://github.com/wso2/identity-apps/pull/8592) [`3632b9dfe3fe2dbfd0a0d272b2bf1e1a43a6a523`](https://github.com/wso2/identity-apps/commit/3632b9dfe3fe2dbfd0a0d272b2bf1e1a43a6a523) Thanks [@Malith-19](https://github.com/Malith-19)! - Move the Approvals to common component.

### Patch Changes

- Updated dependencies [[`3632b9dfe3fe2dbfd0a0d272b2bf1e1a43a6a523`](https://github.com/wso2/identity-apps/commit/3632b9dfe3fe2dbfd0a0d272b2bf1e1a43a6a523)]:
  - @wso2is/common.workflow-approvals.v1@1.0.0
  - @wso2is/i18n@2.26.2

## 2.22.0

### Minor Changes

- [#8572](https://github.com/wso2/identity-apps/pull/8572) [`564da925830812508013488549b897bc5098572a`](https://github.com/wso2/identity-apps/commit/564da925830812508013488549b897bc5098572a) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Update user profile implementation to honor claim input format

### Patch Changes

- [#8206](https://github.com/wso2/identity-apps/pull/8206) [`ba917ba62a07de5898c251fc385558ddb562122a`](https://github.com/wso2/identity-apps/commit/ba917ba62a07de5898c251fc385558ddb562122a) Thanks [@HasiniSama](https://github.com/HasiniSama)! - Switch to the org handle in places where org id is used as tenant domain

* [#8680](https://github.com/wso2/identity-apps/pull/8680) [`3fde77aefb33fb28010b2f7d7bd631633fd05ec4`](https://github.com/wso2/identity-apps/commit/3fde77aefb33fb28010b2f7d7bd631633fd05ec4) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Fix issues in single value mobile number update flow

* Updated dependencies [[`1cf2a69f382401824625df187fecbcac9a32d28a`](https://github.com/wso2/identity-apps/commit/1cf2a69f382401824625df187fecbcac9a32d28a), [`1cf2a69f382401824625df187fecbcac9a32d28a`](https://github.com/wso2/identity-apps/commit/1cf2a69f382401824625df187fecbcac9a32d28a)]:
  - @wso2is/common.ui.profile.v1@0.1.0
  - @wso2is/i18n@2.26.1

## 2.21.0

### Minor Changes

- [#8588](https://github.com/wso2/identity-apps/pull/8588) [`8294cbfd28e252ebb145a153d0e74106515a28b8`](https://github.com/wso2/identity-apps/commit/8294cbfd28e252ebb145a153d0e74106515a28b8) Thanks [@brionmario](https://github.com/brionmario)! - Extension model for i18n in Console & My Account

### Patch Changes

- Updated dependencies [[`8294cbfd28e252ebb145a153d0e74106515a28b8`](https://github.com/wso2/identity-apps/commit/8294cbfd28e252ebb145a153d0e74106515a28b8)]:
  - @wso2is/core@2.11.0
  - @wso2is/i18n@2.26.0

## 2.20.6

### Patch Changes

- [#8604](https://github.com/wso2/identity-apps/pull/8604) [`279702a44505b74e11bd3a558fb953a6e76d0079`](https://github.com/wso2/identity-apps/commit/279702a44505b74e11bd3a558fb953a6e76d0079) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Remove stylus and stylus-loader libraries

## 2.20.5

### Patch Changes

- [#8526](https://github.com/wso2/identity-apps/pull/8526) [`f51252a6332f950f52c5685a22e27d25b46fe308`](https://github.com/wso2/identity-apps/commit/f51252a6332f950f52c5685a22e27d25b46fe308) Thanks [@KaveeshaPiumini](https://github.com/KaveeshaPiumini)! - Add customisability for cookie policy privacy policy and terms of service urls in the console user dropdown

## 2.20.4

### Patch Changes

- [#8452](https://github.com/wso2/identity-apps/pull/8452) [`017eff166dcad4c9337ac1047191e337c14184f3`](https://github.com/wso2/identity-apps/commit/017eff166dcad4c9337ac1047191e337c14184f3) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Revamp My Account user profile codebase

- Updated dependencies [[`017eff166dcad4c9337ac1047191e337c14184f3`](https://github.com/wso2/identity-apps/commit/017eff166dcad4c9337ac1047191e337c14184f3)]:
  - @wso2is/core@2.9.2

## 2.20.3

### Patch Changes

- [#8405](https://github.com/wso2/identity-apps/pull/8405) [`8bb032d47f2e830c5434665bfdf0db9ffeb6d3d8`](https://github.com/wso2/identity-apps/commit/8bb032d47f2e830c5434665bfdf0db9ffeb6d3d8) Thanks [@HasiniSama](https://github.com/HasiniSama)! - Revert to deriving tenant domain from subject instead of using org_handle

- Updated dependencies [[`615709472c3c0ac89783f37a8cb3b07d414b5d75`](https://github.com/wso2/identity-apps/commit/615709472c3c0ac89783f37a8cb3b07d414b5d75)]:
  - @wso2is/i18n@2.24.6

## 2.20.2

### Patch Changes

- [#8336](https://github.com/wso2/identity-apps/pull/8336) [`90d6c0be05e8b957cc1fa0c239ec3fb9b5a3fa72`](https://github.com/wso2/identity-apps/commit/90d6c0be05e8b957cc1fa0c239ec3fb9b5a3fa72) Thanks [@HasiniSama](https://github.com/HasiniSama)! - Switch to org_handle where org_name/org_id claims are used for root and sub orgs respectively

- Updated dependencies [[`d324ef56d7f9db7fff78ed46d23d7bcaae69e216`](https://github.com/wso2/identity-apps/commit/d324ef56d7f9db7fff78ed46d23d7bcaae69e216), [`2981081634e150d84bb16833410fd99001f35162`](https://github.com/wso2/identity-apps/commit/2981081634e150d84bb16833410fd99001f35162)]:
  - @wso2is/i18n@2.24.3
  - @wso2is/theme@2.8.1

## 2.20.1

### Patch Changes

- [#8357](https://github.com/wso2/identity-apps/pull/8357) [`5ca670808ca6c672e563c6aae8c73ddfb50c7914`](https://github.com/wso2/identity-apps/commit/5ca670808ca6c672e563c6aae8c73ddfb50c7914) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Remove unnecessary extension config in My Account

## 2.20.0

### Minor Changes

- [#8309](https://github.com/wso2/identity-apps/pull/8309) [`238533137505979cccd4f75d9de2c26ce8d20b50`](https://github.com/wso2/identity-apps/commit/238533137505979cccd4f75d9de2c26ce8d20b50) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Add data types support for user profile UI and refactor user profile codebase

### Patch Changes

- [#8341](https://github.com/wso2/identity-apps/pull/8341) [`aae236698f6cc807209d44944c3f676761f3e16e`](https://github.com/wso2/identity-apps/commit/aae236698f6cc807209d44944c3f676761f3e16e) Thanks [@UdeshAthukorala](https://github.com/UdeshAthukorala)! - Bump oxygen-ui version to 2.4.5

- Updated dependencies [[`238533137505979cccd4f75d9de2c26ce8d20b50`](https://github.com/wso2/identity-apps/commit/238533137505979cccd4f75d9de2c26ce8d20b50)]:
  - @wso2is/core@2.9.0

## 2.19.19

### Patch Changes

- [#8324](https://github.com/wso2/identity-apps/pull/8324) [`be1290007bf3b01b905512422d9f4017a2c32351`](https://github.com/wso2/identity-apps/commit/be1290007bf3b01b905512422d9f4017a2c32351) Thanks [@amanda-ariyaratne](https://github.com/amanda-ariyaratne)! - Fix SCIM2 claim migration issue with user profiles

* [#8327](https://github.com/wso2/identity-apps/pull/8327) [`0737a9b661223683516180b03b7946568d7ca0ea`](https://github.com/wso2/identity-apps/commit/0737a9b661223683516180b03b7946568d7ca0ea) Thanks [@malithie](https://github.com/malithie)! - Update oxygen ui version to 2.4.4

* Updated dependencies [[`be1290007bf3b01b905512422d9f4017a2c32351`](https://github.com/wso2/identity-apps/commit/be1290007bf3b01b905512422d9f4017a2c32351)]:
  - @wso2is/core@2.8.2

## 2.19.18

### Patch Changes

- [#8306](https://github.com/wso2/identity-apps/pull/8306) [`619fecf8e12e3fcca3e6710b4cd78b20ab07dd0a`](https://github.com/wso2/identity-apps/commit/619fecf8e12e3fcca3e6710b4cd78b20ab07dd0a) Thanks [@UdeshAthukorala](https://github.com/UdeshAthukorala)! - Fix RTL alignment issues by disabling LTR stylesheet before applying RTL stylesheet

- Updated dependencies [[`619fecf8e12e3fcca3e6710b4cd78b20ab07dd0a`](https://github.com/wso2/identity-apps/commit/619fecf8e12e3fcca3e6710b4cd78b20ab07dd0a), [`a9b49f91ab8047a590fbc6ffa3e631ae2077e63f`](https://github.com/wso2/identity-apps/commit/a9b49f91ab8047a590fbc6ffa3e631ae2077e63f)]:
  - @wso2is/common.branding.v1@2.27.3
  - @wso2is/i18n@2.23.9

## 2.19.17

### Patch Changes

- [#8275](https://github.com/wso2/identity-apps/pull/8275) [`5f2b24b179f498fd0a6f1845d9a0a7a78da911c6`](https://github.com/wso2/identity-apps/commit/5f2b24b179f498fd0a6f1845d9a0a7a78da911c6) Thanks [@mpmadhavig](https://github.com/mpmadhavig)! - Add sub org impersonation.

## 2.19.16

### Patch Changes

- [#8301](https://github.com/wso2/identity-apps/pull/8301) [`b29ed7869a11e35df46b23027e7302ae64fabc39`](https://github.com/wso2/identity-apps/commit/b29ed7869a11e35df46b23027e7302ae64fabc39) Thanks [@UdeshAthukorala](https://github.com/UdeshAthukorala)! - Provide RTL Support for MyAccount

- Updated dependencies [[`b29ed7869a11e35df46b23027e7302ae64fabc39`](https://github.com/wso2/identity-apps/commit/b29ed7869a11e35df46b23027e7302ae64fabc39)]:
  - @wso2is/common.branding.v1@2.27.2
  - @wso2is/react-components@2.9.17
  - @wso2is/i18n@2.23.7

## 2.19.15

### Patch Changes

- [#8297](https://github.com/wso2/identity-apps/pull/8297) [`7f2e84f2210870eeee73879cb42a7085855d7fe8`](https://github.com/wso2/identity-apps/commit/7f2e84f2210870eeee73879cb42a7085855d7fe8) Thanks [@UdeshAthukorala](https://github.com/UdeshAthukorala)! - Bump oxygen-ui version to 2.4.3

## 2.19.14

### Patch Changes

- [#8221](https://github.com/wso2/identity-apps/pull/8221) [`89e33fb2f5ebc6ae39c965d616aa7d7841a6ad1f`](https://github.com/wso2/identity-apps/commit/89e33fb2f5ebc6ae39c965d616aa7d7841a6ad1f) Thanks [@Shenali-SJ](https://github.com/Shenali-SJ)! - Resolve server origin when tenant qualified URLs are disabled

* [#8244](https://github.com/wso2/identity-apps/pull/8244) [`0eff2af4e7adb85baa381f03452be1a8cff4a58e`](https://github.com/wso2/identity-apps/commit/0eff2af4e7adb85baa381f03452be1a8cff4a58e) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Force trigger package release

- [#8243](https://github.com/wso2/identity-apps/pull/8243) [`0f9690363184ec2d0f165756a9623cb5e0cddfcf`](https://github.com/wso2/identity-apps/commit/0f9690363184ec2d0f165756a9623cb5e0cddfcf) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Bump oxygen-ui version to 2.4.2

* [#8238](https://github.com/wso2/identity-apps/pull/8238) [`c051cd60349a962f1d9a4e988611a5b9cc63872f`](https://github.com/wso2/identity-apps/commit/c051cd60349a962f1d9a4e988611a5b9cc63872f) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Bump oxygen-ui version to 2.4.2

* Updated dependencies [[`c051cd60349a962f1d9a4e988611a5b9cc63872f`](https://github.com/wso2/identity-apps/commit/c051cd60349a962f1d9a4e988611a5b9cc63872f)]:
  - @wso2is/admin.organizations.v1@2.26.205
  - @wso2is/common.branding.v1@2.27.1
  - @wso2is/react-components@2.9.16

## 2.19.13

### Patch Changes

- [#8103](https://github.com/wso2/identity-apps/pull/8103) [`3d453f26bb1c3023bf700a8d4a6aaa675f21cbb5`](https://github.com/wso2/identity-apps/commit/3d453f26bb1c3023bf700a8d4a6aaa675f21cbb5) Thanks [@Shenali-SJ](https://github.com/Shenali-SJ)! - Support Backward Compatibility for Non-Tenant-Qualified URLs

- Updated dependencies [[`7c7082aaf820c0e390f2e3b5d3224d9cfa0da10e`](https://github.com/wso2/identity-apps/commit/7c7082aaf820c0e390f2e3b5d3224d9cfa0da10e), [`15a063f9e5c1b3e14b1fbb2e1c1a0697d98f53e1`](https://github.com/wso2/identity-apps/commit/15a063f9e5c1b3e14b1fbb2e1c1a0697d98f53e1), [`709983b9893e6922dc0c9066f0af61d35d1fa1cc`](https://github.com/wso2/identity-apps/commit/709983b9893e6922dc0c9066f0af61d35d1fa1cc)]:
  - @wso2is/i18n@2.23.0
  - @wso2is/core@2.8.0

## 2.19.12

### Patch Changes

- [#8116](https://github.com/wso2/identity-apps/pull/8116) [`09d8b338d4b54547c052364326779f2575ac365f`](https://github.com/wso2/identity-apps/commit/09d8b338d4b54547c052364326779f2575ac365f) Thanks [@mpmadhavig](https://github.com/mpmadhavig)! - Onboard impersonation feature.

- Updated dependencies [[`09d8b338d4b54547c052364326779f2575ac365f`](https://github.com/wso2/identity-apps/commit/09d8b338d4b54547c052364326779f2575ac365f)]:
  - @wso2is/react-components@2.9.14
  - @wso2is/theme@2.7.8
  - @wso2is/core@2.7.8
  - @wso2is/i18n@2.22.19

## 2.19.11

### Patch Changes

- [#8137](https://github.com/wso2/identity-apps/pull/8137) [`9dc89862d531695ca95fbfe63f6790f8eca1883f`](https://github.com/wso2/identity-apps/commit/9dc89862d531695ca95fbfe63f6790f8eca1883f) Thanks [@AfraHussaindeen](https://github.com/AfraHussaindeen)! - Prevent implicit verification of primary email/mobile without user verification

- Updated dependencies [[`9dc89862d531695ca95fbfe63f6790f8eca1883f`](https://github.com/wso2/identity-apps/commit/9dc89862d531695ca95fbfe63f6790f8eca1883f)]:
  - @wso2is/core@2.7.7

## 2.19.10

### Patch Changes

- [#8147](https://github.com/wso2/identity-apps/pull/8147) [`e440b1eb22dbb5f9101dd819dcd921787a67a787`](https://github.com/wso2/identity-apps/commit/e440b1eb22dbb5f9101dd819dcd921787a67a787) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Fix NPE in passing mobile logo path to myaccount app header

## 2.19.9

### Patch Changes

- [#8136](https://github.com/wso2/identity-apps/pull/8136) [`352b47497274e11301f477766da9c703d3d368a5`](https://github.com/wso2/identity-apps/commit/352b47497274e11301f477766da9c703d3d368a5) Thanks [@BimsaraBodaragama](https://github.com/BimsaraBodaragama)! - Improve Responsive Behavior of My Account Application for Mobile View

- Updated dependencies [[`352b47497274e11301f477766da9c703d3d368a5`](https://github.com/wso2/identity-apps/commit/352b47497274e11301f477766da9c703d3d368a5)]:
  - @wso2is/theme@2.7.7

## 2.19.8

### Patch Changes

- [#8130](https://github.com/wso2/identity-apps/pull/8130) [`b279be403444037048c9bff8cfdfe881ee97ec15`](https://github.com/wso2/identity-apps/commit/b279be403444037048c9bff8cfdfe881ee97ec15) Thanks [@ashanthamara](https://github.com/ashanthamara)! - Fix issue in showing make primary button in user profile multivalued field

- Updated dependencies [[`c4aee527f3dad357cd7a62293d67ef6e884d927a`](https://github.com/wso2/identity-apps/commit/c4aee527f3dad357cd7a62293d67ef6e884d927a)]:
  - @wso2is/core@2.7.6

## 2.19.7

### Patch Changes

- [#8080](https://github.com/wso2/identity-apps/pull/8080) [`54903f70d0f1e8cc35d964b0b16a3c0ee7b1175b`](https://github.com/wso2/identity-apps/commit/54903f70d0f1e8cc35d964b0b16a3c0ee7b1175b) Thanks [@hwupathum](https://github.com/hwupathum)! - Remove in-app privacy pages in Console & My Account

- Updated dependencies [[`54903f70d0f1e8cc35d964b0b16a3c0ee7b1175b`](https://github.com/wso2/identity-apps/commit/54903f70d0f1e8cc35d964b0b16a3c0ee7b1175b)]:
  - @wso2is/i18n@2.22.17

## 2.19.6

### Patch Changes

- [#8085](https://github.com/wso2/identity-apps/pull/8085) [`85a377b991db3cde146c56bb5d37c56bb8efff36`](https://github.com/wso2/identity-apps/commit/85a377b991db3cde146c56bb5d37c56bb8efff36) Thanks [@ZiyamSanthosh](https://github.com/ZiyamSanthosh)! - Remove base64 encoding for push discovery data in QR code

* [#8071](https://github.com/wso2/identity-apps/pull/8071) [`988621e009d2cfb65e7a3200f82eaa7a10fdd716`](https://github.com/wso2/identity-apps/commit/988621e009d2cfb65e7a3200f82eaa7a10fdd716) Thanks [@AfraHussaindeen](https://github.com/AfraHussaindeen)! - Notify users of unverified accounts in MyAccount

* Updated dependencies [[`988621e009d2cfb65e7a3200f82eaa7a10fdd716`](https://github.com/wso2/identity-apps/commit/988621e009d2cfb65e7a3200f82eaa7a10fdd716)]:
  - @wso2is/core@2.7.4
  - @wso2is/i18n@2.22.13

## 2.19.5

### Patch Changes

- [#8038](https://github.com/wso2/identity-apps/pull/8038) [`f44217d609d530a8588ffcc0c2684569852e7c35`](https://github.com/wso2/identity-apps/commit/f44217d609d530a8588ffcc0c2684569852e7c35) Thanks [@ashanthamara](https://github.com/ashanthamara)! - Support custom multi valued attributes and complex attributes in myaccount

- Updated dependencies [[`f44217d609d530a8588ffcc0c2684569852e7c35`](https://github.com/wso2/identity-apps/commit/f44217d609d530a8588ffcc0c2684569852e7c35)]:
  - @wso2is/i18n@2.22.9

## 2.19.4

### Patch Changes

- [#8006](https://github.com/wso2/identity-apps/pull/8006) [`83edb4cd6bd35342dfc94d5c6e9a994b489e117c`](https://github.com/wso2/identity-apps/commit/83edb4cd6bd35342dfc94d5c6e9a994b489e117c) Thanks [@bhagyasakalanka](https://github.com/bhagyasakalanka)! - [development] Update webpack rewrite logic to facilitate pre-auth in myaccount local development

* [#8010](https://github.com/wso2/identity-apps/pull/8010) [`549c16c3f48ed28b4d1c72513887d45046edb45c`](https://github.com/wso2/identity-apps/commit/549c16c3f48ed28b4d1c72513887d45046edb45c) Thanks [@bhagyasakalanka](https://github.com/bhagyasakalanka)! - Redirect to central server when access my account with super tenant path

## 2.19.3

### Patch Changes

- [#7936](https://github.com/wso2/identity-apps/pull/7936) [`8c77be8232c791ea1badaa04ee40ec8b35b5edb6`](https://github.com/wso2/identity-apps/commit/8c77be8232c791ea1badaa04ee40ec8b35b5edb6) Thanks [@KaveeshaPiumini](https://github.com/KaveeshaPiumini)! - Add global configuration and support configurations in authentication and recovery portals to show/hide cookie consent banner

## 2.19.2

### Patch Changes

- [#7944](https://github.com/wso2/identity-apps/pull/7944) [`31a39f054c4ae66f9688ca9fc8fd2446b50b1499`](https://github.com/wso2/identity-apps/commit/31a39f054c4ae66f9688ca9fc8fd2446b50b1499) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Add functionality to conditionally execute the head-script

## 2.19.1

### Patch Changes

- Updated dependencies [[`6f6564046f57869ddac09d6238fb4101bc1f9f86`](https://github.com/wso2/identity-apps/commit/6f6564046f57869ddac09d6238fb4101bc1f9f86)]:
  - @wso2is/common.ui.v1@0.2.0

## 2.19.0

### Minor Changes

- [#7653](https://github.com/wso2/identity-apps/pull/7653) [`a8ab43d1fb107db42ebcb9b4c894a6caa3368fe9`](https://github.com/wso2/identity-apps/commit/a8ab43d1fb107db42ebcb9b4c894a6caa3368fe9) Thanks [@brionmario](https://github.com/brionmario)! - - Refactor `UserPreferencesProvider` and move it to a new `common.ui.v1` package.
  - Refactor the existing usages.
  - Persist the side panel state in the local storage.
  - https://github.com/wso2/product-is/issues/19315
  - Close the Navbar when a fresh user tries out the new Self Sign Up composer.

### Patch Changes

- Updated dependencies [[`a8ab43d1fb107db42ebcb9b4c894a6caa3368fe9`](https://github.com/wso2/identity-apps/commit/a8ab43d1fb107db42ebcb9b4c894a6caa3368fe9)]:
  - @wso2is/common.ui.v1@0.1.0

## 2.18.2

### Patch Changes

- [#7804](https://github.com/wso2/identity-apps/pull/7804) [`084f8f96a8370514a418ea59362f0d2a72cddb7a`](https://github.com/wso2/identity-apps/commit/084f8f96a8370514a418ea59362f0d2a72cddb7a) Thanks [@PasinduYeshan](https://github.com/PasinduYeshan)! - Show verification pending email/mobile in console user profile

- Updated dependencies [[`084f8f96a8370514a418ea59362f0d2a72cddb7a`](https://github.com/wso2/identity-apps/commit/084f8f96a8370514a418ea59362f0d2a72cddb7a)]:
  - @wso2is/forms@2.3.23
  - @wso2is/i18n@2.21.3

## 2.18.1

### Patch Changes

- [#7815](https://github.com/wso2/identity-apps/pull/7815) [`9ff854d15cec203f02dd6e50228d86bae906145a`](https://github.com/wso2/identity-apps/commit/9ff854d15cec203f02dd6e50228d86bae906145a) Thanks [@NipuniBhagya](https://github.com/NipuniBhagya)! - Bump portal versions

## 2.18.0

### Minor Changes

- [#7803](https://github.com/wso2/identity-apps/pull/7803) [`4dc7fa24e95b337cc3372864c2b86c89e654a50b`](https://github.com/wso2/identity-apps/commit/4dc7fa24e95b337cc3372864c2b86c89e654a50b) Thanks [@brionmario](https://github.com/brionmario)! - 🎉 Introduce Self Registration Sign-up Composer - https://github.com/wso2/product-is/issues/21562

## 2.17.63

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.203
  - @wso2is/common.branding.v1@2.26.60

## 2.17.62

### Patch Changes

- Updated dependencies [[`725295582b41eab8705a4e821d169499ced1c647`](https://github.com/wso2/identity-apps/commit/725295582b41eab8705a4e821d169499ced1c647)]:
  - @wso2is/i18n@2.21.2
  - @wso2is/admin.organizations.v1@2.26.202
  - @wso2is/common.branding.v1@2.26.59

## 2.17.61

### Patch Changes

- [#7779](https://github.com/wso2/identity-apps/pull/7779) [`b6606b870e42eb9715e806a8ed59adbbf5ea80cd`](https://github.com/wso2/identity-apps/commit/b6606b870e42eb9715e806a8ed59adbbf5ea80cd) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Trigger new patch release

- Updated dependencies [[`152e91a6dd4848fe0fb0a0728a1e78fa97a88e12`](https://github.com/wso2/identity-apps/commit/152e91a6dd4848fe0fb0a0728a1e78fa97a88e12)]:
  - @wso2is/i18n@2.21.1
  - @wso2is/admin.organizations.v1@2.26.201
  - @wso2is/common.branding.v1@2.26.58

## 2.17.60

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.200
  - @wso2is/common.branding.v1@2.26.57

## 2.17.59

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.199
  - @wso2is/common.branding.v1@2.26.56

## 2.17.58

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.198
  - @wso2is/common.branding.v1@2.26.55

## 2.17.57

### Patch Changes

- Updated dependencies [[`04fdeac1d019db974616a0845dfda84aa353d582`](https://github.com/wso2/identity-apps/commit/04fdeac1d019db974616a0845dfda84aa353d582), [`6af3d7e6d134a33af3d3c78db354ad582b4e042b`](https://github.com/wso2/identity-apps/commit/6af3d7e6d134a33af3d3c78db354ad582b4e042b), [`197e2f76c9ec89c5080c1e52f74aa34a93931125`](https://github.com/wso2/identity-apps/commit/197e2f76c9ec89c5080c1e52f74aa34a93931125)]:
  - @wso2is/core@2.7.0
  - @wso2is/i18n@2.21.0
  - @wso2is/admin.organizations.v1@2.26.197
  - @wso2is/common.branding.v1@2.26.54
  - @wso2is/access-control@3.3.20
  - @wso2is/forms@2.3.22
  - @wso2is/react-components@2.9.12

## 2.17.56

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.196
  - @wso2is/common.branding.v1@2.26.53

## 2.17.55

### Patch Changes

- [#7755](https://github.com/wso2/identity-apps/pull/7755) [`eaa85df0d92060b71e2c321f752f279f65c3b33c`](https://github.com/wso2/identity-apps/commit/eaa85df0d92060b71e2c321f752f279f65c3b33c) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Trigger new patch release

* [#7756](https://github.com/wso2/identity-apps/pull/7756) [`e45ff93463f8235fe1dfd90a765a9be827256bbe`](https://github.com/wso2/identity-apps/commit/e45ff93463f8235fe1dfd90a765a9be827256bbe) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Trigger patch release

* Updated dependencies [[`0d61257ef6c3cae8be7b9bd7be7cc6b54654b243`](https://github.com/wso2/identity-apps/commit/0d61257ef6c3cae8be7b9bd7be7cc6b54654b243)]:
  - @wso2is/i18n@2.20.4
  - @wso2is/admin.organizations.v1@2.26.195
  - @wso2is/common.branding.v1@2.26.52

## 2.17.54

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.194
  - @wso2is/common.branding.v1@2.26.51

## 2.17.53

### Patch Changes

- [#7738](https://github.com/wso2/identity-apps/pull/7738) [`1bb85bae9a71a678d1a955d4ae4ab9ff4b9375bc`](https://github.com/wso2/identity-apps/commit/1bb85bae9a71a678d1a955d4ae4ab9ff4b9375bc) Thanks [@PasinduYeshan](https://github.com/PasinduYeshan)! - Improve my account and console user profiles to add existing primary to verified list, when verification enabled

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.193
  - @wso2is/common.branding.v1@2.26.50

## 2.17.52

### Patch Changes

- [#7739](https://github.com/wso2/identity-apps/pull/7739) [`ffcdf3afe21e600c49c78aa72b75a76d57abeea3`](https://github.com/wso2/identity-apps/commit/ffcdf3afe21e600c49c78aa72b75a76d57abeea3) Thanks [@amanda-ariyaratne](https://github.com/amanda-ariyaratne)! - Fix system schema attribute usages

## 2.17.51

### Patch Changes

- Updated dependencies [[`b9724d43eb1b3ca457161f35d92944df1ba7649a`](https://github.com/wso2/identity-apps/commit/b9724d43eb1b3ca457161f35d92944df1ba7649a), [`6f2881510fbf5f6cf66e8cdbda001a8b3daa7887`](https://github.com/wso2/identity-apps/commit/6f2881510fbf5f6cf66e8cdbda001a8b3daa7887), [`698a0f90286bd0621ee7cdbd8209c68e7fcc5120`](https://github.com/wso2/identity-apps/commit/698a0f90286bd0621ee7cdbd8209c68e7fcc5120), [`1724eb611da9ff3d985ea8edd68047c97d75941b`](https://github.com/wso2/identity-apps/commit/1724eb611da9ff3d985ea8edd68047c97d75941b)]:
  - @wso2is/i18n@2.20.3
  - @wso2is/admin.organizations.v1@2.26.192
  - @wso2is/common.branding.v1@2.26.49

## 2.17.50

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.191
  - @wso2is/common.branding.v1@2.26.48

## 2.17.49

### Patch Changes

- Updated dependencies [[`0e488f4fe3a8e1c080e19b097deed1c0cdc5bc90`](https://github.com/wso2/identity-apps/commit/0e488f4fe3a8e1c080e19b097deed1c0cdc5bc90)]:
  - @wso2is/i18n@2.20.2
  - @wso2is/admin.organizations.v1@2.26.190
  - @wso2is/common.branding.v1@2.26.47

## 2.17.48

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.189
  - @wso2is/common.branding.v1@2.26.46

## 2.17.47

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.188
  - @wso2is/common.branding.v1@2.26.45

## 2.17.46

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.187
  - @wso2is/common.branding.v1@2.26.44

## 2.17.45

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.186
  - @wso2is/common.branding.v1@2.26.43

## 2.17.44

### Patch Changes

- Updated dependencies [[`063fe9d369c650df20207653449962881bb3e963`](https://github.com/wso2/identity-apps/commit/063fe9d369c650df20207653449962881bb3e963)]:
  - @wso2is/i18n@2.20.1
  - @wso2is/admin.organizations.v1@2.26.185
  - @wso2is/common.branding.v1@2.26.42

## 2.17.43

### Patch Changes

- Updated dependencies [[`6e3c598e5c4d2b2bbd8cb5543ab3eea0fa4243df`](https://github.com/wso2/identity-apps/commit/6e3c598e5c4d2b2bbd8cb5543ab3eea0fa4243df)]:
  - @wso2is/i18n@2.20.0
  - @wso2is/admin.organizations.v1@2.26.184
  - @wso2is/common.branding.v1@2.26.41

## 2.17.42

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.183
  - @wso2is/common.branding.v1@2.26.40

## 2.17.41

### Patch Changes

- [#7701](https://github.com/wso2/identity-apps/pull/7701) [`f9752f1420e185f1a37ea267fb7edd336b8722ce`](https://github.com/wso2/identity-apps/commit/f9752f1420e185f1a37ea267fb7edd336b8722ce) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Trigger patch release to all packages to prepare for RC

- Updated dependencies [[`f9752f1420e185f1a37ea267fb7edd336b8722ce`](https://github.com/wso2/identity-apps/commit/f9752f1420e185f1a37ea267fb7edd336b8722ce)]:
  - @wso2is/admin.organizations.v1@2.26.182
  - @wso2is/common.branding.v1@2.26.39
  - @wso2is/access-control@3.3.19
  - @wso2is/core@2.6.5
  - @wso2is/forms@2.3.21
  - @wso2is/i18n@2.19.21
  - @wso2is/react-components@2.9.11
  - @wso2is/theme@2.6.11
  - @wso2is/validation@2.4.1

## 2.17.40

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.181
  - @wso2is/common.branding.v1@2.26.38

## 2.17.39

### Patch Changes

- Updated dependencies [[`1166cdeb139983e4920a31dc43896628a869a5ef`](https://github.com/wso2/identity-apps/commit/1166cdeb139983e4920a31dc43896628a869a5ef)]:
  - @wso2is/i18n@2.19.20
  - @wso2is/admin.organizations.v1@2.26.180
  - @wso2is/common.branding.v1@2.26.37

## 2.17.38

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.179
  - @wso2is/common.branding.v1@2.26.36

## 2.17.37

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.178
  - @wso2is/common.branding.v1@2.26.35

## 2.17.36

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.177
  - @wso2is/common.branding.v1@2.26.34

## 2.17.35

### Patch Changes

- [#7673](https://github.com/wso2/identity-apps/pull/7673) [`fda759a0e5ee25cc4dd04cb8ee53c066228d3c1f`](https://github.com/wso2/identity-apps/commit/fda759a0e5ee25cc4dd04cb8ee53c066228d3c1f) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Add logic to modify the post-logout redirect URL for direct sub-organization login

- Updated dependencies [[`6bb877f16b0274c87924bf33316e865310ab98f9`](https://github.com/wso2/identity-apps/commit/6bb877f16b0274c87924bf33316e865310ab98f9)]:
  - @wso2is/i18n@2.19.19
  - @wso2is/admin.organizations.v1@2.26.176
  - @wso2is/common.branding.v1@2.26.33

## 2.17.34

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.175
  - @wso2is/common.branding.v1@2.26.32

## 2.17.33

### Patch Changes

- [#7618](https://github.com/wso2/identity-apps/pull/7618) [`ade5fcc4b0b9187195bd237860d6afa33472bc70`](https://github.com/wso2/identity-apps/commit/ade5fcc4b0b9187195bd237860d6afa33472bc70) Thanks [@sandushi](https://github.com/sandushi)! - Add content type as application/json for json files

- Updated dependencies [[`47c768b2179f9768ebf9c858463e831ca4f079b3`](https://github.com/wso2/identity-apps/commit/47c768b2179f9768ebf9c858463e831ca4f079b3)]:
  - @wso2is/i18n@2.19.18
  - @wso2is/admin.organizations.v1@2.26.174
  - @wso2is/common.branding.v1@2.26.31

## 2.17.32

### Patch Changes

- [#7645](https://github.com/wso2/identity-apps/pull/7645) [`0afe5d5ec9fa5ab010b383b7fb0e841ad79a9988`](https://github.com/wso2/identity-apps/commit/0afe5d5ec9fa5ab010b383b7fb0e841ad79a9988) Thanks [@PasinduYeshan](https://github.com/PasinduYeshan)! - Fix read only field displaying logic in user profiles

- [#7650](https://github.com/wso2/identity-apps/pull/7650) [`d3a1214fb77f8d2f718113850981c37c3e16be85`](https://github.com/wso2/identity-apps/commit/d3a1214fb77f8d2f718113850981c37c3e16be85) Thanks [@PasinduYeshan](https://github.com/PasinduYeshan)! - Fix primary email retrieval logic in my account

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.173
  - @wso2is/common.branding.v1@2.26.30

## 2.17.31

### Patch Changes

- [#7642](https://github.com/wso2/identity-apps/pull/7642) [`f71ef6f43835ce68d1562fe3989d5046b9474dfb`](https://github.com/wso2/identity-apps/commit/f71ef6f43835ce68d1562fe3989d5046b9474dfb) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Fix the logout redirection issue for sub-org users in MyAccount.

- Updated dependencies [[`3e098ee7cace95919ee2ed56c4cd4bfbaea6873d`](https://github.com/wso2/identity-apps/commit/3e098ee7cace95919ee2ed56c4cd4bfbaea6873d)]:
  - @wso2is/i18n@2.19.17
  - @wso2is/admin.organizations.v1@2.26.172
  - @wso2is/common.branding.v1@2.26.29

## 2.17.30

### Patch Changes

- Updated dependencies [[`6c74317ac2e2ce9dcc9dc924eb9be20dd976fd92`](https://github.com/wso2/identity-apps/commit/6c74317ac2e2ce9dcc9dc924eb9be20dd976fd92)]:
  - @wso2is/theme@2.6.10
  - @wso2is/admin.organizations.v1@2.26.171
  - @wso2is/react-components@2.9.10
  - @wso2is/common.branding.v1@2.26.28

## 2.17.29

### Patch Changes

- Updated dependencies [[`588d8475fc682f241b92a3ee7a8759fa7f2ce840`](https://github.com/wso2/identity-apps/commit/588d8475fc682f241b92a3ee7a8759fa7f2ce840)]:
  - @wso2is/i18n@2.19.16
  - @wso2is/admin.organizations.v1@2.26.170
  - @wso2is/common.branding.v1@2.26.27

## 2.17.28

### Patch Changes

- [#7636](https://github.com/wso2/identity-apps/pull/7636) [`64b957d696e6e3504f21bf8dac690edea49dee0a`](https://github.com/wso2/identity-apps/commit/64b957d696e6e3504f21bf8dac690edea49dee0a) Thanks [@PasinduYeshan](https://github.com/PasinduYeshan)! - Fix attribute sorting in user profiles

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.169
  - @wso2is/common.branding.v1@2.26.26

## 2.17.27

### Patch Changes

- Updated dependencies [[`484542389020cc30563621fcb420fd814214b121`](https://github.com/wso2/identity-apps/commit/484542389020cc30563621fcb420fd814214b121), [`84aeb0b9b3edd7c4d1db93631b4c73db50426525`](https://github.com/wso2/identity-apps/commit/84aeb0b9b3edd7c4d1db93631b4c73db50426525), [`ccb0b6b1e6bc018a9dcea67ab2aa1f6856971578`](https://github.com/wso2/identity-apps/commit/ccb0b6b1e6bc018a9dcea67ab2aa1f6856971578)]:
  - @wso2is/i18n@2.19.15
  - @wso2is/core@2.6.4
  - @wso2is/admin.organizations.v1@2.26.168
  - @wso2is/common.branding.v1@2.26.25
  - @wso2is/access-control@3.3.18
  - @wso2is/forms@2.3.20
  - @wso2is/react-components@2.9.9

## 2.17.26

### Patch Changes

- Updated dependencies [[`28ce00c62618b523387d3b81812903b4028db804`](https://github.com/wso2/identity-apps/commit/28ce00c62618b523387d3b81812903b4028db804)]:
  - @wso2is/i18n@2.19.14
  - @wso2is/admin.organizations.v1@2.26.167
  - @wso2is/common.branding.v1@2.26.24

## 2.17.25

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.166
  - @wso2is/common.branding.v1@2.26.23

## 2.17.24

### Patch Changes

- Updated dependencies [[`5df48682c36c54efb1142b9e4a254b5cd94e44a6`](https://github.com/wso2/identity-apps/commit/5df48682c36c54efb1142b9e4a254b5cd94e44a6)]:
  - @wso2is/i18n@2.19.13
  - @wso2is/admin.organizations.v1@2.26.165
  - @wso2is/common.branding.v1@2.26.22

## 2.17.23

### Patch Changes

- Updated dependencies [[`38bc5ca0574d1632ffb432b198fc80596a8fe472`](https://github.com/wso2/identity-apps/commit/38bc5ca0574d1632ffb432b198fc80596a8fe472)]:
  - @wso2is/admin.organizations.v1@2.26.164
  - @wso2is/common.branding.v1@2.26.21

## 2.17.22

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.163
  - @wso2is/common.branding.v1@2.26.20

## 2.17.21

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.162
  - @wso2is/common.branding.v1@2.26.19

## 2.17.20

### Patch Changes

- Updated dependencies [[`f87912f707015c530d64ec344f20433f6e0fa485`](https://github.com/wso2/identity-apps/commit/f87912f707015c530d64ec344f20433f6e0fa485)]:
  - @wso2is/i18n@2.19.12
  - @wso2is/admin.organizations.v1@2.26.161
  - @wso2is/common.branding.v1@2.26.18

## 2.17.19

### Patch Changes

- Updated dependencies [[`36ddeaa0617e495a35379ee5012f109082c5f511`](https://github.com/wso2/identity-apps/commit/36ddeaa0617e495a35379ee5012f109082c5f511)]:
  - @wso2is/i18n@2.19.11
  - @wso2is/admin.organizations.v1@2.26.160
  - @wso2is/common.branding.v1@2.26.17

## 2.17.18

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.159
  - @wso2is/common.branding.v1@2.26.16

## 2.17.17

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.158
  - @wso2is/common.branding.v1@2.26.15

## 2.17.16

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.157
  - @wso2is/common.branding.v1@2.26.14

## 2.17.15

### Patch Changes

- Updated dependencies [[`968a51fa1d33112f4c40e65f3dd2e3a7576dae35`](https://github.com/wso2/identity-apps/commit/968a51fa1d33112f4c40e65f3dd2e3a7576dae35), [`4fd677f7cfdef94cf0a01f9b0ada0671aeeb4831`](https://github.com/wso2/identity-apps/commit/4fd677f7cfdef94cf0a01f9b0ada0671aeeb4831)]:
  - @wso2is/i18n@2.19.10
  - @wso2is/theme@2.6.9
  - @wso2is/admin.organizations.v1@2.26.156
  - @wso2is/react-components@2.9.8
  - @wso2is/common.branding.v1@2.26.13

## 2.17.14

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.155
  - @wso2is/common.branding.v1@2.26.12

## 2.17.13

### Patch Changes

- Updated dependencies [[`1fcc6b498d66115c4ecada2fb204e9aa02b4f902`](https://github.com/wso2/identity-apps/commit/1fcc6b498d66115c4ecada2fb204e9aa02b4f902)]:
  - @wso2is/admin.organizations.v1@2.26.154
  - @wso2is/common.branding.v1@2.26.11

## 2.17.12

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.153
  - @wso2is/common.branding.v1@2.26.10

## 2.17.11

### Patch Changes

- Updated dependencies [[`ac5462d1d31e99e66511f1288f5d0d9227e848c8`](https://github.com/wso2/identity-apps/commit/ac5462d1d31e99e66511f1288f5d0d9227e848c8)]:
  - @wso2is/i18n@2.19.9
  - @wso2is/admin.organizations.v1@2.26.152
  - @wso2is/common.branding.v1@2.26.9

## 2.17.10

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.151
  - @wso2is/common.branding.v1@2.26.8

## 2.17.9

### Patch Changes

- Updated dependencies [[`9959872b4af362b4d778edff0801e44eef29b86e`](https://github.com/wso2/identity-apps/commit/9959872b4af362b4d778edff0801e44eef29b86e)]:
  - @wso2is/i18n@2.19.8
  - @wso2is/admin.organizations.v1@2.26.150
  - @wso2is/common.branding.v1@2.26.7

## 2.17.8

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.149
  - @wso2is/common.branding.v1@2.26.6

## 2.17.7

### Patch Changes

- [#7541](https://github.com/wso2/identity-apps/pull/7541) [`8cebca0336f5769f65fda60960b78d8404049301`](https://github.com/wso2/identity-apps/commit/8cebca0336f5769f65fda60960b78d8404049301) Thanks [@brionmario](https://github.com/brionmario)! - Make the `ui_lang` & `accepts-cookies` preference cookies `Secure`

* [#7547](https://github.com/wso2/identity-apps/pull/7547) [`25472cb2e3404df1f97bfcadb50740ca5af8a951`](https://github.com/wso2/identity-apps/commit/25472cb2e3404df1f97bfcadb50740ca5af8a951) Thanks [@brionmario](https://github.com/brionmario)! - - Bump `@oxygen-ui` version.
  - Fix https://github.com/wso2/product-is/issues/22470
  - Fix https://github.com/wso2/product-is/issues/22471
* Updated dependencies [[`8cebca0336f5769f65fda60960b78d8404049301`](https://github.com/wso2/identity-apps/commit/8cebca0336f5769f65fda60960b78d8404049301), [`2d217e1db4e15705aff2c18a68fcb8e51f4db319`](https://github.com/wso2/identity-apps/commit/2d217e1db4e15705aff2c18a68fcb8e51f4db319), [`602921db40f920071cc38ccf8735f048a9486ebb`](https://github.com/wso2/identity-apps/commit/602921db40f920071cc38ccf8735f048a9486ebb), [`25472cb2e3404df1f97bfcadb50740ca5af8a951`](https://github.com/wso2/identity-apps/commit/25472cb2e3404df1f97bfcadb50740ca5af8a951)]:
  - @wso2is/react-components@2.9.7
  - @wso2is/core@2.6.3
  - @wso2is/i18n@2.19.7
  - @wso2is/theme@2.6.8
  - @wso2is/admin.organizations.v1@2.26.148
  - @wso2is/common.branding.v1@2.26.5
  - @wso2is/access-control@3.3.17
  - @wso2is/forms@2.3.19

## 2.17.6

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.147
  - @wso2is/common.branding.v1@2.26.4

## 2.17.5

### Patch Changes

- [#7542](https://github.com/wso2/identity-apps/pull/7542) [`4aa42a7b50bfdf942d145a27032e71eea2969c54`](https://github.com/wso2/identity-apps/commit/4aa42a7b50bfdf942d145a27032e71eea2969c54) Thanks [@amanda-ariyaratne](https://github.com/amanda-ariyaratne)! - read consoleApp.path from deployment.toml

- Updated dependencies [[`4a8f0320d82b3c2ed9f26473e0d950a74a6080a8`](https://github.com/wso2/identity-apps/commit/4a8f0320d82b3c2ed9f26473e0d950a74a6080a8), [`d1bb49ef3881a4569df6ff2c976a250bb886e091`](https://github.com/wso2/identity-apps/commit/d1bb49ef3881a4569df6ff2c976a250bb886e091), [`863e421af246486a4d00034666ff3d64c13f37ce`](https://github.com/wso2/identity-apps/commit/863e421af246486a4d00034666ff3d64c13f37ce), [`8156ef36ebc15563e88b42477a2ce40a936d7add`](https://github.com/wso2/identity-apps/commit/8156ef36ebc15563e88b42477a2ce40a936d7add), [`8161cc441a1cf598f59f50e26d55527a1eb07cc7`](https://github.com/wso2/identity-apps/commit/8161cc441a1cf598f59f50e26d55527a1eb07cc7)]:
  - @wso2is/i18n@2.19.6
  - @wso2is/theme@2.6.7
  - @wso2is/react-components@2.9.6
  - @wso2is/admin.organizations.v1@2.26.146
  - @wso2is/common.branding.v1@2.26.3

## 2.17.4

### Patch Changes

- Updated dependencies [[`b4cba28321177f383170ac4bb7b4d75ce7ca404b`](https://github.com/wso2/identity-apps/commit/b4cba28321177f383170ac4bb7b4d75ce7ca404b)]:
  - @wso2is/i18n@2.19.5
  - @wso2is/admin.organizations.v1@2.26.145
  - @wso2is/common.branding.v1@2.26.2

## 2.17.3

### Patch Changes

- Updated dependencies [[`43ab5e89caf6862202104d13ecc45454c04c7fb0`](https://github.com/wso2/identity-apps/commit/43ab5e89caf6862202104d13ecc45454c04c7fb0)]:
  - @wso2is/forms@2.3.18
  - @wso2is/admin.organizations.v1@2.26.144
  - @wso2is/common.branding.v1@2.26.1

## 2.17.2

### Patch Changes

- [#7522](https://github.com/wso2/identity-apps/pull/7522) [`06767914b6ff26d910972e9c05c0738a8002c86b`](https://github.com/wso2/identity-apps/commit/06767914b6ff26d910972e9c05c0738a8002c86b) Thanks [@brionmario](https://github.com/brionmario)! - Update `contextPath` resolving logic

- Updated dependencies [[`0aca53b8d7f18b9d8488911500b86c7178eb9be6`](https://github.com/wso2/identity-apps/commit/0aca53b8d7f18b9d8488911500b86c7178eb9be6), [`36688f8894c54be04e79e8d2f2c97ddba30f688d`](https://github.com/wso2/identity-apps/commit/36688f8894c54be04e79e8d2f2c97ddba30f688d), [`04be5207ce0c3539ae960f3417151baa3d5bcddd`](https://github.com/wso2/identity-apps/commit/04be5207ce0c3539ae960f3417151baa3d5bcddd)]:
  - @wso2is/react-components@2.9.5
  - @wso2is/core@2.6.2
  - @wso2is/common.branding.v1@2.26.0
  - @wso2is/i18n@2.19.4
  - @wso2is/admin.organizations.v1@2.26.143
  - @wso2is/access-control@3.3.16
  - @wso2is/forms@2.3.17

## 2.17.1

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.142
  - @wso2is/common.branding.v1@2.25.115

## 2.17.0

### Minor Changes

- [#7484](https://github.com/wso2/identity-apps/pull/7484) [`935b7aba2e1cc618588ec76325945dc00c12cba5`](https://github.com/wso2/identity-apps/commit/935b7aba2e1cc618588ec76325945dc00c12cba5) Thanks [@brionmario](https://github.com/brionmario)! - This pull request introduces support for a configurable proxy context path across multiple files in the project. The changes ensure that the application can dynamically handle different proxy context paths based on the server configuration.

  Ex: The My Account can be hosted under `https://is.dev.wso2.com/auth/t/brionmario.com/myaccount`.
  ⚠️ Note that `auth` is the context path.

  #### Pre-requisites

  We currently need the following NGINX configuration.

  - `auth` is the proxy context path.
  - `https://is.dev.wso2.com` is the server host.

  ```nginx
  upstream ssl.is.dev.wso2.com {
      server 127.0.0.1:9443;
      ip_hash;
  }

  server {
  listen 443 ssl;
      server_name is.dev.wso2.com;
      ssl_certificate /opt/homebrew/etc/nginx/ssl/certificate.crt;
      ssl_certificate_key /opt/homebrew/etc/nginx/ssl/privateKey.key;

      location /auth/ {
          proxy_set_header X-Forwarded-Host $host;
          proxy_set_header X-Forwarded-Server $host;
          proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
          proxy_set_header Host $http_host;
          proxy_read_timeout 5m;
          proxy_send_timeout 5m;
          proxy_pass https://ssl.is.dev.wso2.com/;

          # Dynamically rewrite cookie paths based on the tenant
          proxy_cookie_path ~^/(/)? /auth/$1;
          proxy_cookie_path / /auth;

          # Match and rewrite tenant-specific cookie paths
          proxy_cookie_path ~^/auth/(t/[^/]+)/ /auth/$1;

          proxy_redirect https://is.dev.wso2.com/auth/ https://is.dev.wso2.com/auth/;
          proxy_redirect https://is.dev.wso2.com/ https://is.dev.wso2.com/auth/;
          proxy_redirect https://is.dev.wso2.com:443/ https://is.dev.wso2.com/auth/;

          proxy_http_version 1.1;
          proxy_set_header Upgrade $http_upgrade;
          proxy_set_header Connection "upgrade";
      }

      location /console {
          rewrite ^/console(.*)$ /auth/console$1 last;

          proxy_set_header X-Forwarded-Host $host;
          proxy_set_header X-Forwarded-Server $host;
          proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
          proxy_set_header Host $http_host;

          proxy_read_timeout 5m;
          proxy_send_timeout 5m;

          # Forward the rewritten path to the backend
          proxy_pass https://ssl.is.dev.wso2.com/;

          # Dynamically handle tenant-specific redirects
          proxy_redirect ~^https://is\.dev\.wso2\.com/auth/(t/[^/]+)/console https://is.dev.wso2.com/console;
      }

      location /myaccount {
          rewrite ^/myaccount(.*)$ /auth/myaccount$1 last;

          proxy_set_header X-Forwarded-Host $host;
          proxy_set_header X-Forwarded-Server $host;
          proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
          proxy_set_header Host $http_host;

          proxy_read_timeout 5m;
          proxy_send_timeout 5m;

          # Forward the rewritten path to the backend
          proxy_pass https://ssl.is.dev.wso2.com/;

          # Dynamically handle tenant-specific redirects
          proxy_redirect ~^https://is\.dev\.wso2\.com/auth/(t/[^/]+)/myaccount https://is.dev.wso2.com/myaccount;
      }
  }
  ```

  #### Consuming the context path

  Context path configuration is consumed in different ways.

  1. Get the `proxy context` path defined in `server.proxy_context_path` using the Java Util in the JSP files.

  ```js
  var proxyContextPathGlobal =
    "<%=ServerConfiguration.getInstance().getFirstProperty(PROXY_CONTEXT_PATH)%>";
  ```

  2. Additionally, can override the context path per app with a TOML config.

  ```toml
  [console]
  proxy_context_path = "auth"
  ```

## 2.16.28

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.141
  - @wso2is/common.branding.v1@2.25.114

## 2.16.27

### Patch Changes

- Updated dependencies [[`6994a4d6ef9d39263556cb06ece735cd72c96bf5`](https://github.com/wso2/identity-apps/commit/6994a4d6ef9d39263556cb06ece735cd72c96bf5), [`2c831ff7dc0a263fc0ed20b4599f4a13dd4dc6df`](https://github.com/wso2/identity-apps/commit/2c831ff7dc0a263fc0ed20b4599f4a13dd4dc6df)]:
  - @wso2is/theme@2.6.6
  - @wso2is/react-components@2.9.4
  - @wso2is/i18n@2.19.3
  - @wso2is/admin.organizations.v1@2.26.140
  - @wso2is/common.branding.v1@2.25.113

## 2.16.26

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.139
  - @wso2is/common.branding.v1@2.25.112

## 2.16.25

### Patch Changes

- [#7501](https://github.com/wso2/identity-apps/pull/7501) [`480166a60002ab0a856aeada79fa3b7fb0a814ce`](https://github.com/wso2/identity-apps/commit/480166a60002ab0a856aeada79fa3b7fb0a814ce) Thanks [@amanda-ariyaratne](https://github.com/amanda-ariyaratne)! - change isReadOnlyUser property schema

- Updated dependencies [[`79babcaf1edcd195d6da04f39903056b106b1c32`](https://github.com/wso2/identity-apps/commit/79babcaf1edcd195d6da04f39903056b106b1c32)]:
  - @wso2is/theme@2.6.5
  - @wso2is/admin.organizations.v1@2.26.138
  - @wso2is/react-components@2.9.3
  - @wso2is/common.branding.v1@2.25.111

## 2.16.24

### Patch Changes

- Updated dependencies [[`bb8c0b38541fe6bb367f74621b4c27587d82ebdd`](https://github.com/wso2/identity-apps/commit/bb8c0b38541fe6bb367f74621b4c27587d82ebdd)]:
  - @wso2is/core@2.6.1
  - @wso2is/admin.organizations.v1@2.26.137
  - @wso2is/common.branding.v1@2.25.110
  - @wso2is/access-control@3.3.15
  - @wso2is/forms@2.3.16
  - @wso2is/i18n@2.19.2
  - @wso2is/react-components@2.9.2

## 2.16.23

### Patch Changes

- Updated dependencies [[`18a74388ea24649a45d9cf9cf47cee491bd7b216`](https://github.com/wso2/identity-apps/commit/18a74388ea24649a45d9cf9cf47cee491bd7b216)]:
  - @wso2is/i18n@2.19.1
  - @wso2is/admin.organizations.v1@2.26.136
  - @wso2is/common.branding.v1@2.25.109

## 2.16.22

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.135
  - @wso2is/common.branding.v1@2.25.108

## 2.16.21

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.134
  - @wso2is/common.branding.v1@2.25.107

## 2.16.20

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.133
  - @wso2is/common.branding.v1@2.25.106

## 2.16.19

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.132
  - @wso2is/common.branding.v1@2.25.105

## 2.16.18

### Patch Changes

- Updated dependencies [[`5f74a67b842b049e740d0c006410c055249e5c0d`](https://github.com/wso2/identity-apps/commit/5f74a67b842b049e740d0c006410c055249e5c0d)]:
  - @wso2is/i18n@2.19.0
  - @wso2is/admin.organizations.v1@2.26.131
  - @wso2is/common.branding.v1@2.25.104

## 2.16.17

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.130
  - @wso2is/common.branding.v1@2.25.103

## 2.16.16

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.129
  - @wso2is/common.branding.v1@2.25.102

## 2.16.15

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.128
  - @wso2is/common.branding.v1@2.25.101

## 2.16.14

### Patch Changes

- [#7457](https://github.com/wso2/identity-apps/pull/7457) [`c1567e073a5a1589496101d34019dea11f215949`](https://github.com/wso2/identity-apps/commit/c1567e073a5a1589496101d34019dea11f215949) Thanks [@PasinduYeshan](https://github.com/PasinduYeshan)! - Fix SCIM complex attribute handling logics in user profiles

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.127
  - @wso2is/common.branding.v1@2.25.100

## 2.16.13

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.126
  - @wso2is/common.branding.v1@2.25.99

## 2.16.12

### Patch Changes

- Updated dependencies [[`216ef9336657dee546fd212705ccc023e61fb923`](https://github.com/wso2/identity-apps/commit/216ef9336657dee546fd212705ccc023e61fb923)]:
  - @wso2is/i18n@2.18.3
  - @wso2is/admin.organizations.v1@2.26.125
  - @wso2is/common.branding.v1@2.25.98

## 2.16.11

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.124
  - @wso2is/common.branding.v1@2.25.97

## 2.16.10

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.123
  - @wso2is/common.branding.v1@2.25.96

## 2.16.9

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.122
  - @wso2is/common.branding.v1@2.25.95

## 2.16.8

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.121
  - @wso2is/common.branding.v1@2.25.94

## 2.16.7

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.120
  - @wso2is/common.branding.v1@2.25.93

## 2.16.6

### Patch Changes

- Updated dependencies [[`c9245493cf5b3ae0f02b13d85c3905223cfcb21d`](https://github.com/wso2/identity-apps/commit/c9245493cf5b3ae0f02b13d85c3905223cfcb21d)]:
  - @wso2is/admin.organizations.v1@2.26.119
  - @wso2is/common.branding.v1@2.25.92

## 2.16.5

### Patch Changes

- [#7332](https://github.com/wso2/identity-apps/pull/7332) [`4da42930c024dedb5002867b82928df3198c5546`](https://github.com/wso2/identity-apps/commit/4da42930c024dedb5002867b82928df3198c5546) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Remove barrel files from @wso2is/admin.core.v1 module

- Updated dependencies [[`4da42930c024dedb5002867b82928df3198c5546`](https://github.com/wso2/identity-apps/commit/4da42930c024dedb5002867b82928df3198c5546), [`1aa2273fe1f0a066f9623e6b2a25833f277be7f9`](https://github.com/wso2/identity-apps/commit/1aa2273fe1f0a066f9623e6b2a25833f277be7f9)]:
  - @wso2is/admin.organizations.v1@2.26.118
  - @wso2is/common.branding.v1@2.25.91
  - @wso2is/react-components@2.9.1
  - @wso2is/theme@2.6.4
  - @wso2is/i18n@2.18.2

## 2.16.4

### Patch Changes

- [#7423](https://github.com/wso2/identity-apps/pull/7423) [`e6715bb83a7e674a02443f68ffdd71aeb82f64ed`](https://github.com/wso2/identity-apps/commit/e6715bb83a7e674a02443f68ffdd71aeb82f64ed) Thanks [@PasinduYeshan](https://github.com/PasinduYeshan)! - Improve multi valued attribute fields in user profile

- Updated dependencies [[`756bca6449a5f4092cbea1a27939cd2c95452c4c`](https://github.com/wso2/identity-apps/commit/756bca6449a5f4092cbea1a27939cd2c95452c4c)]:
  - @wso2is/i18n@2.18.1
  - @wso2is/admin.organizations.v1@2.26.117
  - @wso2is/common.branding.v1@2.25.90

## 2.16.3

### Patch Changes

- Updated dependencies [[`6d6d70456efbff3725a566889de169fb91eba0a3`](https://github.com/wso2/identity-apps/commit/6d6d70456efbff3725a566889de169fb91eba0a3)]:
  - @wso2is/i18n@2.18.0
  - @wso2is/admin.organizations.v1@2.26.116
  - @wso2is/common.branding.v1@2.25.89

## 2.16.2

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.115
  - @wso2is/common.branding.v1@2.25.88

## 2.16.1

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.114
  - @wso2is/common.branding.v1@2.25.87

## 2.16.0

### Minor Changes

- [#7353](https://github.com/wso2/identity-apps/pull/7353) [`b67d22c81d5c8be72c09abd36ed829a88fb22a4b`](https://github.com/wso2/identity-apps/commit/b67d22c81d5c8be72c09abd36ed829a88fb22a4b) Thanks [@brionmario](https://github.com/brionmario)! - Integrate `tldts` to derive the `domain` name

### Patch Changes

- Updated dependencies [[`b67d22c81d5c8be72c09abd36ed829a88fb22a4b`](https://github.com/wso2/identity-apps/commit/b67d22c81d5c8be72c09abd36ed829a88fb22a4b), [`985c81584c0d9d2a803b3ee12fc80d473249e341`](https://github.com/wso2/identity-apps/commit/985c81584c0d9d2a803b3ee12fc80d473249e341)]:
  - @wso2is/react-components@2.9.0
  - @wso2is/core@2.6.0
  - @wso2is/i18n@2.17.0
  - @wso2is/admin.organizations.v1@2.26.113
  - @wso2is/common.branding.v1@2.25.86
  - @wso2is/access-control@3.3.14
  - @wso2is/forms@2.3.15

## 2.15.8

### Patch Changes

- Updated dependencies [[`bbfb046145fb557911950c923dc7dd08507f6822`](https://github.com/wso2/identity-apps/commit/bbfb046145fb557911950c923dc7dd08507f6822)]:
  - @wso2is/i18n@2.16.12
  - @wso2is/admin.organizations.v1@2.26.112
  - @wso2is/common.branding.v1@2.25.85

## 2.15.7

### Patch Changes

- Updated dependencies [[`9b6fe9141f5260d6e3760298badd6e0f6c7ec499`](https://github.com/wso2/identity-apps/commit/9b6fe9141f5260d6e3760298badd6e0f6c7ec499)]:
  - @wso2is/react-components@2.8.27
  - @wso2is/theme@2.6.3
  - @wso2is/i18n@2.16.11
  - @wso2is/admin.organizations.v1@2.26.111
  - @wso2is/common.branding.v1@2.25.84

## 2.15.6

### Patch Changes

- Updated dependencies [[`f5eb7968aa0f8482f61b3d3fd8809dc82fb6457f`](https://github.com/wso2/identity-apps/commit/f5eb7968aa0f8482f61b3d3fd8809dc82fb6457f)]:
  - @wso2is/i18n@2.16.10
  - @wso2is/admin.organizations.v1@2.26.110
  - @wso2is/common.branding.v1@2.25.83

## 2.15.5

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.109
  - @wso2is/common.branding.v1@2.25.82

## 2.15.4

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.108
  - @wso2is/common.branding.v1@2.25.81

## 2.15.3

### Patch Changes

- Updated dependencies [[`651f2836dd609e7d87d67549b4d5faef2d7aee14`](https://github.com/wso2/identity-apps/commit/651f2836dd609e7d87d67549b4d5faef2d7aee14)]:
  - @wso2is/i18n@2.16.9
  - @wso2is/admin.organizations.v1@2.26.107
  - @wso2is/common.branding.v1@2.25.80

## 2.15.2

### Patch Changes

- Updated dependencies [[`6a86d803a5997538ab424336e29f7401c7fb3582`](https://github.com/wso2/identity-apps/commit/6a86d803a5997538ab424336e29f7401c7fb3582)]:
  - @wso2is/i18n@2.16.8
  - @wso2is/admin.organizations.v1@2.26.106
  - @wso2is/common.branding.v1@2.25.79

## 2.15.1

### Patch Changes

- Updated dependencies [[`92a6766086071fd5e0986f91803804783b9159bf`](https://github.com/wso2/identity-apps/commit/92a6766086071fd5e0986f91803804783b9159bf)]:
  - @wso2is/core@2.5.9
  - @wso2is/admin.organizations.v1@2.26.105
  - @wso2is/common.branding.v1@2.25.78
  - @wso2is/access-control@3.3.13
  - @wso2is/forms@2.3.14
  - @wso2is/i18n@2.16.7
  - @wso2is/react-components@2.8.26

## 2.15.0

### Minor Changes

- [#7350](https://github.com/wso2/identity-apps/pull/7350) [`689dcc45ad43831b2805c3b91f04bdd254e1a7ef`](https://github.com/wso2/identity-apps/commit/689dcc45ad43831b2805c3b91f04bdd254e1a7ef) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Introduce push authenticator configuration support in my account

### Patch Changes

- Updated dependencies [[`689dcc45ad43831b2805c3b91f04bdd254e1a7ef`](https://github.com/wso2/identity-apps/commit/689dcc45ad43831b2805c3b91f04bdd254e1a7ef)]:
  - @wso2is/theme@2.6.2
  - @wso2is/i18n@2.16.6
  - @wso2is/admin.organizations.v1@2.26.104
  - @wso2is/react-components@2.8.25
  - @wso2is/common.branding.v1@2.25.77

## 2.14.23

### Patch Changes

- Updated dependencies [[`897424e026699eb987ff8a0fb473e6bba5f8c117`](https://github.com/wso2/identity-apps/commit/897424e026699eb987ff8a0fb473e6bba5f8c117), [`9e3977c9c5e90cbe454147b42b121aecc28d9ab9`](https://github.com/wso2/identity-apps/commit/9e3977c9c5e90cbe454147b42b121aecc28d9ab9)]:
  - @wso2is/i18n@2.16.5
  - @wso2is/admin.organizations.v1@2.26.103
  - @wso2is/common.branding.v1@2.25.76

## 2.14.22

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.102
  - @wso2is/common.branding.v1@2.25.75

## 2.14.21

### Patch Changes

- Updated dependencies [[`0939ecb46c7e1d115924c6da953d2f575ebbf83a`](https://github.com/wso2/identity-apps/commit/0939ecb46c7e1d115924c6da953d2f575ebbf83a)]:
  - @wso2is/i18n@2.16.4
  - @wso2is/admin.organizations.v1@2.26.101
  - @wso2is/common.branding.v1@2.25.74

## 2.14.20

### Patch Changes

- Updated dependencies [[`20852203b5868edd1045c8ea236955076b85cdfc`](https://github.com/wso2/identity-apps/commit/20852203b5868edd1045c8ea236955076b85cdfc)]:
  - @wso2is/i18n@2.16.3
  - @wso2is/admin.organizations.v1@2.26.100
  - @wso2is/common.branding.v1@2.25.73

## 2.14.19

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.99
  - @wso2is/common.branding.v1@2.25.72

## 2.14.18

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.98
  - @wso2is/common.branding.v1@2.25.71

## 2.14.17

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.97
  - @wso2is/common.branding.v1@2.25.70

## 2.14.16

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.96
  - @wso2is/common.branding.v1@2.25.69

## 2.14.15

### Patch Changes

- [#7362](https://github.com/wso2/identity-apps/pull/7362) [`31b4e92ae73fea1372a03f9aa0511f062030e44f`](https://github.com/wso2/identity-apps/commit/31b4e92ae73fea1372a03f9aa0511f062030e44f) Thanks [@amanda-ariyaratne](https://github.com/amanda-ariyaratne)! - Add system schema

- Updated dependencies [[`31b4e92ae73fea1372a03f9aa0511f062030e44f`](https://github.com/wso2/identity-apps/commit/31b4e92ae73fea1372a03f9aa0511f062030e44f)]:
  - @wso2is/core@2.5.8
  - @wso2is/admin.organizations.v1@2.26.95
  - @wso2is/common.branding.v1@2.25.68
  - @wso2is/access-control@3.3.12
  - @wso2is/forms@2.3.13
  - @wso2is/i18n@2.16.2
  - @wso2is/react-components@2.8.24

## 2.14.14

### Patch Changes

- Updated dependencies [[`5d39c0975774564423edebcb268291eb24932e23`](https://github.com/wso2/identity-apps/commit/5d39c0975774564423edebcb268291eb24932e23), [`3811ae3d223db8bf4fa5315f61d19a11aecc32a9`](https://github.com/wso2/identity-apps/commit/3811ae3d223db8bf4fa5315f61d19a11aecc32a9), [`7de99c9b05b5f11e8350796ba370d54e8b2dc181`](https://github.com/wso2/identity-apps/commit/7de99c9b05b5f11e8350796ba370d54e8b2dc181)]:
  - @wso2is/i18n@2.16.1
  - @wso2is/theme@2.6.1
  - @wso2is/admin.organizations.v1@2.26.94
  - @wso2is/react-components@2.8.23
  - @wso2is/common.branding.v1@2.25.67

## 2.14.13

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.93
  - @wso2is/common.branding.v1@2.25.66

## 2.14.12

### Patch Changes

- [#7352](https://github.com/wso2/identity-apps/pull/7352) [`50b9ac91f7ff1da3f2e9d3d4ec99a84ff16f3523`](https://github.com/wso2/identity-apps/commit/50b9ac91f7ff1da3f2e9d3d4ec99a84ff16f3523) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Add support for supportedByDefault flag in my account and console

- Updated dependencies [[`363aeec4c658628cf89027a9f81f52f545421842`](https://github.com/wso2/identity-apps/commit/363aeec4c658628cf89027a9f81f52f545421842), [`50b9ac91f7ff1da3f2e9d3d4ec99a84ff16f3523`](https://github.com/wso2/identity-apps/commit/50b9ac91f7ff1da3f2e9d3d4ec99a84ff16f3523), [`abf5c953b8f48db5cdb855e75f5c1b847d1e42f0`](https://github.com/wso2/identity-apps/commit/abf5c953b8f48db5cdb855e75f5c1b847d1e42f0)]:
  - @wso2is/i18n@2.16.0
  - @wso2is/core@2.5.7
  - @wso2is/admin.organizations.v1@2.26.92
  - @wso2is/common.branding.v1@2.25.65
  - @wso2is/access-control@3.3.11
  - @wso2is/forms@2.3.12
  - @wso2is/react-components@2.8.22

## 2.14.11

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.91
  - @wso2is/common.branding.v1@2.25.64

## 2.14.10

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.90
  - @wso2is/common.branding.v1@2.25.63

## 2.14.9

### Patch Changes

- Updated dependencies [[`f2c7a35ce347d4ac7e3e15f3f50404c9d701d212`](https://github.com/wso2/identity-apps/commit/f2c7a35ce347d4ac7e3e15f3f50404c9d701d212), [`f6939061baec44323111cd5a09164d1e7a441324`](https://github.com/wso2/identity-apps/commit/f6939061baec44323111cd5a09164d1e7a441324)]:
  - @wso2is/i18n@2.15.2
  - @wso2is/admin.organizations.v1@2.26.89
  - @wso2is/common.branding.v1@2.25.62

## 2.14.8

### Patch Changes

- Updated dependencies [[`ad9d93a8a57e076b40ef78674ed0242e8bbeca91`](https://github.com/wso2/identity-apps/commit/ad9d93a8a57e076b40ef78674ed0242e8bbeca91)]:
  - @wso2is/admin.organizations.v1@2.26.88
  - @wso2is/common.branding.v1@2.25.61

## 2.14.7

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.87
  - @wso2is/common.branding.v1@2.25.60

## 2.14.6

### Patch Changes

- Updated dependencies [[`4497e3e2a3ec1ea0ca94aad71d3bd8580e3f1b98`](https://github.com/wso2/identity-apps/commit/4497e3e2a3ec1ea0ca94aad71d3bd8580e3f1b98)]:
  - @wso2is/core@2.5.6
  - @wso2is/i18n@2.15.1
  - @wso2is/admin.organizations.v1@2.26.86
  - @wso2is/common.branding.v1@2.25.59
  - @wso2is/access-control@3.3.10
  - @wso2is/forms@2.3.11
  - @wso2is/react-components@2.8.21

## 2.14.5

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.85
  - @wso2is/common.branding.v1@2.25.58

## 2.14.4

### Patch Changes

- [#7318](https://github.com/wso2/identity-apps/pull/7318) [`23bd7d4f6d6d70d789ad7115ffd1fbec742455a6`](https://github.com/wso2/identity-apps/commit/23bd7d4f6d6d70d789ad7115ffd1fbec742455a6) Thanks [@JeethJJ](https://github.com/JeethJJ)! - Bump oxygen version and enable active policy view.

* [#7313](https://github.com/wso2/identity-apps/pull/7313) [`ad63bbe54541ed6b28e1f254f3e7f5e7b6767d7b`](https://github.com/wso2/identity-apps/commit/ad63bbe54541ed6b28e1f254f3e7f5e7b6767d7b) Thanks [@JeethJJ](https://github.com/JeethJJ)! - Bump oxygen version

* Updated dependencies [[`9ecf97c14319c2af32a0ef375c02c4b70cf159d5`](https://github.com/wso2/identity-apps/commit/9ecf97c14319c2af32a0ef375c02c4b70cf159d5), [`23bd7d4f6d6d70d789ad7115ffd1fbec742455a6`](https://github.com/wso2/identity-apps/commit/23bd7d4f6d6d70d789ad7115ffd1fbec742455a6), [`ad63bbe54541ed6b28e1f254f3e7f5e7b6767d7b`](https://github.com/wso2/identity-apps/commit/ad63bbe54541ed6b28e1f254f3e7f5e7b6767d7b), [`5a5577aacf0a12d03246c9b829c8168296b37dcf`](https://github.com/wso2/identity-apps/commit/5a5577aacf0a12d03246c9b829c8168296b37dcf)]:
  - @wso2is/i18n@2.15.0
  - @wso2is/admin.organizations.v1@2.26.84
  - @wso2is/common.branding.v1@2.25.57
  - @wso2is/react-components@2.8.20

## 2.14.3

### Patch Changes

- [#7306](https://github.com/wso2/identity-apps/pull/7306) [`f9db643943377216b8525a183f3ad4855a3bd4af`](https://github.com/wso2/identity-apps/commit/f9db643943377216b8525a183f3ad4855a3bd4af) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Update oxygen-ui to 2.2.0

- Updated dependencies [[`f9db643943377216b8525a183f3ad4855a3bd4af`](https://github.com/wso2/identity-apps/commit/f9db643943377216b8525a183f3ad4855a3bd4af)]:
  - @wso2is/admin.organizations.v1@2.26.83
  - @wso2is/common.branding.v1@2.25.56
  - @wso2is/react-components@2.8.19

## 2.14.2

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.82
  - @wso2is/common.branding.v1@2.25.55

## 2.14.1

### Patch Changes

- Updated dependencies [[`d18c7c8d774be7063e00ab9ccfd8edb65b77ff13`](https://github.com/wso2/identity-apps/commit/d18c7c8d774be7063e00ab9ccfd8edb65b77ff13)]:
  - @wso2is/admin.organizations.v1@2.26.81
  - @wso2is/common.branding.v1@2.25.54

## 2.14.0

### Minor Changes

- [#7292](https://github.com/wso2/identity-apps/pull/7292) [`cd827d04f98a519804f1f9996a1dc3a831278df1`](https://github.com/wso2/identity-apps/commit/cd827d04f98a519804f1f9996a1dc3a831278df1) Thanks [@savindi7](https://github.com/savindi7)! - Add RTL support for Authentication and Recovery portals.

### Patch Changes

- Updated dependencies [[`cd827d04f98a519804f1f9996a1dc3a831278df1`](https://github.com/wso2/identity-apps/commit/cd827d04f98a519804f1f9996a1dc3a831278df1)]:
  - @wso2is/theme@2.6.0
  - @wso2is/admin.organizations.v1@2.26.80
  - @wso2is/react-components@2.8.18
  - @wso2is/common.branding.v1@2.25.53

## 2.13.58

### Patch Changes

- [#7277](https://github.com/wso2/identity-apps/pull/7277) [`c1394df22ae507e372f5b7e091be2dceb581d5e0`](https://github.com/wso2/identity-apps/commit/c1394df22ae507e372f5b7e091be2dceb581d5e0) Thanks [@PasinduYeshan](https://github.com/PasinduYeshan)! - Improve multi email and mobile UI

* [#7278](https://github.com/wso2/identity-apps/pull/7278) [`dc905cbbb85b59b2c0a88c3f3044192b2548c3ed`](https://github.com/wso2/identity-apps/commit/dc905cbbb85b59b2c0a88c3f3044192b2548c3ed) Thanks [@SujanSanjula96](https://github.com/SujanSanjula96)! - Fix change password failure for suborg users via myaccount

* Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.79
  - @wso2is/common.branding.v1@2.25.52

## 2.13.57

### Patch Changes

- Updated dependencies [[`e7d200f21f5a9d6113dba7959b07a0b96bc8d118`](https://github.com/wso2/identity-apps/commit/e7d200f21f5a9d6113dba7959b07a0b96bc8d118)]:
  - @wso2is/forms@2.3.10
  - @wso2is/admin.organizations.v1@2.26.78
  - @wso2is/common.branding.v1@2.25.51

## 2.13.56

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.77
  - @wso2is/common.branding.v1@2.25.50

## 2.13.55

### Patch Changes

- [#7286](https://github.com/wso2/identity-apps/pull/7286) [`f1173193bb885f71c7d25fae5bfd011dfb70d79a`](https://github.com/wso2/identity-apps/commit/f1173193bb885f71c7d25fae5bfd011dfb70d79a) Thanks [@savindi7](https://github.com/savindi7)! - Bump apps

- Updated dependencies [[`c2568dbe95e01427899dbb6c71c6e04d8941e308`](https://github.com/wso2/identity-apps/commit/c2568dbe95e01427899dbb6c71c6e04d8941e308), [`f1173193bb885f71c7d25fae5bfd011dfb70d79a`](https://github.com/wso2/identity-apps/commit/f1173193bb885f71c7d25fae5bfd011dfb70d79a)]:
  - @wso2is/admin.organizations.v1@2.26.76
  - @wso2is/i18n@2.14.6
  - @wso2is/theme@2.5.1
  - @wso2is/common.branding.v1@2.25.49
  - @wso2is/react-components@2.8.17

## 2.13.54

### Patch Changes

- Updated dependencies [[`c01fab399c1832cfe7551229f608a8ff1020b7e8`](https://github.com/wso2/identity-apps/commit/c01fab399c1832cfe7551229f608a8ff1020b7e8)]:
  - @wso2is/core@2.5.5
  - @wso2is/i18n@2.14.5
  - @wso2is/admin.organizations.v1@2.26.75
  - @wso2is/common.branding.v1@2.25.48
  - @wso2is/access-control@3.3.9
  - @wso2is/forms@2.3.9
  - @wso2is/react-components@2.8.16

## 2.13.53

### Patch Changes

- Updated dependencies [[`664b1ec3c513595cdcc91216af4371dbe70ab996`](https://github.com/wso2/identity-apps/commit/664b1ec3c513595cdcc91216af4371dbe70ab996)]:
  - @wso2is/theme@2.5.0
  - @wso2is/admin.organizations.v1@2.26.74
  - @wso2is/react-components@2.8.15
  - @wso2is/common.branding.v1@2.25.47

## 2.13.52

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.73
  - @wso2is/common.branding.v1@2.25.46

## 2.13.51

### Patch Changes

- [#7239](https://github.com/wso2/identity-apps/pull/7239) [`398c39ec452d460994a3a0a6425115678538e49b`](https://github.com/wso2/identity-apps/commit/398c39ec452d460994a3a0a6425115678538e49b) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Add the option to modify the primary user store domain name in console and myaccount apps

- Updated dependencies [[`398c39ec452d460994a3a0a6425115678538e49b`](https://github.com/wso2/identity-apps/commit/398c39ec452d460994a3a0a6425115678538e49b)]:
  - @wso2is/admin.organizations.v1@2.26.72
  - @wso2is/react-components@2.8.14
  - @wso2is/core@2.5.4
  - @wso2is/common.branding.v1@2.25.45
  - @wso2is/access-control@3.3.8
  - @wso2is/forms@2.3.8
  - @wso2is/i18n@2.14.4

## 2.13.50

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.71
  - @wso2is/common.branding.v1@2.25.44

## 2.13.49

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.70
  - @wso2is/common.branding.v1@2.25.43

## 2.13.48

### Patch Changes

- [#7262](https://github.com/wso2/identity-apps/pull/7262) [`246a14f97e64463c3a1a81a843e3eb9bbdc76144`](https://github.com/wso2/identity-apps/commit/246a14f97e64463c3a1a81a843e3eb9bbdc76144) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Add schema attribute profile based validation to my account

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.69
  - @wso2is/common.branding.v1@2.25.42

## 2.13.47

### Patch Changes

- [#7258](https://github.com/wso2/identity-apps/pull/7258) [`403d351f2cb978fc4e2c02d49160af509a50a112`](https://github.com/wso2/identity-apps/commit/403d351f2cb978fc4e2c02d49160af509a50a112) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Revert pnpm version back to v8.7.4

- Updated dependencies [[`403d351f2cb978fc4e2c02d49160af509a50a112`](https://github.com/wso2/identity-apps/commit/403d351f2cb978fc4e2c02d49160af509a50a112)]:
  - @wso2is/admin.organizations.v1@2.26.68
  - @wso2is/common.branding.v1@2.25.41

## 2.13.46

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.67
  - @wso2is/common.branding.v1@2.25.40

## 2.13.45

### Patch Changes

- [#7238](https://github.com/wso2/identity-apps/pull/7238) [`56322497c76af2999e4945502296bf2257f14c10`](https://github.com/wso2/identity-apps/commit/56322497c76af2999e4945502296bf2257f14c10) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Move React version to pnpm catalog

- Updated dependencies [[`56322497c76af2999e4945502296bf2257f14c10`](https://github.com/wso2/identity-apps/commit/56322497c76af2999e4945502296bf2257f14c10)]:
  - @wso2is/admin.organizations.v1@2.26.66
  - @wso2is/common.branding.v1@2.25.39

## 2.13.44

### Patch Changes

- Updated dependencies [[`97aae1b9168c49e72cd544ded82d53c8fa16fff0`](https://github.com/wso2/identity-apps/commit/97aae1b9168c49e72cd544ded82d53c8fa16fff0)]:
  - @wso2is/core@2.5.3
  - @wso2is/admin.organizations.v1@2.26.65
  - @wso2is/common.branding.v1@2.25.38
  - @wso2is/access-control@3.3.7
  - @wso2is/forms@2.3.7
  - @wso2is/i18n@2.14.3
  - @wso2is/react-components@2.8.13

## 2.13.43

### Patch Changes

- Updated dependencies [[`f0da57190bcbe263e54df65ca04087fb832b70d6`](https://github.com/wso2/identity-apps/commit/f0da57190bcbe263e54df65ca04087fb832b70d6), [`f0da57190bcbe263e54df65ca04087fb832b70d6`](https://github.com/wso2/identity-apps/commit/f0da57190bcbe263e54df65ca04087fb832b70d6)]:
  - @wso2is/i18n@2.14.2
  - @wso2is/theme@2.4.6
  - @wso2is/admin.organizations.v1@2.26.64
  - @wso2is/common.branding.v1@2.25.37
  - @wso2is/react-components@2.8.12

## 2.13.42

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.63
  - @wso2is/common.branding.v1@2.25.36

## 2.13.41

### Patch Changes

- Updated dependencies [[`8110b4503bc622997af4942727afa5ef65245689`](https://github.com/wso2/identity-apps/commit/8110b4503bc622997af4942727afa5ef65245689), [`0057877859bdf3d91475cf3d1865382a88a1e9e7`](https://github.com/wso2/identity-apps/commit/0057877859bdf3d91475cf3d1865382a88a1e9e7)]:
  - @wso2is/i18n@2.14.1
  - @wso2is/core@2.5.2
  - @wso2is/admin.organizations.v1@2.26.62
  - @wso2is/common.branding.v1@2.25.35
  - @wso2is/access-control@3.3.6
  - @wso2is/forms@2.3.6
  - @wso2is/react-components@2.8.11

## 2.13.40

### Patch Changes

- Updated dependencies [[`2840ab6f606b818ad0a1b0427dd88bfce4be986f`](https://github.com/wso2/identity-apps/commit/2840ab6f606b818ad0a1b0427dd88bfce4be986f)]:
  - @wso2is/i18n@2.14.0
  - @wso2is/admin.organizations.v1@2.26.61
  - @wso2is/common.branding.v1@2.25.34

## 2.13.39

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.60
  - @wso2is/common.branding.v1@2.25.33

## 2.13.38

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.59
  - @wso2is/common.branding.v1@2.25.32

## 2.13.37

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.58
  - @wso2is/common.branding.v1@2.25.31

## 2.13.36

### Patch Changes

- Updated dependencies [[`48167e5ce0601e49097deea7c4d7808cf7bbd064`](https://github.com/wso2/identity-apps/commit/48167e5ce0601e49097deea7c4d7808cf7bbd064)]:
  - @wso2is/admin.organizations.v1@2.26.57
  - @wso2is/common.branding.v1@2.25.30

## 2.13.35

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.56
  - @wso2is/common.branding.v1@2.25.29

## 2.13.34

### Patch Changes

- Updated dependencies [[`1d03b454bd2dcd03ea3c9af5fb78a7320e7b47aa`](https://github.com/wso2/identity-apps/commit/1d03b454bd2dcd03ea3c9af5fb78a7320e7b47aa)]:
  - @wso2is/forms@2.3.5
  - @wso2is/core@2.5.1
  - @wso2is/i18n@2.13.4
  - @wso2is/admin.organizations.v1@2.26.55
  - @wso2is/common.branding.v1@2.25.28
  - @wso2is/access-control@3.3.5
  - @wso2is/react-components@2.8.10

## 2.13.33

### Patch Changes

- Updated dependencies [[`e698589ee572899b0fa7c4c70407b740d7dbec2d`](https://github.com/wso2/identity-apps/commit/e698589ee572899b0fa7c4c70407b740d7dbec2d)]:
  - @wso2is/theme@2.4.5
  - @wso2is/admin.organizations.v1@2.26.54
  - @wso2is/react-components@2.8.9
  - @wso2is/common.branding.v1@2.25.27

## 2.13.32

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.53
  - @wso2is/common.branding.v1@2.25.26

## 2.13.31

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.52
  - @wso2is/common.branding.v1@2.25.25

## 2.13.30

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.51
  - @wso2is/common.branding.v1@2.25.24

## 2.13.29

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.50
  - @wso2is/common.branding.v1@2.25.23

## 2.13.28

### Patch Changes

- Updated dependencies [[`ffd11318ba4fa76ecb54bd0228466c2f0ad3cd7c`](https://github.com/wso2/identity-apps/commit/ffd11318ba4fa76ecb54bd0228466c2f0ad3cd7c)]:
  - @wso2is/i18n@2.13.3
  - @wso2is/admin.organizations.v1@2.26.49
  - @wso2is/common.branding.v1@2.25.22

## 2.13.27

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.48
  - @wso2is/common.branding.v1@2.25.21

## 2.13.26

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.47
  - @wso2is/common.branding.v1@2.25.20

## 2.13.25

### Patch Changes

- Updated dependencies [[`615188993e920b2df3321bad91e7659f9db5b79f`](https://github.com/wso2/identity-apps/commit/615188993e920b2df3321bad91e7659f9db5b79f)]:
  - @wso2is/i18n@2.13.2
  - @wso2is/admin.organizations.v1@2.26.46
  - @wso2is/common.branding.v1@2.25.19

## 2.13.24

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.45
  - @wso2is/common.branding.v1@2.25.18

## 2.13.23

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.44
  - @wso2is/common.branding.v1@2.25.17

## 2.13.22

### Patch Changes

- Updated dependencies [[`eb2b27a9d56bec6e126f908339f151cab80e0ad5`](https://github.com/wso2/identity-apps/commit/eb2b27a9d56bec6e126f908339f151cab80e0ad5)]:
  - @wso2is/i18n@2.13.1
  - @wso2is/admin.organizations.v1@2.26.43
  - @wso2is/common.branding.v1@2.25.16

## 2.13.21

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.42
  - @wso2is/common.branding.v1@2.25.15

## 2.13.20

### Patch Changes

- Updated dependencies [[`9bc415558bc0d26e345b2167799852bccddfb897`](https://github.com/wso2/identity-apps/commit/9bc415558bc0d26e345b2167799852bccddfb897), [`9bc415558bc0d26e345b2167799852bccddfb897`](https://github.com/wso2/identity-apps/commit/9bc415558bc0d26e345b2167799852bccddfb897)]:
  - @wso2is/core@2.5.0
  - @wso2is/theme@2.4.4
  - @wso2is/i18n@2.13.0
  - @wso2is/admin.organizations.v1@2.26.41
  - @wso2is/common.branding.v1@2.25.14
  - @wso2is/access-control@3.3.4
  - @wso2is/forms@2.3.4
  - @wso2is/react-components@2.8.8

## 2.13.19

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.40
  - @wso2is/common.branding.v1@2.25.13

## 2.13.18

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.39
  - @wso2is/common.branding.v1@2.25.12

## 2.13.17

### Patch Changes

- Updated dependencies [[`21a3569af8546401645c85f8f07f06a59ceac8a5`](https://github.com/wso2/identity-apps/commit/21a3569af8546401645c85f8f07f06a59ceac8a5), [`996eb0f85c0b24e6193e18a316f607a8c82f8406`](https://github.com/wso2/identity-apps/commit/996eb0f85c0b24e6193e18a316f607a8c82f8406)]:
  - @wso2is/i18n@2.12.4
  - @wso2is/admin.organizations.v1@2.26.38
  - @wso2is/common.branding.v1@2.25.11

## 2.13.16

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.37
  - @wso2is/common.branding.v1@2.25.10

## 2.13.15

### Patch Changes

- [#7150](https://github.com/wso2/identity-apps/pull/7150) [`b049fa7a9c9dbecb70a3390ebc5cd02f0dfa5234`](https://github.com/wso2/identity-apps/commit/b049fa7a9c9dbecb70a3390ebc5cd02f0dfa5234) Thanks [@PasinduYeshan](https://github.com/PasinduYeshan)! - Improve attribut mappings logic to remove deleted user store mappings

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.36
  - @wso2is/common.branding.v1@2.25.9

## 2.13.14

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.35
  - @wso2is/common.branding.v1@2.25.8

## 2.13.13

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.34
  - @wso2is/common.branding.v1@2.25.7

## 2.13.12

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.33
  - @wso2is/common.branding.v1@2.25.6

## 2.13.11

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.32
  - @wso2is/common.branding.v1@2.25.5

## 2.13.10

### Patch Changes

- Updated dependencies [[`ce35db51c7bbf9fc894b71ecffd52d20413a4dd9`](https://github.com/wso2/identity-apps/commit/ce35db51c7bbf9fc894b71ecffd52d20413a4dd9)]:
  - @wso2is/i18n@2.12.3
  - @wso2is/core@2.4.3
  - @wso2is/admin.organizations.v1@2.26.31
  - @wso2is/common.branding.v1@2.25.4
  - @wso2is/access-control@3.3.3
  - @wso2is/forms@2.3.3
  - @wso2is/react-components@2.8.7

## 2.13.9

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.30
  - @wso2is/common.branding.v1@2.25.3

## 2.13.8

### Patch Changes

- Updated dependencies [[`10f5bf644f973552f3c3d155fda410b6e071f147`](https://github.com/wso2/identity-apps/commit/10f5bf644f973552f3c3d155fda410b6e071f147)]:
  - @wso2is/core@2.4.2
  - @wso2is/admin.organizations.v1@2.26.29
  - @wso2is/common.branding.v1@2.25.2
  - @wso2is/access-control@3.3.2
  - @wso2is/forms@2.3.2
  - @wso2is/i18n@2.12.2
  - @wso2is/react-components@2.8.6

## 2.13.7

### Patch Changes

- Updated dependencies [[`8773370130811defa922868d08c4f1ac1e006eda`](https://github.com/wso2/identity-apps/commit/8773370130811defa922868d08c4f1ac1e006eda)]:
  - @wso2is/i18n@2.12.1
  - @wso2is/admin.organizations.v1@2.26.28
  - @wso2is/common.branding.v1@2.25.1

## 2.13.6

### Patch Changes

- Updated dependencies [[`825c12b034fa8db01857a10b3fb9ff36314bce1a`](https://github.com/wso2/identity-apps/commit/825c12b034fa8db01857a10b3fb9ff36314bce1a)]:
  - @wso2is/common.branding.v1@2.25.0
  - @wso2is/i18n@2.12.0
  - @wso2is/admin.organizations.v1@2.26.27

## 2.13.5

### Patch Changes

- Updated dependencies [[`cdd3bfb5452ec094b8ab5f2bffc70015ed9d4453`](https://github.com/wso2/identity-apps/commit/cdd3bfb5452ec094b8ab5f2bffc70015ed9d4453), [`7e2588d91b8c20927219c6e6fa36daf87a18a0f6`](https://github.com/wso2/identity-apps/commit/7e2588d91b8c20927219c6e6fa36daf87a18a0f6)]:
  - @wso2is/theme@2.4.3
  - @wso2is/admin.organizations.v1@2.26.26
  - @wso2is/i18n@2.11.0
  - @wso2is/react-components@2.8.5
  - @wso2is/common.branding.v1@2.24.26

## 2.13.4

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.25
  - @wso2is/common.branding.v1@2.24.25

## 2.13.3

### Patch Changes

- Updated dependencies [[`7ae5f3a133de1f6f82a50a8e93f5bd9ec3079e70`](https://github.com/wso2/identity-apps/commit/7ae5f3a133de1f6f82a50a8e93f5bd9ec3079e70)]:
  - @wso2is/theme@2.4.2
  - @wso2is/admin.organizations.v1@2.26.24
  - @wso2is/react-components@2.8.4
  - @wso2is/common.branding.v1@2.24.24

## 2.13.2

### Patch Changes

- Updated dependencies [[`33dbbd9f8461a6a2001aa8a8189a48d24991e87b`](https://github.com/wso2/identity-apps/commit/33dbbd9f8461a6a2001aa8a8189a48d24991e87b)]:
  - @wso2is/i18n@2.10.6
  - @wso2is/theme@2.4.1
  - @wso2is/admin.organizations.v1@2.26.23
  - @wso2is/react-components@2.8.3
  - @wso2is/common.branding.v1@2.24.23

## 2.13.1

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.22
  - @wso2is/common.branding.v1@2.24.22

## 2.13.0

### Minor Changes

- [#6563](https://github.com/wso2/identity-apps/pull/6563) [`4b477833d0178b12ceba5c8623505c33c288b3c6`](https://github.com/wso2/identity-apps/commit/4b477833d0178b12ceba5c8623505c33c288b3c6) Thanks [@PasinduYeshan](https://github.com/PasinduYeshan)! - Add multi-valued email, mobile support to my account

### Patch Changes

- Updated dependencies [[`4b477833d0178b12ceba5c8623505c33c288b3c6`](https://github.com/wso2/identity-apps/commit/4b477833d0178b12ceba5c8623505c33c288b3c6)]:
  - @wso2is/core@2.4.1
  - @wso2is/i18n@2.10.5
  - @wso2is/admin.organizations.v1@2.26.21
  - @wso2is/common.branding.v1@2.24.21
  - @wso2is/access-control@3.3.1
  - @wso2is/forms@2.3.1
  - @wso2is/react-components@2.8.2

## 2.12.20

### Patch Changes

- Updated dependencies [[`526596d57622f00f332376ee9a1414c166a7bfd2`](https://github.com/wso2/identity-apps/commit/526596d57622f00f332376ee9a1414c166a7bfd2)]:
  - @wso2is/i18n@2.10.4
  - @wso2is/admin.organizations.v1@2.26.20
  - @wso2is/common.branding.v1@2.24.20

## 2.12.19

### Patch Changes

- [#7091](https://github.com/wso2/identity-apps/pull/7091) [`050facbeac627265737d11bcd18b5ac2f0c32d72`](https://github.com/wso2/identity-apps/commit/050facbeac627265737d11bcd18b5ac2f0c32d72) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Bump `@oxygen-ui/react` and `@oxygen-ui/react-icons` to v2.0.0

- Updated dependencies [[`050facbeac627265737d11bcd18b5ac2f0c32d72`](https://github.com/wso2/identity-apps/commit/050facbeac627265737d11bcd18b5ac2f0c32d72)]:
  - @wso2is/admin.organizations.v1@2.26.19
  - @wso2is/common.branding.v1@2.24.19
  - @wso2is/react-components@2.8.1

## 2.12.18

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.18
  - @wso2is/common.branding.v1@2.24.18

## 2.12.17

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.17
  - @wso2is/common.branding.v1@2.24.17

## 2.12.16

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.16
  - @wso2is/common.branding.v1@2.24.16

## 2.12.15

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.15
  - @wso2is/common.branding.v1@2.24.15

## 2.12.14

### Patch Changes

- Updated dependencies [[`062fb7ee176b7a96a580fbd7171bf94db99c4d2e`](https://github.com/wso2/identity-apps/commit/062fb7ee176b7a96a580fbd7171bf94db99c4d2e)]:
  - @wso2is/i18n@2.10.3
  - @wso2is/admin.organizations.v1@2.26.14
  - @wso2is/common.branding.v1@2.24.14

## 2.12.13

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.13
  - @wso2is/common.branding.v1@2.24.13

## 2.12.12

### Patch Changes

- [#7072](https://github.com/wso2/identity-apps/pull/7072) [`d8035caa997da32b879ef7bbb75544e9fe5f59b7`](https://github.com/wso2/identity-apps/commit/d8035caa997da32b879ef7bbb75544e9fe5f59b7) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Add locale dropdown to local attribute in my account

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.12
  - @wso2is/common.branding.v1@2.24.12

## 2.12.11

### Patch Changes

- Updated dependencies [[`07379763c3fb80e7c2264b6ebd61b341cf104ff8`](https://github.com/wso2/identity-apps/commit/07379763c3fb80e7c2264b6ebd61b341cf104ff8)]:
  - @wso2is/i18n@2.10.2
  - @wso2is/admin.organizations.v1@2.26.11
  - @wso2is/common.branding.v1@2.24.11

## 2.12.10

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.10
  - @wso2is/common.branding.v1@2.24.10

## 2.12.9

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.9
  - @wso2is/common.branding.v1@2.24.9

## 2.12.8

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.8
  - @wso2is/common.branding.v1@2.24.8

## 2.12.7

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.7
  - @wso2is/common.branding.v1@2.24.7

## 2.12.6

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.6
  - @wso2is/common.branding.v1@2.24.6

## 2.12.5

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.5
  - @wso2is/common.branding.v1@2.24.5

## 2.12.4

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.4
  - @wso2is/common.branding.v1@2.24.4

## 2.12.3

### Patch Changes

- Updated dependencies [[`890bc99c059bb05a70ab1fc27b069fea56600a62`](https://github.com/wso2/identity-apps/commit/890bc99c059bb05a70ab1fc27b069fea56600a62)]:
  - @wso2is/i18n@2.10.1
  - @wso2is/admin.organizations.v1@2.26.3
  - @wso2is/common.branding.v1@2.24.3

## 2.12.2

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.2
  - @wso2is/common.branding.v1@2.24.2

## 2.12.1

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.26.1
  - @wso2is/common.branding.v1@2.24.1

## 2.12.0

### Minor Changes

- [#7022](https://github.com/wso2/identity-apps/pull/7022) [`8ee127818ea4c8aac46296a1c93b45806ee887c2`](https://github.com/wso2/identity-apps/commit/8ee127818ea4c8aac46296a1c93b45806ee887c2) Thanks [@brionmario](https://github.com/brionmario)! - - Update `@oxygen-ui` version to `v1.15.2`.
  - Remove unwanted padding in the Oxygen UI text field in the theme config.
  - Fix typo in tenants feature.

### Patch Changes

- Updated dependencies [[`8ee127818ea4c8aac46296a1c93b45806ee887c2`](https://github.com/wso2/identity-apps/commit/8ee127818ea4c8aac46296a1c93b45806ee887c2)]:
  - @wso2is/admin.organizations.v1@2.26.0
  - @wso2is/common.branding.v1@2.24.0
  - @wso2is/react-components@2.8.0
  - @wso2is/access-control@3.3.0
  - @wso2is/validation@2.4.0
  - @wso2is/forms@2.3.0
  - @wso2is/theme@2.4.0
  - @wso2is/core@2.4.0
  - @wso2is/i18n@2.10.0

## 2.11.2

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.25.2
  - @wso2is/common.branding.v1@2.23.2

## 2.11.1

### Patch Changes

- Updated dependencies [[`35dce8701aa17f55ee3c4fd242da972d1a25f9ab`](https://github.com/wso2/identity-apps/commit/35dce8701aa17f55ee3c4fd242da972d1a25f9ab)]:
  - @wso2is/i18n@2.9.1
  - @wso2is/admin.organizations.v1@2.25.1
  - @wso2is/common.branding.v1@2.23.1

## 2.11.0

### Minor Changes

- [#6962](https://github.com/wso2/identity-apps/pull/6962) [`d54b53ec37367ea29b822c29985c95fb75418f52`](https://github.com/wso2/identity-apps/commit/d54b53ec37367ea29b822c29985c95fb75418f52) Thanks [@brionmario](https://github.com/brionmario)! - Introduce Multi-Tenancy feature

### Patch Changes

- Updated dependencies [[`d54b53ec37367ea29b822c29985c95fb75418f52`](https://github.com/wso2/identity-apps/commit/d54b53ec37367ea29b822c29985c95fb75418f52)]:
  - @wso2is/admin.organizations.v1@2.25.0
  - @wso2is/common.branding.v1@2.23.0
  - @wso2is/react-components@2.7.0
  - @wso2is/access-control@3.2.0
  - @wso2is/validation@2.3.0
  - @wso2is/forms@2.2.0
  - @wso2is/theme@2.3.0
  - @wso2is/core@2.3.0
  - @wso2is/i18n@2.9.0

## 2.10.2

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.24.2
  - @wso2is/common.branding.v1@2.22.2

## 2.10.1

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.24.1
  - @wso2is/common.branding.v1@2.22.1

## 2.10.0

### Minor Changes

- [#7012](https://github.com/wso2/identity-apps/pull/7012) [`2bae555318c94d93b0e38304c2781e0b5cd8b5b1`](https://github.com/wso2/identity-apps/commit/2bae555318c94d93b0e38304c2781e0b5cd8b5b1) Thanks [@brionmario](https://github.com/brionmario)! - Bump `@oxygen-ui` to `v1.15.1`

### Patch Changes

- Updated dependencies [[`2bae555318c94d93b0e38304c2781e0b5cd8b5b1`](https://github.com/wso2/identity-apps/commit/2bae555318c94d93b0e38304c2781e0b5cd8b5b1)]:
  - @wso2is/admin.organizations.v1@2.24.0
  - @wso2is/common.branding.v1@2.22.0
  - @wso2is/access-control@3.1.0
  - @wso2is/core@2.2.0
  - @wso2is/forms@2.1.0
  - @wso2is/i18n@2.8.0
  - @wso2is/react-components@2.6.0
  - @wso2is/theme@2.2.0
  - @wso2is/validation@2.2.0

## 2.9.0

### Minor Changes

- [#6985](https://github.com/wso2/identity-apps/pull/6985) [`4fd710e435d292d59de289f4c71293a330a85267`](https://github.com/wso2/identity-apps/commit/4fd710e435d292d59de289f4c71293a330a85267) Thanks [@brionmario](https://github.com/brionmario)! - Bump `@oxygen-ui` version to `v15.x`

### Patch Changes

- [#7009](https://github.com/wso2/identity-apps/pull/7009) [`86e236e6bb3fb65bbc186b24d39a8bfead33f30a`](https://github.com/wso2/identity-apps/commit/86e236e6bb3fb65bbc186b24d39a8bfead33f30a) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Fix subheader in danger zone in myaccount inheriting header color

- Updated dependencies [[`4fd710e435d292d59de289f4c71293a330a85267`](https://github.com/wso2/identity-apps/commit/4fd710e435d292d59de289f4c71293a330a85267), [`86e236e6bb3fb65bbc186b24d39a8bfead33f30a`](https://github.com/wso2/identity-apps/commit/86e236e6bb3fb65bbc186b24d39a8bfead33f30a)]:
  - @wso2is/admin.organizations.v1@2.23.0
  - @wso2is/common.branding.v1@2.21.0
  - @wso2is/react-components@2.5.0
  - @wso2is/validation@2.1.0
  - @wso2is/i18n@2.7.0
  - @wso2is/theme@2.1.6

## 2.8.33

### Patch Changes

- Updated dependencies [[`f8efa54ea029a676aa6908369e6736a84ae97d5c`](https://github.com/wso2/identity-apps/commit/f8efa54ea029a676aa6908369e6736a84ae97d5c)]:
  - @wso2is/i18n@2.6.2
  - @wso2is/admin.organizations.v1@2.22.32
  - @wso2is/common.branding.v1@2.20.196

## 2.8.32

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.22.31
  - @wso2is/common.branding.v1@2.20.195

## 2.8.31

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.22.30
  - @wso2is/common.branding.v1@2.20.194

## 2.8.30

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.22.29
  - @wso2is/common.branding.v1@2.20.193

## 2.8.29

### Patch Changes

- Updated dependencies [[`f1e54d9187ebecf488222f32aabc60c1c067ad52`](https://github.com/wso2/identity-apps/commit/f1e54d9187ebecf488222f32aabc60c1c067ad52)]:
  - @wso2is/validation@2.0.10
  - @wso2is/admin.organizations.v1@2.22.28
  - @wso2is/common.branding.v1@2.20.192

## 2.8.28

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.22.27
  - @wso2is/common.branding.v1@2.20.191

## 2.8.27

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.22.26
  - @wso2is/common.branding.v1@2.20.190

## 2.8.26

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.22.25
  - @wso2is/common.branding.v1@2.20.189

## 2.8.25

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.22.24
  - @wso2is/common.branding.v1@2.20.188

## 2.8.24

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.22.23
  - @wso2is/common.branding.v1@2.20.187

## 2.8.23

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.22.22
  - @wso2is/common.branding.v1@2.20.186

## 2.8.22

### Patch Changes

- Updated dependencies [[`8cca5da311d6bd96d3492b21156b925f4580bc77`](https://github.com/wso2/identity-apps/commit/8cca5da311d6bd96d3492b21156b925f4580bc77)]:
  - @wso2is/react-components@2.4.17
  - @wso2is/theme@2.1.5
  - @wso2is/i18n@2.6.1
  - @wso2is/admin.organizations.v1@2.22.21
  - @wso2is/common.branding.v1@2.20.185

## 2.8.21

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.22.20
  - @wso2is/common.branding.v1@2.20.184

## 2.8.20

### Patch Changes

- Updated dependencies [[`ffab5ff5c160aa6d462919d22d24e169d3a146f9`](https://github.com/wso2/identity-apps/commit/ffab5ff5c160aa6d462919d22d24e169d3a146f9)]:
  - @wso2is/i18n@2.6.0
  - @wso2is/admin.organizations.v1@2.22.19
  - @wso2is/common.branding.v1@2.20.183

## 2.8.19

### Patch Changes

- Updated dependencies [[`059caf916a569d07cbacbd94b38a6ad696932b73`](https://github.com/wso2/identity-apps/commit/059caf916a569d07cbacbd94b38a6ad696932b73)]:
  - @wso2is/i18n@2.5.36
  - @wso2is/admin.organizations.v1@2.22.18
  - @wso2is/common.branding.v1@2.20.182

## 2.8.18

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.22.17
  - @wso2is/common.branding.v1@2.20.181

## 2.8.17

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.22.16
  - @wso2is/common.branding.v1@2.20.180

## 2.8.16

### Patch Changes

- [#6952](https://github.com/wso2/identity-apps/pull/6952) [`15b6ce4fde341d376d15bdfc03a436419d92ee6d`](https://github.com/wso2/identity-apps/commit/15b6ce4fde341d376d15bdfc03a436419d92ee6d) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Update oxygen ui version

- Updated dependencies [[`15b6ce4fde341d376d15bdfc03a436419d92ee6d`](https://github.com/wso2/identity-apps/commit/15b6ce4fde341d376d15bdfc03a436419d92ee6d)]:
  - @wso2is/admin.organizations.v1@2.22.15
  - @wso2is/common.branding.v1@2.20.179
  - @wso2is/react-components@2.4.16

## 2.8.15

### Patch Changes

- Updated dependencies [[`0b0d605e26e4f897713db9c49d880920912fe663`](https://github.com/wso2/identity-apps/commit/0b0d605e26e4f897713db9c49d880920912fe663)]:
  - @wso2is/react-components@2.4.15
  - @wso2is/admin.organizations.v1@2.22.14
  - @wso2is/common.branding.v1@2.20.178

## 2.8.14

### Patch Changes

- Updated dependencies [[`5c51848d9d9861e755224cd412982ff412ae30be`](https://github.com/wso2/identity-apps/commit/5c51848d9d9861e755224cd412982ff412ae30be)]:
  - @wso2is/i18n@2.5.35
  - @wso2is/admin.organizations.v1@2.22.13
  - @wso2is/common.branding.v1@2.20.177

## 2.8.13

### Patch Changes

- [#6931](https://github.com/wso2/identity-apps/pull/6931) [`53359b5a983183f2fba4fced08febe7ad8ff0d1e`](https://github.com/wso2/identity-apps/commit/53359b5a983183f2fba4fced08febe7ad8ff0d1e) Thanks [@PasinduYeshan](https://github.com/PasinduYeshan)! - Hide multi email and mobile specifc attributes.

- Updated dependencies [[`711a03040914f2a76d81cb11a06c6c99d50d2cf7`](https://github.com/wso2/identity-apps/commit/711a03040914f2a76d81cb11a06c6c99d50d2cf7)]:
  - @wso2is/admin.organizations.v1@2.22.12
  - @wso2is/common.branding.v1@2.20.176

## 2.8.12

### Patch Changes

- Updated dependencies [[`a4d2b3686c77e679bcd42432ecb92b4e1995f9df`](https://github.com/wso2/identity-apps/commit/a4d2b3686c77e679bcd42432ecb92b4e1995f9df)]:
  - @wso2is/i18n@2.5.34
  - @wso2is/admin.organizations.v1@2.22.11
  - @wso2is/common.branding.v1@2.20.175

## 2.8.11

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.22.10
  - @wso2is/common.branding.v1@2.20.174

## 2.8.10

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.22.9
  - @wso2is/common.branding.v1@2.20.173

## 2.8.9

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.22.8
  - @wso2is/common.branding.v1@2.20.172

## 2.8.8

### Patch Changes

- Updated dependencies [[`11e1c9a35285f492abd2aa5990efefd45a1c0f6e`](https://github.com/wso2/identity-apps/commit/11e1c9a35285f492abd2aa5990efefd45a1c0f6e)]:
  - @wso2is/i18n@2.5.33
  - @wso2is/admin.organizations.v1@2.22.7
  - @wso2is/common.branding.v1@2.20.171

## 2.8.7

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.22.6
  - @wso2is/common.branding.v1@2.20.170

## 2.8.6

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.22.5
  - @wso2is/common.branding.v1@2.20.169

## 2.8.5

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.22.4
  - @wso2is/common.branding.v1@2.20.168

## 2.8.4

### Patch Changes

- Updated dependencies [[`2310dde3b346c505cacf0189865c1c0959b65b7a`](https://github.com/wso2/identity-apps/commit/2310dde3b346c505cacf0189865c1c0959b65b7a)]:
  - @wso2is/i18n@2.5.32
  - @wso2is/admin.organizations.v1@2.22.3
  - @wso2is/common.branding.v1@2.20.167

## 2.8.3

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.22.2
  - @wso2is/common.branding.v1@2.20.166

## 2.8.2

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.22.1
  - @wso2is/common.branding.v1@2.20.165

## 2.8.1

### Patch Changes

- [#6896](https://github.com/wso2/identity-apps/pull/6896) [`825f099f7e77277fb60ad730bd084acb50bc6a30`](https://github.com/wso2/identity-apps/commit/825f099f7e77277fb60ad730bd084acb50bc6a30) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Add updated auth-spa min.js file to my account

## 2.8.0

### Minor Changes

- [#6894](https://github.com/wso2/identity-apps/pull/6894) [`e7bf2ba65101f54e8b32cf75588ce1bf79bb0b07`](https://github.com/wso2/identity-apps/commit/e7bf2ba65101f54e8b32cf75588ce1bf79bb0b07) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Bump auth-react and auth-spa to latest versions

### Patch Changes

- Updated dependencies [[`e7bf2ba65101f54e8b32cf75588ce1bf79bb0b07`](https://github.com/wso2/identity-apps/commit/e7bf2ba65101f54e8b32cf75588ce1bf79bb0b07)]:
  - @wso2is/admin.organizations.v1@2.22.0
  - @wso2is/core@2.1.0
  - @wso2is/common.branding.v1@2.20.164
  - @wso2is/access-control@3.0.24
  - @wso2is/forms@2.0.54
  - @wso2is/i18n@2.5.31
  - @wso2is/react-components@2.4.14

## 2.7.165

### Patch Changes

- [#6887](https://github.com/wso2/identity-apps/pull/6887) [`cf93bd5d1017bea864075ff2cd80247be3fb27ed`](https://github.com/wso2/identity-apps/commit/cf93bd5d1017bea864075ff2cd80247be3fb27ed) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Downgrade SDK to 5.1.0

- Updated dependencies [[`cf93bd5d1017bea864075ff2cd80247be3fb27ed`](https://github.com/wso2/identity-apps/commit/cf93bd5d1017bea864075ff2cd80247be3fb27ed)]:
  - @wso2is/admin.organizations.v1@2.21.56
  - @wso2is/core@2.0.63
  - @wso2is/common.branding.v1@2.20.163
  - @wso2is/access-control@3.0.23
  - @wso2is/forms@2.0.53
  - @wso2is/i18n@2.5.30
  - @wso2is/react-components@2.4.13

## 2.7.164

### Patch Changes

- [#6881](https://github.com/wso2/identity-apps/pull/6881) [`92abc34d6d2586d12b9daa1da208d48451c3c269`](https://github.com/wso2/identity-apps/commit/92abc34d6d2586d12b9daa1da208d48451c3c269) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Bump auth-react and auth-spa to latest version

- Updated dependencies [[`92abc34d6d2586d12b9daa1da208d48451c3c269`](https://github.com/wso2/identity-apps/commit/92abc34d6d2586d12b9daa1da208d48451c3c269)]:
  - @wso2is/admin.organizations.v1@2.21.55
  - @wso2is/core@2.0.62
  - @wso2is/common.branding.v1@2.20.162
  - @wso2is/access-control@3.0.22
  - @wso2is/forms@2.0.52
  - @wso2is/i18n@2.5.29
  - @wso2is/react-components@2.4.12

## 2.7.163

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.21.54
  - @wso2is/common.branding.v1@2.20.161

## 2.7.162

### Patch Changes

- [#6875](https://github.com/wso2/identity-apps/pull/6875) [`a6b8c8c1dd5496ab6aadb7374d412b74cd70dffd`](https://github.com/wso2/identity-apps/commit/a6b8c8c1dd5496ab6aadb7374d412b74cd70dffd) Thanks [@Achintha444](https://github.com/Achintha444)! - bump oxygen-ui to 1.13.10

- Updated dependencies [[`a6b8c8c1dd5496ab6aadb7374d412b74cd70dffd`](https://github.com/wso2/identity-apps/commit/a6b8c8c1dd5496ab6aadb7374d412b74cd70dffd)]:
  - @wso2is/admin.organizations.v1@2.21.53
  - @wso2is/common.branding.v1@2.20.160
  - @wso2is/react-components@2.4.11

## 2.7.161

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.21.52
  - @wso2is/common.branding.v1@2.20.159

## 2.7.160

### Patch Changes

- Updated dependencies [[`70ab2d6c424442532ce4286efc293651da772657`](https://github.com/wso2/identity-apps/commit/70ab2d6c424442532ce4286efc293651da772657)]:
  - @wso2is/admin.organizations.v1@2.21.51
  - @wso2is/common.branding.v1@2.20.158

## 2.7.159

### Patch Changes

- Updated dependencies [[`fae3342cc1e1e54c44d51ac6deb9e01d2d060720`](https://github.com/wso2/identity-apps/commit/fae3342cc1e1e54c44d51ac6deb9e01d2d060720)]:
  - @wso2is/i18n@2.5.28
  - @wso2is/admin.organizations.v1@2.21.50
  - @wso2is/common.branding.v1@2.20.157

## 2.7.158

### Patch Changes

- Updated dependencies [[`2f1063e00b42e7f5a3886c16812c2240d51f7594`](https://github.com/wso2/identity-apps/commit/2f1063e00b42e7f5a3886c16812c2240d51f7594)]:
  - @wso2is/react-components@2.4.10
  - @wso2is/admin.organizations.v1@2.21.49
  - @wso2is/common.branding.v1@2.20.156

## 2.7.157

### Patch Changes

- Updated dependencies [[`26785522cc1c6e675cb91e8976d77b75e9dc3ecf`](https://github.com/wso2/identity-apps/commit/26785522cc1c6e675cb91e8976d77b75e9dc3ecf)]:
  - @wso2is/theme@2.1.4
  - @wso2is/admin.organizations.v1@2.21.48
  - @wso2is/react-components@2.4.9
  - @wso2is/common.branding.v1@2.20.155

## 2.7.156

### Patch Changes

- Updated dependencies [[`60c435a2288880cab85bcec41f84ab4f707fa101`](https://github.com/wso2/identity-apps/commit/60c435a2288880cab85bcec41f84ab4f707fa101)]:
  - @wso2is/i18n@2.5.27
  - @wso2is/admin.organizations.v1@2.21.47
  - @wso2is/common.branding.v1@2.20.154

## 2.7.155

### Patch Changes

- Updated dependencies [[`22dcbbe1383cfdb1b388f3f02e51ccc0dab653dd`](https://github.com/wso2/identity-apps/commit/22dcbbe1383cfdb1b388f3f02e51ccc0dab653dd), [`1cb81cec3954eb14d1e294bed089782c0b8fe3b7`](https://github.com/wso2/identity-apps/commit/1cb81cec3954eb14d1e294bed089782c0b8fe3b7)]:
  - @wso2is/theme@2.1.3
  - @wso2is/react-components@2.4.8
  - @wso2is/admin.organizations.v1@2.21.46
  - @wso2is/common.branding.v1@2.20.153

## 2.7.154

### Patch Changes

- [#6856](https://github.com/wso2/identity-apps/pull/6856) [`e8b882b2c9837535e53ac032a77bbc4e6a776e13`](https://github.com/wso2/identity-apps/commit/e8b882b2c9837535e53ac032a77bbc4e6a776e13) Thanks [@Achintha444](https://github.com/Achintha444)! - Change filter icon to `HorizontalBarsFilterIcon` and change the search icon to `MagnifyingGlassIcon` in the advanced search

- Updated dependencies [[`e8b882b2c9837535e53ac032a77bbc4e6a776e13`](https://github.com/wso2/identity-apps/commit/e8b882b2c9837535e53ac032a77bbc4e6a776e13)]:
  - @wso2is/admin.organizations.v1@2.21.45
  - @wso2is/common.branding.v1@2.20.152
  - @wso2is/react-components@2.4.7

## 2.7.153

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.21.44
  - @wso2is/common.branding.v1@2.20.151

## 2.7.152

### Patch Changes

- Updated dependencies [[`ca1acd66b5da706b2e2618a6d19a72dc8967d027`](https://github.com/wso2/identity-apps/commit/ca1acd66b5da706b2e2618a6d19a72dc8967d027)]:
  - @wso2is/i18n@2.5.26
  - @wso2is/admin.organizations.v1@2.21.43
  - @wso2is/common.branding.v1@2.20.150

## 2.7.151

### Patch Changes

- Updated dependencies [[`47824646cba3146cf7e6561377ca4e6b293dbda8`](https://github.com/wso2/identity-apps/commit/47824646cba3146cf7e6561377ca4e6b293dbda8)]:
  - @wso2is/i18n@2.5.25
  - @wso2is/admin.organizations.v1@2.21.42
  - @wso2is/common.branding.v1@2.20.149

## 2.7.150

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.21.41
  - @wso2is/common.branding.v1@2.20.148

## 2.7.149

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.21.40
  - @wso2is/common.branding.v1@2.20.147

## 2.7.148

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.21.39
  - @wso2is/common.branding.v1@2.20.146

## 2.7.147

### Patch Changes

- [#6837](https://github.com/wso2/identity-apps/pull/6837) [`a4fb4106bace0826911b8a385bd39167d84f9ac0`](https://github.com/wso2/identity-apps/commit/a4fb4106bace0826911b8a385bd39167d84f9ac0) Thanks [@NipuniBhagya](https://github.com/NipuniBhagya)! - Add Duo logo in the theme

- Updated dependencies [[`a4fb4106bace0826911b8a385bd39167d84f9ac0`](https://github.com/wso2/identity-apps/commit/a4fb4106bace0826911b8a385bd39167d84f9ac0)]:
  - @wso2is/theme@2.1.2
  - @wso2is/admin.organizations.v1@2.21.38
  - @wso2is/react-components@2.4.6
  - @wso2is/common.branding.v1@2.20.145

## 2.7.146

### Patch Changes

- [#6839](https://github.com/wso2/identity-apps/pull/6839) [`9f05ef44da90d94759201a7948a7270c89f924d0`](https://github.com/wso2/identity-apps/commit/9f05ef44da90d94759201a7948a7270c89f924d0) Thanks [@Yasasr1](https://github.com/Yasasr1)! - Handle passwords containing special characters when updating password via my account.

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.21.37
  - @wso2is/common.branding.v1@2.20.144

## 2.7.145

### Patch Changes

- [#6466](https://github.com/wso2/identity-apps/pull/6466) [`47a7d939097403b8374324515efa7a5e52977ecc`](https://github.com/wso2/identity-apps/commit/47a7d939097403b8374324515efa7a5e52977ecc) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Show suborg name in the user dropdown for suborg user's myaccount login

- Updated dependencies [[`47a7d939097403b8374324515efa7a5e52977ecc`](https://github.com/wso2/identity-apps/commit/47a7d939097403b8374324515efa7a5e52977ecc)]:
  - @wso2is/core@2.0.61
  - @wso2is/admin.organizations.v1@2.21.36
  - @wso2is/common.branding.v1@2.20.143
  - @wso2is/access-control@3.0.21
  - @wso2is/forms@2.0.51
  - @wso2is/i18n@2.5.24
  - @wso2is/react-components@2.4.5

## 2.7.144

### Patch Changes

- Updated dependencies [[`19751f62ed1923a0c75b342407c9048148489b25`](https://github.com/wso2/identity-apps/commit/19751f62ed1923a0c75b342407c9048148489b25)]:
  - @wso2is/theme@2.1.1
  - @wso2is/admin.organizations.v1@2.21.35
  - @wso2is/react-components@2.4.4
  - @wso2is/common.branding.v1@2.20.142

## 2.7.143

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.21.34
  - @wso2is/common.branding.v1@2.20.141

## 2.7.142

### Patch Changes

- [#6820](https://github.com/wso2/identity-apps/pull/6820) [`24189079ee5159ad4b312a15f0a1d4f3b99e34f8`](https://github.com/wso2/identity-apps/commit/24189079ee5159ad4b312a15f0a1d4f3b99e34f8) Thanks [@shashimalcse](https://github.com/shashimalcse)! - Bump oxygen ui version

- Updated dependencies [[`24189079ee5159ad4b312a15f0a1d4f3b99e34f8`](https://github.com/wso2/identity-apps/commit/24189079ee5159ad4b312a15f0a1d4f3b99e34f8)]:
  - @wso2is/admin.organizations.v1@2.21.33
  - @wso2is/common.branding.v1@2.20.140
  - @wso2is/react-components@2.4.3

## 2.7.141

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.21.32
  - @wso2is/common.branding.v1@2.20.139

## 2.7.140

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.21.31
  - @wso2is/common.branding.v1@2.20.138

## 2.7.139

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.21.30
  - @wso2is/common.branding.v1@2.20.137

## 2.7.138

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.21.29
  - @wso2is/common.branding.v1@2.20.136

## 2.7.137

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.21.28
  - @wso2is/common.branding.v1@2.20.135

## 2.7.136

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.21.27
  - @wso2is/common.branding.v1@2.20.134

## 2.7.135

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.21.26
  - @wso2is/common.branding.v1@2.20.133

## 2.7.134

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.21.25
  - @wso2is/common.branding.v1@2.20.132

## 2.7.133

### Patch Changes

- Updated dependencies [[`087a548e2f5c4565b6da489ff1632154c566772f`](https://github.com/wso2/identity-apps/commit/087a548e2f5c4565b6da489ff1632154c566772f)]:
  - @wso2is/i18n@2.5.23
  - @wso2is/admin.organizations.v1@2.21.24
  - @wso2is/common.branding.v1@2.20.131

## 2.7.132

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.21.23
  - @wso2is/common.branding.v1@2.20.130

## 2.7.131

### Patch Changes

- Updated dependencies [[`c35e28e3d811841b3bc4762486b80c255e82a54e`](https://github.com/wso2/identity-apps/commit/c35e28e3d811841b3bc4762486b80c255e82a54e)]:
  - @wso2is/i18n@2.5.22
  - @wso2is/admin.organizations.v1@2.21.22
  - @wso2is/common.branding.v1@2.20.129

## 2.7.130

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.21.21
  - @wso2is/common.branding.v1@2.20.128

## 2.7.129

### Patch Changes

- Updated dependencies [[`0d0fcfee8dd4a48a69ae12690c9382b49bfd0f2a`](https://github.com/wso2/identity-apps/commit/0d0fcfee8dd4a48a69ae12690c9382b49bfd0f2a)]:
  - @wso2is/theme@2.1.0
  - @wso2is/admin.organizations.v1@2.21.20
  - @wso2is/common.branding.v1@2.20.127
  - @wso2is/react-components@2.4.2

## 2.7.128

### Patch Changes

- [#6779](https://github.com/wso2/identity-apps/pull/6779) [`3a9747e52a5eee589352cccb3426911c054e05a8`](https://github.com/wso2/identity-apps/commit/3a9747e52a5eee589352cccb3426911c054e05a8) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Fix runtime error in myaccount security page due to incompatible hook usage

## 2.7.127

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.21.19
  - @wso2is/common.branding.v1@2.20.126

## 2.7.126

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.21.18
  - @wso2is/common.branding.v1@2.20.125

## 2.7.125

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.21.17
  - @wso2is/common.branding.v1@2.20.124

## 2.7.124

### Patch Changes

- Updated dependencies [[`6349ffa59c542b1be0304aabad766455fceabf25`](https://github.com/wso2/identity-apps/commit/6349ffa59c542b1be0304aabad766455fceabf25)]:
  - @wso2is/i18n@2.5.21
  - @wso2is/admin.organizations.v1@2.21.16
  - @wso2is/common.branding.v1@2.20.123

## 2.7.123

### Patch Changes

- Updated dependencies [[`ec3fae95750df6503d6d6286c4e700e3b66cd18f`](https://github.com/wso2/identity-apps/commit/ec3fae95750df6503d6d6286c4e700e3b66cd18f)]:
  - @wso2is/i18n@2.5.20
  - @wso2is/admin.organizations.v1@2.21.15
  - @wso2is/common.branding.v1@2.20.122

## 2.7.122

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.21.14
  - @wso2is/common.branding.v1@2.20.121

## 2.7.121

### Patch Changes

- Updated dependencies [[`74e82b2f465d11c02969f7fef52f83a1956214b8`](https://github.com/wso2/identity-apps/commit/74e82b2f465d11c02969f7fef52f83a1956214b8)]:
  - @wso2is/i18n@2.5.19
  - @wso2is/admin.organizations.v1@2.21.13
  - @wso2is/common.branding.v1@2.20.120

## 2.7.120

### Patch Changes

- Updated dependencies [[`dec724ba75c4937cd84ec7afcd2ec0bc00058d2e`](https://github.com/wso2/identity-apps/commit/dec724ba75c4937cd84ec7afcd2ec0bc00058d2e)]:
  - @wso2is/theme@2.0.99
  - @wso2is/admin.organizations.v1@2.21.12
  - @wso2is/react-components@2.4.1
  - @wso2is/common.branding.v1@2.20.119

## 2.7.119

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.21.11
  - @wso2is/common.branding.v1@2.20.118

## 2.7.118

### Patch Changes

- Updated dependencies [[`1669568cf17b4aa9dda387194bd38cdf32ac3212`](https://github.com/wso2/identity-apps/commit/1669568cf17b4aa9dda387194bd38cdf32ac3212)]:
  - @wso2is/admin.organizations.v1@2.21.10
  - @wso2is/common.branding.v1@2.20.117

## 2.7.117

### Patch Changes

- [#6754](https://github.com/wso2/identity-apps/pull/6754) [`2ae8cf41100063f46ee0e9b70675f760186126b7`](https://github.com/wso2/identity-apps/commit/2ae8cf41100063f46ee0e9b70675f760186126b7) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Remove unnecessary external integrations from myaccount app

## 2.7.116

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.21.9
  - @wso2is/common.branding.v1@2.20.116

## 2.7.115

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.21.8
  - @wso2is/common.branding.v1@2.20.115

## 2.7.114

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.21.7
  - @wso2is/common.branding.v1@2.20.114

## 2.7.113

### Patch Changes

- Updated dependencies [[`d646c0baa3e0cdba239cc9fd8b4acf60ca336f84`](https://github.com/wso2/identity-apps/commit/d646c0baa3e0cdba239cc9fd8b4acf60ca336f84)]:
  - @wso2is/i18n@2.5.18
  - @wso2is/admin.organizations.v1@2.21.6
  - @wso2is/common.branding.v1@2.20.113

## 2.7.112

### Patch Changes

- Updated dependencies [[`00ee3fbc87f646c936fcda1534d75f9359ad03db`](https://github.com/wso2/identity-apps/commit/00ee3fbc87f646c936fcda1534d75f9359ad03db), [`00ee3fbc87f646c936fcda1534d75f9359ad03db`](https://github.com/wso2/identity-apps/commit/00ee3fbc87f646c936fcda1534d75f9359ad03db), [`0677cb68e4985fc573836bb2050ce24b1ed4baac`](https://github.com/wso2/identity-apps/commit/0677cb68e4985fc573836bb2050ce24b1ed4baac)]:
  - @wso2is/i18n@2.5.17
  - @wso2is/react-components@2.4.0
  - @wso2is/admin.organizations.v1@2.21.5
  - @wso2is/common.branding.v1@2.20.112

## 2.7.111

### Patch Changes

- Updated dependencies [[`f708548a9cf9846788ba620264f57f5298e76c96`](https://github.com/wso2/identity-apps/commit/f708548a9cf9846788ba620264f57f5298e76c96)]:
  - @wso2is/admin.organizations.v1@2.21.4
  - @wso2is/common.branding.v1@2.20.111

## 2.7.110

### Patch Changes

- Updated dependencies [[`6da9bb307f8b0168777a7d8ea44f67619c99d493`](https://github.com/wso2/identity-apps/commit/6da9bb307f8b0168777a7d8ea44f67619c99d493)]:
  - @wso2is/react-components@2.3.1
  - @wso2is/admin.organizations.v1@2.21.3
  - @wso2is/common.branding.v1@2.20.110

## 2.7.109

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.21.2
  - @wso2is/common.branding.v1@2.20.109

## 2.7.108

### Patch Changes

- Updated dependencies [[`ee25d3569594bd821d04cf18f6fc283622913d31`](https://github.com/wso2/identity-apps/commit/ee25d3569594bd821d04cf18f6fc283622913d31)]:
  - @wso2is/admin.organizations.v1@2.21.1
  - @wso2is/common.branding.v1@2.20.108

## 2.7.107

### Patch Changes

- Updated dependencies [[`dc9ac2782b9faa497d06d376c1e1fcf63168ee85`](https://github.com/wso2/identity-apps/commit/dc9ac2782b9faa497d06d376c1e1fcf63168ee85)]:
  - @wso2is/admin.organizations.v1@2.21.0
  - @wso2is/react-components@2.3.0
  - @wso2is/i18n@2.5.16
  - @wso2is/common.branding.v1@2.20.107

## 2.7.106

### Patch Changes

- Updated dependencies [[`8d2e9fced7e60158fb1fcdc35ab09bf93271d3e6`](https://github.com/wso2/identity-apps/commit/8d2e9fced7e60158fb1fcdc35ab09bf93271d3e6)]:
  - @wso2is/react-components@2.2.32
  - @wso2is/admin.organizations.v1@2.20.106
  - @wso2is/common.branding.v1@2.20.106

## 2.7.105

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.105
  - @wso2is/common.branding.v1@2.20.105

## 2.7.104

### Patch Changes

- Updated dependencies [[`64d1d40cf664987e22e18a3cd7983a5e845829f3`](https://github.com/wso2/identity-apps/commit/64d1d40cf664987e22e18a3cd7983a5e845829f3), [`7c7606bd87ec736bf9845c1e1b44e41abb717b7c`](https://github.com/wso2/identity-apps/commit/7c7606bd87ec736bf9845c1e1b44e41abb717b7c)]:
  - @wso2is/admin.organizations.v1@2.20.104
  - @wso2is/react-components@2.2.31
  - @wso2is/common.branding.v1@2.20.104

## 2.7.103

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.103
  - @wso2is/common.branding.v1@2.20.103

## 2.7.102

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.102
  - @wso2is/common.branding.v1@2.20.102

## 2.7.101

### Patch Changes

- [#6715](https://github.com/wso2/identity-apps/pull/6715) [`afeb344ddbc6a674f342893b3f8135977e52a468`](https://github.com/wso2/identity-apps/commit/afeb344ddbc6a674f342893b3f8135977e52a468) Thanks [@ashanthamara](https://github.com/ashanthamara)! - Bump oxygen ui version

- Updated dependencies [[`afeb344ddbc6a674f342893b3f8135977e52a468`](https://github.com/wso2/identity-apps/commit/afeb344ddbc6a674f342893b3f8135977e52a468)]:
  - @wso2is/admin.organizations.v1@2.20.101
  - @wso2is/common.branding.v1@2.20.101
  - @wso2is/react-components@2.2.30

## 2.7.100

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.100
  - @wso2is/common.branding.v1@2.20.100

## 2.7.99

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.99
  - @wso2is/common.branding.v1@2.20.99

## 2.7.98

### Patch Changes

- Updated dependencies [[`198c2432e6eacdc2bcf1bb9e7432ea7d700f7534`](https://github.com/wso2/identity-apps/commit/198c2432e6eacdc2bcf1bb9e7432ea7d700f7534)]:
  - @wso2is/react-components@2.2.29
  - @wso2is/admin.organizations.v1@2.20.98
  - @wso2is/common.branding.v1@2.20.98

## 2.7.97

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.97
  - @wso2is/common.branding.v1@2.20.97

## 2.7.96

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.96
  - @wso2is/common.branding.v1@2.20.96

## 2.7.95

### Patch Changes

- [#6689](https://github.com/wso2/identity-apps/pull/6689) [`8a642b219422f09a4be1d105bcf8521cd7957128`](https://github.com/wso2/identity-apps/commit/8a642b219422f09a4be1d105bcf8521cd7957128) Thanks [@NipuniBhagya](https://github.com/NipuniBhagya)! - Bump React SDK version

- Updated dependencies [[`d9615827f6e7c2f087c1debdb377e02e66ac4e62`](https://github.com/wso2/identity-apps/commit/d9615827f6e7c2f087c1debdb377e02e66ac4e62), [`8a642b219422f09a4be1d105bcf8521cd7957128`](https://github.com/wso2/identity-apps/commit/8a642b219422f09a4be1d105bcf8521cd7957128)]:
  - @wso2is/theme@2.0.98
  - @wso2is/admin.organizations.v1@2.20.95
  - @wso2is/common.branding.v1@2.20.95
  - @wso2is/react-components@2.2.28

## 2.7.94

### Patch Changes

- Updated dependencies [[`c835a430af9d39dfca7c7b04cff9f1bc571c21c6`](https://github.com/wso2/identity-apps/commit/c835a430af9d39dfca7c7b04cff9f1bc571c21c6)]:
  - @wso2is/admin.organizations.v1@2.20.94
  - @wso2is/common.branding.v1@2.20.94

## 2.7.93

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.93
  - @wso2is/common.branding.v1@2.20.93

## 2.7.92

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.92
  - @wso2is/common.branding.v1@2.20.92

## 2.7.91

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.91
  - @wso2is/common.branding.v1@2.20.91

## 2.7.90

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.90
  - @wso2is/common.branding.v1@2.20.90

## 2.7.89

### Patch Changes

- [#6676](https://github.com/wso2/identity-apps/pull/6676) [`43c13ae8c8067f87b65c95f8ec8416cd297024da`](https://github.com/wso2/identity-apps/commit/43c13ae8c8067f87b65c95f8ec8416cd297024da) Thanks [@Achintha444](https://github.com/Achintha444)! - Update oxygen-ui to `1.13.3`

- Updated dependencies [[`43c13ae8c8067f87b65c95f8ec8416cd297024da`](https://github.com/wso2/identity-apps/commit/43c13ae8c8067f87b65c95f8ec8416cd297024da)]:
  - @wso2is/admin.organizations.v1@2.20.89
  - @wso2is/common.branding.v1@2.20.89
  - @wso2is/react-components@2.2.27
  - @wso2is/access-control@3.0.20
  - @wso2is/validation@2.0.9
  - @wso2is/forms@2.0.50
  - @wso2is/theme@2.0.97
  - @wso2is/core@2.0.60
  - @wso2is/i18n@2.5.15

## 2.7.88

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.88
  - @wso2is/common.branding.v1@2.20.88

## 2.7.87

### Patch Changes

- Updated dependencies [[`ee0dc227a7e86ad7356ec222c1284e66d634d935`](https://github.com/wso2/identity-apps/commit/ee0dc227a7e86ad7356ec222c1284e66d634d935)]:
  - @wso2is/core@2.0.59
  - @wso2is/admin.organizations.v1@2.20.87
  - @wso2is/common.branding.v1@2.20.87
  - @wso2is/access-control@3.0.19
  - @wso2is/forms@2.0.49
  - @wso2is/i18n@2.5.14
  - @wso2is/react-components@2.2.26

## 2.7.86

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.86
  - @wso2is/common.branding.v1@2.20.86

## 2.7.85

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.85
  - @wso2is/common.branding.v1@2.20.85

## 2.7.84

### Patch Changes

- [#6657](https://github.com/wso2/identity-apps/pull/6657) [`041570b16ae55ca07f9650d4fe0d2710e989abc2`](https://github.com/wso2/identity-apps/commit/041570b16ae55ca07f9650d4fe0d2710e989abc2) Thanks [@brionmario](https://github.com/brionmario)! - Fix build artifact issues after `nx` 17 upgrade

## 2.7.83

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.84
  - @wso2is/common.branding.v1@2.20.84

## 2.7.82

### Patch Changes

- [#6651](https://github.com/wso2/identity-apps/pull/6651) [`6bdf8d9c726e3ee2bf575af014098ee5768ee672`](https://github.com/wso2/identity-apps/commit/6bdf8d9c726e3ee2bf575af014098ee5768ee672) Thanks [@Achintha444](https://github.com/Achintha444)! - Update the oxygen version to 1.13.2

- Updated dependencies [[`6bdf8d9c726e3ee2bf575af014098ee5768ee672`](https://github.com/wso2/identity-apps/commit/6bdf8d9c726e3ee2bf575af014098ee5768ee672)]:
  - @wso2is/admin.organizations.v1@2.20.83
  - @wso2is/common.branding.v1@2.20.83
  - @wso2is/react-components@2.2.25
  - @wso2is/access-control@3.0.18
  - @wso2is/validation@2.0.8
  - @wso2is/forms@2.0.48
  - @wso2is/theme@2.0.96
  - @wso2is/core@2.0.58
  - @wso2is/i18n@2.5.13

## 2.7.81

### Patch Changes

- Updated dependencies [[`6eea3816bd7cabfbf2137a9a8390ef72d8fe7b9d`](https://github.com/wso2/identity-apps/commit/6eea3816bd7cabfbf2137a9a8390ef72d8fe7b9d)]:
  - @wso2is/admin.organizations.v1@2.20.82
  - @wso2is/common.branding.v1@2.20.82

## 2.7.80

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.81
  - @wso2is/common.branding.v1@2.20.81

## 2.7.79

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.80
  - @wso2is/common.branding.v1@2.20.80

## 2.7.78

### Patch Changes

- Updated dependencies [[`9f8577942314da8308aeae398f6d7d0eaf1b93ed`](https://github.com/wso2/identity-apps/commit/9f8577942314da8308aeae398f6d7d0eaf1b93ed), [`196e3426e7f99b6741e5aada839d2ee3000f005a`](https://github.com/wso2/identity-apps/commit/196e3426e7f99b6741e5aada839d2ee3000f005a)]:
  - @wso2is/i18n@2.5.12
  - @wso2is/theme@2.0.95
  - @wso2is/admin.organizations.v1@2.20.79
  - @wso2is/react-components@2.2.24
  - @wso2is/common.branding.v1@2.20.79

## 2.7.77

### Patch Changes

- [#6635](https://github.com/wso2/identity-apps/pull/6635) [`411658f1efc46cf71ea40b6bae511f42891c7a43`](https://github.com/wso2/identity-apps/commit/411658f1efc46cf71ea40b6bae511f42891c7a43) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Fix some eslint warnings not being shown in vscode editor

* [#6487](https://github.com/wso2/identity-apps/pull/6487) [`0683e51ac6194dfa54c2a5f508d0a33b487b6ebf`](https://github.com/wso2/identity-apps/commit/0683e51ac6194dfa54c2a5f508d0a33b487b6ebf) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Remove unnecessary legacy mode configs and its usage

* Updated dependencies [[`411658f1efc46cf71ea40b6bae511f42891c7a43`](https://github.com/wso2/identity-apps/commit/411658f1efc46cf71ea40b6bae511f42891c7a43), [`0683e51ac6194dfa54c2a5f508d0a33b487b6ebf`](https://github.com/wso2/identity-apps/commit/0683e51ac6194dfa54c2a5f508d0a33b487b6ebf)]:
  - @wso2is/admin.organizations.v1@2.20.78
  - @wso2is/react-components@2.2.23
  - @wso2is/access-control@3.0.17
  - @wso2is/validation@2.0.7
  - @wso2is/forms@2.0.47
  - @wso2is/theme@2.0.94
  - @wso2is/core@2.0.57
  - @wso2is/i18n@2.5.11
  - @wso2is/common.branding.v1@2.20.78

## 2.7.76

### Patch Changes

- [#6632](https://github.com/wso2/identity-apps/pull/6632) [`9ad69fa0a41cc3e6ecbfbe26ecdb7f615242ef8a`](https://github.com/wso2/identity-apps/commit/9ad69fa0a41cc3e6ecbfbe26ecdb7f615242ef8a) Thanks [@Achintha444](https://github.com/Achintha444)! - Update the oxygen version to `1.13.1` to fix the issue in the design of the default Chip design.

- Updated dependencies [[`9ad69fa0a41cc3e6ecbfbe26ecdb7f615242ef8a`](https://github.com/wso2/identity-apps/commit/9ad69fa0a41cc3e6ecbfbe26ecdb7f615242ef8a)]:
  - @wso2is/admin.organizations.v1@2.20.77
  - @wso2is/common.branding.v1@2.20.77
  - @wso2is/react-components@2.2.22
  - @wso2is/access-control@3.0.16
  - @wso2is/forms@2.0.46
  - @wso2is/theme@2.0.93
  - @wso2is/core@2.0.56
  - @wso2is/i18n@2.5.10

## 2.7.75

### Patch Changes

- Updated dependencies [[`7071e4f719bbd10ae62f7bfc18fc12e6d9127bc3`](https://github.com/wso2/identity-apps/commit/7071e4f719bbd10ae62f7bfc18fc12e6d9127bc3)]:
  - @wso2is/i18n@2.5.9
  - @wso2is/admin.organizations.v1@2.20.76
  - @wso2is/common.branding.v1@2.20.76

## 2.7.74

### Patch Changes

- Updated dependencies [[`98ae1e51e5e4c1bbaf52ac814af1da1722efb596`](https://github.com/wso2/identity-apps/commit/98ae1e51e5e4c1bbaf52ac814af1da1722efb596)]:
  - @wso2is/theme@2.0.92
  - @wso2is/admin.organizations.v1@2.20.75
  - @wso2is/react-components@2.2.21
  - @wso2is/common.branding.v1@2.20.75

## 2.7.73

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.74
  - @wso2is/common.branding.v1@2.20.74

## 2.7.72

### Patch Changes

- Updated dependencies [[`0981cd4b6901ae53119de1bd63f36fba79ebd533`](https://github.com/wso2/identity-apps/commit/0981cd4b6901ae53119de1bd63f36fba79ebd533)]:
  - @wso2is/i18n@2.5.8
  - @wso2is/admin.organizations.v1@2.20.73
  - @wso2is/common.branding.v1@2.20.73

## 2.7.71

### Patch Changes

- [#6617](https://github.com/wso2/identity-apps/pull/6617) [`7e3bfd46f7a76dc74727dfe23ebbca66675dff85`](https://github.com/wso2/identity-apps/commit/7e3bfd46f7a76dc74727dfe23ebbca66675dff85) Thanks [@Achintha444](https://github.com/Achintha444)! - update the design of the Chip component

- Updated dependencies [[`7e3bfd46f7a76dc74727dfe23ebbca66675dff85`](https://github.com/wso2/identity-apps/commit/7e3bfd46f7a76dc74727dfe23ebbca66675dff85)]:
  - @wso2is/admin.organizations.v1@2.20.72
  - @wso2is/common.branding.v1@2.20.72
  - @wso2is/react-components@2.2.20
  - @wso2is/access-control@3.0.15
  - @wso2is/forms@2.0.45
  - @wso2is/theme@2.0.91
  - @wso2is/core@2.0.55
  - @wso2is/i18n@2.5.7

## 2.7.70

### Patch Changes

- [#6616](https://github.com/wso2/identity-apps/pull/6616) [`768bb7367149129d198d65d69f07e6f97a6a2ed7`](https://github.com/wso2/identity-apps/commit/768bb7367149129d198d65d69f07e6f97a6a2ed7) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Upgrade asgardeo react sdk version

- Updated dependencies [[`768bb7367149129d198d65d69f07e6f97a6a2ed7`](https://github.com/wso2/identity-apps/commit/768bb7367149129d198d65d69f07e6f97a6a2ed7)]:
  - @wso2is/admin.organizations.v1@2.20.71
  - @wso2is/common.branding.v1@2.20.71
  - @wso2is/core@2.0.54
  - @wso2is/access-control@3.0.14
  - @wso2is/forms@2.0.44
  - @wso2is/i18n@2.5.6
  - @wso2is/react-components@2.2.19

## 2.7.69

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.70
  - @wso2is/common.branding.v1@2.20.70

## 2.7.68

### Patch Changes

- [#6608](https://github.com/wso2/identity-apps/pull/6608) [`5d49c2defe346f4e2a4391f20689f5039d9b6066`](https://github.com/wso2/identity-apps/commit/5d49c2defe346f4e2a4391f20689f5039d9b6066) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Update asgardeo react sdk version

- Updated dependencies [[`5d49c2defe346f4e2a4391f20689f5039d9b6066`](https://github.com/wso2/identity-apps/commit/5d49c2defe346f4e2a4391f20689f5039d9b6066)]:
  - @wso2is/admin.organizations.v1@2.20.69
  - @wso2is/core@2.0.53
  - @wso2is/common.branding.v1@2.20.69
  - @wso2is/access-control@3.0.13
  - @wso2is/forms@2.0.43
  - @wso2is/i18n@2.5.5
  - @wso2is/react-components@2.2.18

## 2.7.67

### Patch Changes

- Updated dependencies [[`91db151942242a5829066d4b1d42cf8ce4feafe9`](https://github.com/wso2/identity-apps/commit/91db151942242a5829066d4b1d42cf8ce4feafe9)]:
  - @wso2is/i18n@2.5.4
  - @wso2is/admin.organizations.v1@2.20.68
  - @wso2is/common.branding.v1@2.20.68

## 2.7.66

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.67
  - @wso2is/common.branding.v1@2.20.67

## 2.7.65

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.66
  - @wso2is/common.branding.v1@2.20.66

## 2.7.64

### Patch Changes

- Updated dependencies [[`898d86fa22f8819db0961c6de429484c097bb3ab`](https://github.com/wso2/identity-apps/commit/898d86fa22f8819db0961c6de429484c097bb3ab)]:
  - @wso2is/react-components@2.2.17
  - @wso2is/core@2.0.52
  - @wso2is/admin.organizations.v1@2.20.65
  - @wso2is/common.branding.v1@2.20.65
  - @wso2is/access-control@3.0.12
  - @wso2is/forms@2.0.42
  - @wso2is/i18n@2.5.3

## 2.7.63

### Patch Changes

- Updated dependencies [[`e5b95f9ed5ab1c50c8339364f15dfab1eb0ee27d`](https://github.com/wso2/identity-apps/commit/e5b95f9ed5ab1c50c8339364f15dfab1eb0ee27d)]:
  - @wso2is/i18n@2.5.2
  - @wso2is/admin.organizations.v1@2.20.64
  - @wso2is/common.branding.v1@2.20.64

## 2.7.62

### Patch Changes

- Updated dependencies [[`b0e396cc7b02051c9191337dc207a851d1aea360`](https://github.com/wso2/identity-apps/commit/b0e396cc7b02051c9191337dc207a851d1aea360)]:
  - @wso2is/theme@2.0.90
  - @wso2is/admin.organizations.v1@2.20.63
  - @wso2is/react-components@2.2.16
  - @wso2is/common.branding.v1@2.20.63

## 2.7.61

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.62
  - @wso2is/common.branding.v1@2.20.62

## 2.7.60

### Patch Changes

- Updated dependencies [[`6500ca1be1c4bbc939c7a0024b80f2aa5be123f1`](https://github.com/wso2/identity-apps/commit/6500ca1be1c4bbc939c7a0024b80f2aa5be123f1)]:
  - @wso2is/react-components@2.2.15
  - @wso2is/admin.organizations.v1@2.20.61
  - @wso2is/common.branding.v1@2.20.61

## 2.7.59

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.60
  - @wso2is/common.branding.v1@2.20.60

## 2.7.58

### Patch Changes

- [#6567](https://github.com/wso2/identity-apps/pull/6567) [`c877df930874467071aa7c7a0e5809351c0a922f`](https://github.com/wso2/identity-apps/commit/c877df930874467071aa7c7a0e5809351c0a922f) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Remove Cookiepro from onprem

- Updated dependencies [[`7f50838d255ffeea0d8c65e1a696f6a923738146`](https://github.com/wso2/identity-apps/commit/7f50838d255ffeea0d8c65e1a696f6a923738146)]:
  - @wso2is/react-components@2.2.14
  - @wso2is/i18n@2.5.1
  - @wso2is/admin.organizations.v1@2.20.59
  - @wso2is/common.branding.v1@2.20.59

## 2.7.57

### Patch Changes

- Updated dependencies [[`a7d0c020b04ba382733280407fc202910f4fc8f4`](https://github.com/wso2/identity-apps/commit/a7d0c020b04ba382733280407fc202910f4fc8f4)]:
  - @wso2is/i18n@2.5.0
  - @wso2is/admin.organizations.v1@2.20.58
  - @wso2is/common.branding.v1@2.20.58

## 2.7.56

### Patch Changes

- Updated dependencies [[`f1d9b7ccbe14f1a42b6d3360da664acf39ba6909`](https://github.com/wso2/identity-apps/commit/f1d9b7ccbe14f1a42b6d3360da664acf39ba6909)]:
  - @wso2is/theme@2.0.89
  - @wso2is/admin.organizations.v1@2.20.57
  - @wso2is/react-components@2.2.13
  - @wso2is/common.branding.v1@2.20.57

## 2.7.55

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.56
  - @wso2is/common.branding.v1@2.20.56

## 2.7.54

### Patch Changes

- Updated dependencies [[`82bbbf2303853076342ef80ef7d987bed16df01f`](https://github.com/wso2/identity-apps/commit/82bbbf2303853076342ef80ef7d987bed16df01f)]:
  - @wso2is/i18n@2.4.8
  - @wso2is/admin.organizations.v1@2.20.55
  - @wso2is/common.branding.v1@2.20.55

## 2.7.53

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.54
  - @wso2is/common.branding.v1@2.20.54

## 2.7.52

### Patch Changes

- Updated dependencies [[`a533e58d21d759f0a27d804f17b042a2819a8955`](https://github.com/wso2/identity-apps/commit/a533e58d21d759f0a27d804f17b042a2819a8955)]:
  - @wso2is/i18n@2.4.7
  - @wso2is/admin.organizations.v1@2.20.53
  - @wso2is/common.branding.v1@2.20.53

## 2.7.51

### Patch Changes

- Updated dependencies [[`1201f1179cda981617c35b6d9839abe768d5a394`](https://github.com/wso2/identity-apps/commit/1201f1179cda981617c35b6d9839abe768d5a394)]:
  - @wso2is/common.branding.v1@2.20.52
  - @wso2is/theme@2.0.88
  - @wso2is/admin.organizations.v1@2.20.52
  - @wso2is/react-components@2.2.12

## 2.7.50

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.51
  - @wso2is/common.branding.v1@2.20.51

## 2.7.49

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.50
  - @wso2is/common.branding.v1@2.20.50

## 2.7.48

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.49
  - @wso2is/common.branding.v1@2.20.49

## 2.7.47

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.48
  - @wso2is/common.branding.v1@2.20.48

## 2.7.46

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.47
  - @wso2is/common.branding.v1@2.20.47

## 2.7.45

### Patch Changes

- [#6235](https://github.com/wso2/identity-apps/pull/6235) [`90fb2f6f065d391e2fa4f68b7ea0c466a1ed469e`](https://github.com/wso2/identity-apps/commit/90fb2f6f065d391e2fa4f68b7ea0c466a1ed469e) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Remove App Insights

## 2.7.44

### Patch Changes

- [#6499](https://github.com/wso2/identity-apps/pull/6499) [`85600f55bcb1db924b28681c903a4e98b9558116`](https://github.com/wso2/identity-apps/commit/85600f55bcb1db924b28681c903a4e98b9558116) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Upgrade workspace to nx v15

- Updated dependencies [[`85600f55bcb1db924b28681c903a4e98b9558116`](https://github.com/wso2/identity-apps/commit/85600f55bcb1db924b28681c903a4e98b9558116)]:
  - @wso2is/react-components@2.2.11
  - @wso2is/access-control@3.0.11
  - @wso2is/validation@2.0.6
  - @wso2is/forms@2.0.41
  - @wso2is/theme@2.0.87
  - @wso2is/core@2.0.51
  - @wso2is/i18n@2.4.6
  - @wso2is/admin.organizations.v1@2.20.46
  - @wso2is/common.branding.v1@2.20.46

## 2.7.43

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.45
  - @wso2is/common.branding.v1@2.20.45

## 2.7.42

### Patch Changes

- [#6408](https://github.com/wso2/identity-apps/pull/6408) [`e29c3cacc9167856f14334c8b30655578a472222`](https://github.com/wso2/identity-apps/commit/e29c3cacc9167856f14334c8b30655578a472222) Thanks [@ashanthamara](https://github.com/ashanthamara)! - Prevent showing email when username and email are same

## 2.7.41

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.44
  - @wso2is/common.branding.v1@2.20.44

## 2.7.40

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.43
  - @wso2is/common.branding.v1@2.20.43

## 2.7.39

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.42
  - @wso2is/common.branding.v1@2.20.42

## 2.7.38

### Patch Changes

- Updated dependencies [[`fb99538a3379188e56c3a537281a2ba880c34804`](https://github.com/wso2/identity-apps/commit/fb99538a3379188e56c3a537281a2ba880c34804)]:
  - @wso2is/i18n@2.4.5
  - @wso2is/admin.organizations.v1@2.20.41
  - @wso2is/common.branding.v1@2.20.41

## 2.7.37

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.40
  - @wso2is/common.branding.v1@2.20.40

## 2.7.36

### Patch Changes

- Updated dependencies [[`2a0f4df1570a146aaf079cfc50b2fb52ff3c9465`](https://github.com/wso2/identity-apps/commit/2a0f4df1570a146aaf079cfc50b2fb52ff3c9465)]:
  - @wso2is/common.branding.v1@2.20.39
  - @wso2is/i18n@2.4.4
  - @wso2is/admin.organizations.v1@2.20.39

## 2.7.35

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.38
  - @wso2is/common.branding.v1@2.20.38

## 2.7.34

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.37
  - @wso2is/common.branding.v1@2.20.37

## 2.7.33

### Patch Changes

- [#6497](https://github.com/wso2/identity-apps/pull/6497) [`abe5940f15dd2d7bc1506090d1466b6704d60d20`](https://github.com/wso2/identity-apps/commit/abe5940f15dd2d7bc1506090d1466b6704d60d20) Thanks [@RushanNanayakkara](https://github.com/RushanNanayakkara)! - Remove use of useRequiredScopes hook

- Updated dependencies [[`e44d40bd90aeb8b04042aa3b4836f9b4883d0e34`](https://github.com/wso2/identity-apps/commit/e44d40bd90aeb8b04042aa3b4836f9b4883d0e34)]:
  - @wso2is/i18n@2.4.3
  - @wso2is/admin.organizations.v1@2.20.36
  - @wso2is/common.branding.v1@2.20.36

## 2.7.32

### Patch Changes

- Updated dependencies [[`b1e9c3064894e54fce5dcaa9c5afcf3be68cde49`](https://github.com/wso2/identity-apps/commit/b1e9c3064894e54fce5dcaa9c5afcf3be68cde49)]:
  - @wso2is/theme@2.0.86
  - @wso2is/admin.organizations.v1@2.20.35
  - @wso2is/common.branding.v1@2.20.35
  - @wso2is/react-components@2.2.10

## 2.7.31

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.34
  - @wso2is/common.branding.v1@2.20.34

## 2.7.30

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.33
  - @wso2is/common.branding.v1@2.20.33

## 2.7.29

### Patch Changes

- [#6478](https://github.com/wso2/identity-apps/pull/6478) [`d6a846aec10597470a11ecce90c27cdf0c6b240d`](https://github.com/wso2/identity-apps/commit/d6a846aec10597470a11ecce90c27cdf0c6b240d) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Remove legacyAuthzRuntime config from the codebase

* [#6418](https://github.com/wso2/identity-apps/pull/6418) [`1e59bc54a206b22f49ddeae4ef3645e5ca351188`](https://github.com/wso2/identity-apps/commit/1e59bc54a206b22f49ddeae4ef3645e5ca351188) Thanks [@RushanNanayakkara](https://github.com/RushanNanayakkara)! - Introduce sms otp for password recovery

* Updated dependencies [[`d6a846aec10597470a11ecce90c27cdf0c6b240d`](https://github.com/wso2/identity-apps/commit/d6a846aec10597470a11ecce90c27cdf0c6b240d), [`1e59bc54a206b22f49ddeae4ef3645e5ca351188`](https://github.com/wso2/identity-apps/commit/1e59bc54a206b22f49ddeae4ef3645e5ca351188)]:
  - @wso2is/admin.organizations.v1@2.20.32
  - @wso2is/access-control@3.0.10
  - @wso2is/core@2.0.50
  - @wso2is/i18n@2.4.2
  - @wso2is/common.branding.v1@2.20.32
  - @wso2is/forms@2.0.40
  - @wso2is/react-components@2.2.9

## 2.7.28

### Patch Changes

- Updated dependencies [[`2539cb9a769fdeedb6c44985dd76fee91114ced6`](https://github.com/wso2/identity-apps/commit/2539cb9a769fdeedb6c44985dd76fee91114ced6), [`0215c1a74a2f8940d7049e54ec2425b996e50d78`](https://github.com/wso2/identity-apps/commit/0215c1a74a2f8940d7049e54ec2425b996e50d78)]:
  - @wso2is/i18n@2.4.1
  - @wso2is/core@2.0.49
  - @wso2is/admin.organizations.v1@2.20.31
  - @wso2is/common.branding.v1@2.20.31
  - @wso2is/access-control@3.0.9
  - @wso2is/forms@2.0.39
  - @wso2is/react-components@2.2.8

## 2.7.27

### Patch Changes

- Updated dependencies [[`b339d3a607f060015b115a90219989d663ec02bf`](https://github.com/wso2/identity-apps/commit/b339d3a607f060015b115a90219989d663ec02bf)]:
  - @wso2is/i18n@2.4.0
  - @wso2is/admin.organizations.v1@2.20.30
  - @wso2is/common.branding.v1@2.20.30

## 2.7.26

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.29
  - @wso2is/common.branding.v1@2.20.29

## 2.7.25

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.28
  - @wso2is/common.branding.v1@2.20.28

## 2.7.24

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.27
  - @wso2is/common.branding.v1@2.20.27

## 2.7.23

### Patch Changes

- Updated dependencies [[`305f37225bcb656a16ce616e0a48b3c27c7da3ab`](https://github.com/wso2/identity-apps/commit/305f37225bcb656a16ce616e0a48b3c27c7da3ab)]:
  - @wso2is/i18n@2.3.9
  - @wso2is/admin.organizations.v1@2.20.26
  - @wso2is/common.branding.v1@2.20.26

## 2.7.22

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.25
  - @wso2is/common.branding.v1@2.20.25

## 2.7.21

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.24
  - @wso2is/common.branding.v1@2.20.24

## 2.7.20

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.23
  - @wso2is/common.branding.v1@2.20.23

## 2.7.19

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.22
  - @wso2is/common.branding.v1@2.20.22

## 2.7.18

### Patch Changes

- Updated dependencies [[`16f16d3ed494a488bf5c0cda370371a047c0de3f`](https://github.com/wso2/identity-apps/commit/16f16d3ed494a488bf5c0cda370371a047c0de3f)]:
  - @wso2is/admin.organizations.v1@2.20.21
  - @wso2is/common.branding.v1@2.20.21

## 2.7.17

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.20
  - @wso2is/common.branding.v1@2.20.20

## 2.7.16

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.19
  - @wso2is/common.branding.v1@2.20.19

## 2.7.15

### Patch Changes

- Updated dependencies [[`2ed2890039a51739721918c224da1b0ffc51d7d0`](https://github.com/wso2/identity-apps/commit/2ed2890039a51739721918c224da1b0ffc51d7d0)]:
  - @wso2is/i18n@2.3.8
  - @wso2is/admin.organizations.v1@2.20.18
  - @wso2is/common.branding.v1@2.20.18

## 2.7.14

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.17
  - @wso2is/common.branding.v1@2.20.17

## 2.7.13

### Patch Changes

- Updated dependencies [[`3777b2553280fd18972e0fc728facfd18a55e160`](https://github.com/wso2/identity-apps/commit/3777b2553280fd18972e0fc728facfd18a55e160), [`5906e411dd31ceb41711159eddfdea025781288d`](https://github.com/wso2/identity-apps/commit/5906e411dd31ceb41711159eddfdea025781288d)]:
  - @wso2is/admin.organizations.v1@2.20.16
  - @wso2is/i18n@2.3.7
  - @wso2is/common.branding.v1@2.20.16

## 2.7.12

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.15
  - @wso2is/common.branding.v1@2.20.15

## 2.7.11

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.14
  - @wso2is/common.branding.v1@2.20.14

## 2.7.10

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.13
  - @wso2is/common.branding.v1@2.20.13

## 2.7.9

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.12
  - @wso2is/common.branding.v1@2.20.12

## 2.7.8

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.11
  - @wso2is/common.branding.v1@2.20.11

## 2.7.7

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.10
  - @wso2is/common.branding.v1@2.20.10

## 2.7.6

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.9
  - @wso2is/common.branding.v1@2.20.9

## 2.7.5

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.8
  - @wso2is/common.branding.v1@2.20.8

## 2.7.4

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.organizations.v1@2.20.7
  - @wso2is/common.branding.v1@2.20.7

## 2.7.3

### Patch Changes

- Updated dependencies [[`e01cad085da65461dce7337ef71a1ace2fbfff85`](https://github.com/wso2/identity-apps/commit/e01cad085da65461dce7337ef71a1ace2fbfff85)]:
  - @wso2is/i18n@2.3.6
  - @wso2is/admin.organizations.v1@2.20.6
  - @wso2is/common.branding.v1@2.20.6

## 2.7.2

### Patch Changes

- Updated dependencies [[`12c6333330c4e22d30f5644800dc9b57b4ca4471`](https://github.com/wso2/identity-apps/commit/12c6333330c4e22d30f5644800dc9b57b4ca4471)]:
  - @wso2is/i18n@2.3.5
  - @wso2is/admin.organizations.v1@2.20.5
  - @wso2is/common.branding.v1@2.20.5

## 2.7.1

### Patch Changes

- [#6352](https://github.com/wso2/identity-apps/pull/6352) [`d615c10f5fd308dbfc8b5e14149dd29fcec1b99e`](https://github.com/wso2/identity-apps/commit/d615c10f5fd308dbfc8b5e14149dd29fcec1b99e) Thanks [@savindi7](https://github.com/savindi7)! - Fix header text wrap issue in resource card.

- Updated dependencies [[`d615c10f5fd308dbfc8b5e14149dd29fcec1b99e`](https://github.com/wso2/identity-apps/commit/d615c10f5fd308dbfc8b5e14149dd29fcec1b99e)]:
  - @wso2is/theme@2.0.85
  - @wso2is/react-components@2.2.7
  - @wso2is/admin.organizations.v1@2.20.4
  - @wso2is/common.branding.v1@2.20.4

## 2.7.0

### Minor Changes

- [#6334](https://github.com/wso2/identity-apps/pull/6334) [`ac7614608349cd16112c314d5cbdda8f963ef253`](https://github.com/wso2/identity-apps/commit/ac7614608349cd16112c314d5cbdda8f963ef253) Thanks [@jathushan-r](https://github.com/jathushan-r)! - Standardize import paths by changing from `@wso2is/feature` to individual package names.

## 2.6.7

### Patch Changes

- Updated dependencies [[`de4201d75c779ee49c5bea1a63955f88f4b6b966`](https://github.com/wso2/identity-apps/commit/de4201d75c779ee49c5bea1a63955f88f4b6b966)]:
  - @wso2is/features@2.21.3

## 2.6.6

### Patch Changes

- [#6243](https://github.com/wso2/identity-apps/pull/6243) [`6cee2b738be4d56d8eba01a78d7e3549ca54b717`](https://github.com/wso2/identity-apps/commit/6cee2b738be4d56d8eba01a78d7e3549ca54b717) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Update asgardeo react sdk version

- Updated dependencies [[`6cee2b738be4d56d8eba01a78d7e3549ca54b717`](https://github.com/wso2/identity-apps/commit/6cee2b738be4d56d8eba01a78d7e3549ca54b717)]:
  - @wso2is/core@2.0.48
  - @wso2is/features@2.21.2
  - @wso2is/access-control@3.0.8
  - @wso2is/forms@2.0.38
  - @wso2is/i18n@2.3.4
  - @wso2is/react-components@2.2.6

## 2.6.5

### Patch Changes

- Updated dependencies [[`5903ba0d6174e7755299b15f195e4c696ac5543f`](https://github.com/wso2/identity-apps/commit/5903ba0d6174e7755299b15f195e4c696ac5543f)]:
  - @wso2is/features@2.21.1

## 2.6.4

### Patch Changes

- Updated dependencies [[`a48348d610accf5e6d946579c71475a79bb7a0f8`](https://github.com/wso2/identity-apps/commit/a48348d610accf5e6d946579c71475a79bb7a0f8)]:
  - @wso2is/features@2.21.0

## 2.6.3

### Patch Changes

- [#6268](https://github.com/wso2/identity-apps/pull/6268) [`e778be5d52269b152402be101ee29eb102b379a3`](https://github.com/wso2/identity-apps/commit/e778be5d52269b152402be101ee29eb102b379a3) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Fix broken i18n keys in myaccount recovery section error notifications

- Updated dependencies [[`2c748278a1c389549fece5d77f29d79e9d0c3447`](https://github.com/wso2/identity-apps/commit/2c748278a1c389549fece5d77f29d79e9d0c3447)]:
  - @wso2is/features@2.20.3

## 2.6.2

### Patch Changes

- Updated dependencies [[`ee89f102c092b8b15229e5cf6ba12f7ec8c77c2c`](https://github.com/wso2/identity-apps/commit/ee89f102c092b8b15229e5cf6ba12f7ec8c77c2c)]:
  - @wso2is/core@2.0.47
  - @wso2is/features@2.20.2
  - @wso2is/access-control@3.0.7
  - @wso2is/forms@2.0.37
  - @wso2is/i18n@2.3.3
  - @wso2is/react-components@2.2.5

## 2.6.1

### Patch Changes

- Updated dependencies [[`57974f4691aad11a9cdf13d03a2526c160936e8d`](https://github.com/wso2/identity-apps/commit/57974f4691aad11a9cdf13d03a2526c160936e8d)]:
  - @wso2is/theme@2.0.84
  - @wso2is/features@2.20.1
  - @wso2is/react-components@2.2.4

## 2.6.0

### Minor Changes

- [#6173](https://github.com/wso2/identity-apps/pull/6173) [`e2b5ed49a2bb54d7711277f4c885b7464c8baede`](https://github.com/wso2/identity-apps/commit/e2b5ed49a2bb54d7711277f4c885b7464c8baede) Thanks [@jathushan-r](https://github.com/jathushan-r)! - identified issue regarding inconsistent branding and styling when utilizing both Oxygen-UI and Semantic UI React. The implementation introduces a ThemeProvider within common.branding.v1. injecting CSS

### Patch Changes

- Updated dependencies [[`e2b5ed49a2bb54d7711277f4c885b7464c8baede`](https://github.com/wso2/identity-apps/commit/e2b5ed49a2bb54d7711277f4c885b7464c8baede)]:
  - @wso2is/features@2.20.0

## 2.5.99

### Patch Changes

- Updated dependencies [[`cedfc758ce1fda3322842cf95525f6a86cbe6876`](https://github.com/wso2/identity-apps/commit/cedfc758ce1fda3322842cf95525f6a86cbe6876), [`dc00bfc3597af3a24873dbd7e661e030fc5e7696`](https://github.com/wso2/identity-apps/commit/dc00bfc3597af3a24873dbd7e661e030fc5e7696), [`6d99d83e90ad34e92acbddfe2d4b72e704848a87`](https://github.com/wso2/identity-apps/commit/6d99d83e90ad34e92acbddfe2d4b72e704848a87), [`284d29a9855f9748ba087073e8204f8197d4c05b`](https://github.com/wso2/identity-apps/commit/284d29a9855f9748ba087073e8204f8197d4c05b), [`1217047ab9d3a74df5250153a7a1916b3d6b8762`](https://github.com/wso2/identity-apps/commit/1217047ab9d3a74df5250153a7a1916b3d6b8762)]:
  - @wso2is/features@2.19.5
  - @wso2is/i18n@2.3.2

## 2.5.98

### Patch Changes

- [#6220](https://github.com/wso2/identity-apps/pull/6220) [`538ffee532d3106bc798552791b0d86b3fcc61f1`](https://github.com/wso2/identity-apps/commit/538ffee532d3106bc798552791b0d86b3fcc61f1) Thanks [@lashinijay](https://github.com/lashinijay)! - Changes to rely on mobile number verification in my account on governance config `verification on update`

- Updated dependencies [[`538ffee532d3106bc798552791b0d86b3fcc61f1`](https://github.com/wso2/identity-apps/commit/538ffee532d3106bc798552791b0d86b3fcc61f1)]:
  - @wso2is/core@2.0.46
  - @wso2is/i18n@2.3.1
  - @wso2is/features@2.19.4
  - @wso2is/access-control@3.0.6
  - @wso2is/forms@2.0.36
  - @wso2is/react-components@2.2.3

## 2.5.97

### Patch Changes

- Updated dependencies [[`919823a13b4368e878e3060d08b669df9b1c96c1`](https://github.com/wso2/identity-apps/commit/919823a13b4368e878e3060d08b669df9b1c96c1), [`d0e98c9b386b156dd46602341853d7fe6e9d7ba2`](https://github.com/wso2/identity-apps/commit/d0e98c9b386b156dd46602341853d7fe6e9d7ba2), [`4ccdf26b49e1dc2df2c68c033e50e493e32d72de`](https://github.com/wso2/identity-apps/commit/4ccdf26b49e1dc2df2c68c033e50e493e32d72de), [`f650a116e5cfd7867ce26adad34f368a668627dc`](https://github.com/wso2/identity-apps/commit/f650a116e5cfd7867ce26adad34f368a668627dc)]:
  - @wso2is/features@2.19.3

## 2.5.96

### Patch Changes

- [#6262](https://github.com/wso2/identity-apps/pull/6262) [`48d53dfd8634469741855721b049d248bb5e66c2`](https://github.com/wso2/identity-apps/commit/48d53dfd8634469741855721b049d248bb5e66c2) Thanks [@brionmario](https://github.com/brionmario)! - Make `deployment.config.json` easy to work with

## 2.5.95

### Patch Changes

- Updated dependencies [[`b9fb80fbc4bb1f3ab2deba0fd7e8b993e367a183`](https://github.com/wso2/identity-apps/commit/b9fb80fbc4bb1f3ab2deba0fd7e8b993e367a183), [`6f04b0edc079c6c784000455cfc12689d2d8644f`](https://github.com/wso2/identity-apps/commit/6f04b0edc079c6c784000455cfc12689d2d8644f)]:
  - @wso2is/features@2.19.2
  - @wso2is/theme@2.0.83
  - @wso2is/react-components@2.2.2

## 2.5.94

### Patch Changes

- Updated dependencies [[`11177fe926a093a06fa66fc4f46d19a5d8ebfb26`](https://github.com/wso2/identity-apps/commit/11177fe926a093a06fa66fc4f46d19a5d8ebfb26), [`e3ef7e1620f39f4c6c058ae69ba28efdc416948a`](https://github.com/wso2/identity-apps/commit/e3ef7e1620f39f4c6c058ae69ba28efdc416948a)]:
  - @wso2is/features@2.19.1

## 2.5.93

### Patch Changes

- Updated dependencies [[`9d38973b32d026ad58d4f8432bea5397222b378a`](https://github.com/wso2/identity-apps/commit/9d38973b32d026ad58d4f8432bea5397222b378a), [`0f1a69040f72fa58aba735b15264ced368f2d4ab`](https://github.com/wso2/identity-apps/commit/0f1a69040f72fa58aba735b15264ced368f2d4ab), [`186c8e7bf9640ef6cbb0a56d4f12dd881355e639`](https://github.com/wso2/identity-apps/commit/186c8e7bf9640ef6cbb0a56d4f12dd881355e639), [`7f8fbab77ba415348883096f7590a7888f8dcb73`](https://github.com/wso2/identity-apps/commit/7f8fbab77ba415348883096f7590a7888f8dcb73)]:
  - @wso2is/features@2.19.0
  - @wso2is/i18n@2.3.0

## 2.5.92

### Patch Changes

- Updated dependencies [[`45230ac3693311e287bd85c66c77ea96a90fa71f`](https://github.com/wso2/identity-apps/commit/45230ac3693311e287bd85c66c77ea96a90fa71f), [`e66c06769768ae564a68fb9b40c6b8add8ade58c`](https://github.com/wso2/identity-apps/commit/e66c06769768ae564a68fb9b40c6b8add8ade58c)]:
  - @wso2is/features@2.18.4

## 2.5.91

### Patch Changes

- Updated dependencies [[`931c4df0ca2166d5d57eac06624d173b0adc8889`](https://github.com/wso2/identity-apps/commit/931c4df0ca2166d5d57eac06624d173b0adc8889)]:
  - @wso2is/features@2.18.3

## 2.5.90

### Patch Changes

- Updated dependencies [[`77c1b97834932cfc3cec372d4005d3d5e1de1e46`](https://github.com/wso2/identity-apps/commit/77c1b97834932cfc3cec372d4005d3d5e1de1e46), [`9beedd16003ce305af2a7497652fd35dcd787814`](https://github.com/wso2/identity-apps/commit/9beedd16003ce305af2a7497652fd35dcd787814)]:
  - @wso2is/features@2.18.2
  - @wso2is/theme@2.0.82
  - @wso2is/react-components@2.2.1

## 2.5.89

### Patch Changes

- Updated dependencies [[`c2866febec26052bb1c27c11d6534d80a0bf163a`](https://github.com/wso2/identity-apps/commit/c2866febec26052bb1c27c11d6534d80a0bf163a)]:
  - @wso2is/features@2.18.1

## 2.5.88

### Patch Changes

- Updated dependencies [[`2f26bd622b68d20836b718db7735794470882b22`](https://github.com/wso2/identity-apps/commit/2f26bd622b68d20836b718db7735794470882b22), [`ecd8c4c52baa9286cce6441bf3428c2f371b9576`](https://github.com/wso2/identity-apps/commit/ecd8c4c52baa9286cce6441bf3428c2f371b9576), [`5670d713f4bc6ee962a858b8f9c91f9c2e4b6f13`](https://github.com/wso2/identity-apps/commit/5670d713f4bc6ee962a858b8f9c91f9c2e4b6f13)]:
  - @wso2is/features@2.18.0

## 2.5.87

### Patch Changes

- [#6196](https://github.com/wso2/identity-apps/pull/6196) [`1dae0ff06f97c2e04526b1aaa77d5cd144271718`](https://github.com/wso2/identity-apps/commit/1dae0ff06f97c2e04526b1aaa77d5cd144271718) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Fix myaccount redirecting to non-tenanted path on privileged user SLO

## 2.5.86

### Patch Changes

- Updated dependencies [[`0bc46b679cb17b58e93a2896f1a4a12437d7b975`](https://github.com/wso2/identity-apps/commit/0bc46b679cb17b58e93a2896f1a4a12437d7b975), [`35beeca02117863c7f0e362d0539b8319ab2d2a0`](https://github.com/wso2/identity-apps/commit/35beeca02117863c7f0e362d0539b8319ab2d2a0)]:
  - @wso2is/features@2.17.5

## 2.5.85

### Patch Changes

- Updated dependencies [[`9c1fcee2598632c01e2b4cdee15e38a36b24e62f`](https://github.com/wso2/identity-apps/commit/9c1fcee2598632c01e2b4cdee15e38a36b24e62f)]:
  - @wso2is/features@2.17.4

## 2.5.84

### Patch Changes

- Updated dependencies [[`4bcb6efd50e85a3e5b7b045e8f16d0c43aa98f9a`](https://github.com/wso2/identity-apps/commit/4bcb6efd50e85a3e5b7b045e8f16d0c43aa98f9a), [`53c2ce76e7875421529bc58a9b117dbe92bae057`](https://github.com/wso2/identity-apps/commit/53c2ce76e7875421529bc58a9b117dbe92bae057)]:
  - @wso2is/features@2.17.3

## 2.5.83

### Patch Changes

- Updated dependencies [[`1161a8b83249f2a4b2074fa6e9f9462556184f75`](https://github.com/wso2/identity-apps/commit/1161a8b83249f2a4b2074fa6e9f9462556184f75)]:
  - @wso2is/features@2.17.2

## 2.5.82

### Patch Changes

- [#6213](https://github.com/wso2/identity-apps/pull/6213) [`c7d98e3dce516f9b5c4d6e8f7b4b464600513584`](https://github.com/wso2/identity-apps/commit/c7d98e3dce516f9b5c4d6e8f7b4b464600513584) Thanks [@brionmario](https://github.com/brionmario)! - [Temp] Revert https://github.com/wso2/identity-apps/pull/6183/files

- Updated dependencies [[`c6727a6a0b18f3f8e440ce1e3c9218df5d407476`](https://github.com/wso2/identity-apps/commit/c6727a6a0b18f3f8e440ce1e3c9218df5d407476), [`c7d98e3dce516f9b5c4d6e8f7b4b464600513584`](https://github.com/wso2/identity-apps/commit/c7d98e3dce516f9b5c4d6e8f7b4b464600513584)]:
  - @wso2is/features@2.17.1

## 2.5.81

### Patch Changes

- Updated dependencies [[`84979a7505525ba134771c988750dca9ce0159d5`](https://github.com/wso2/identity-apps/commit/84979a7505525ba134771c988750dca9ce0159d5)]:
  - @wso2is/react-components@2.2.0
  - @wso2is/features@2.17.0
  - @wso2is/core@2.0.45
  - @wso2is/access-control@3.0.5
  - @wso2is/forms@2.0.35
  - @wso2is/i18n@2.2.17

## 2.5.80

### Patch Changes

- Updated dependencies [[`f99d54c605a6b66ca819c3a5d8c84faa14d4dc5a`](https://github.com/wso2/identity-apps/commit/f99d54c605a6b66ca819c3a5d8c84faa14d4dc5a), [`66d927c6c19200543ca59d83480c5ce10ec514c8`](https://github.com/wso2/identity-apps/commit/66d927c6c19200543ca59d83480c5ce10ec514c8)]:
  - @wso2is/features@2.16.17

## 2.5.79

### Patch Changes

- Updated dependencies [[`4301300b2e55cc54430994c2da348df9f4df9f9b`](https://github.com/wso2/identity-apps/commit/4301300b2e55cc54430994c2da348df9f4df9f9b)]:
  - @wso2is/features@2.16.16

## 2.5.78

### Patch Changes

- [#6204](https://github.com/wso2/identity-apps/pull/6204) [`763fc4fc5bbddad49df648a0c51038cc945717bb`](https://github.com/wso2/identity-apps/commit/763fc4fc5bbddad49df648a0c51038cc945717bb) Thanks [@brionmario](https://github.com/brionmario)! - Fix CI build

- Updated dependencies [[`763fc4fc5bbddad49df648a0c51038cc945717bb`](https://github.com/wso2/identity-apps/commit/763fc4fc5bbddad49df648a0c51038cc945717bb)]:
  - @wso2is/features@2.16.15
  - @wso2is/access-control@3.0.4
  - @wso2is/core@2.0.44
  - @wso2is/forms@2.0.34
  - @wso2is/i18n@2.2.16
  - @wso2is/react-components@2.1.28
  - @wso2is/theme@2.0.81
  - @wso2is/validation@2.0.5

## 2.5.77

### Patch Changes

- Updated dependencies [[`6ff4f5724d4deb5d95927c847b3cb4a08d6b9c1e`](https://github.com/wso2/identity-apps/commit/6ff4f5724d4deb5d95927c847b3cb4a08d6b9c1e)]:
  - @wso2is/features@2.16.14

## 2.5.76

### Patch Changes

- Updated dependencies [[`93751a250f`](https://github.com/wso2/identity-apps/commit/93751a250f63efafafbbbe2f69d773b522d284ee), [`6ec05095ae`](https://github.com/wso2/identity-apps/commit/6ec05095aea46006d918b4b961a449cab50c6013)]:
  - @wso2is/theme@2.0.80
  - @wso2is/i18n@2.2.15
  - @wso2is/features@2.16.13
  - @wso2is/react-components@2.1.27

## 2.5.75

### Patch Changes

- [#6183](https://github.com/wso2/identity-apps/pull/6183) [`df8f436eae`](https://github.com/wso2/identity-apps/commit/df8f436eaedba1a955980e21c2666fea1dd99cca) Thanks [@savindi7](https://github.com/savindi7)! - Use Monaco Editor as an npm package.

- Updated dependencies [[`df8f436eae`](https://github.com/wso2/identity-apps/commit/df8f436eaedba1a955980e21c2666fea1dd99cca)]:
  - @wso2is/features@2.16.12

## 2.5.74

### Patch Changes

- Updated dependencies [[`5021749dcc`](https://github.com/wso2/identity-apps/commit/5021749dcc6d477a74a36eaed32ea47802fd482e), [`e300a87114`](https://github.com/wso2/identity-apps/commit/e300a871141b86a5f1f16835793dd1f89cfbb493), [`c1a49829ae`](https://github.com/wso2/identity-apps/commit/c1a49829ae13b5aae0433e6bd1f26b95c8dfdd1c)]:
  - @wso2is/theme@2.0.79
  - @wso2is/i18n@2.2.14
  - @wso2is/features@2.16.11
  - @wso2is/react-components@2.1.26

## 2.5.73

### Patch Changes

- [#6174](https://github.com/wso2/identity-apps/pull/6174) [`138f59a811`](https://github.com/wso2/identity-apps/commit/138f59a811486a209c425def296075ee18b5d2fb) Thanks [@ShanChathusanda93](https://github.com/ShanChathusanda93)! - Separating the parent user invitation deployment configs

- Updated dependencies [[`95b7b2fbcf`](https://github.com/wso2/identity-apps/commit/95b7b2fbcffbee82b81fe9bcf5373e0b7a861ac6), [`138f59a811`](https://github.com/wso2/identity-apps/commit/138f59a811486a209c425def296075ee18b5d2fb)]:
  - @wso2is/features@2.16.10

## 2.5.72

### Patch Changes

- [#6148](https://github.com/wso2/identity-apps/pull/6148) [`0c7aa5d3f0`](https://github.com/wso2/identity-apps/commit/0c7aa5d3f03bcf200aec2a610cd54171b8e36727) Thanks [@NipuniBhagya](https://github.com/NipuniBhagya)! - Fix issue with organization sso option hidden in the login flow

- Updated dependencies [[`0c7aa5d3f0`](https://github.com/wso2/identity-apps/commit/0c7aa5d3f03bcf200aec2a610cd54171b8e36727)]:
  - @wso2is/features@2.16.9

## 2.5.71

### Patch Changes

- [#6169](https://github.com/wso2/identity-apps/pull/6169) [`3c124e9286`](https://github.com/wso2/identity-apps/commit/3c124e92867e6504613cd152bd2fcb5e1a6e3291) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Consume ua-parser-js library through the helper class defined in core module

- Updated dependencies [[`4a402cf922`](https://github.com/wso2/identity-apps/commit/4a402cf922f0e6aea7a67bb8718c26f6b3c158b9), [`3c124e9286`](https://github.com/wso2/identity-apps/commit/3c124e92867e6504613cd152bd2fcb5e1a6e3291)]:
  - @wso2is/theme@2.0.78
  - @wso2is/core@2.0.43
  - @wso2is/features@2.16.8
  - @wso2is/react-components@2.1.25
  - @wso2is/access-control@3.0.3
  - @wso2is/forms@2.0.33
  - @wso2is/i18n@2.2.13

## 2.5.70

### Patch Changes

- Updated dependencies [[`6b4207a88e`](https://github.com/wso2/identity-apps/commit/6b4207a88e02976c45f3ba6670eaa70679d172cc)]:
  - @wso2is/i18n@2.2.12
  - @wso2is/features@2.16.7

## 2.5.69

### Patch Changes

- [#6162](https://github.com/wso2/identity-apps/pull/6162) [`ab71575f59`](https://github.com/wso2/identity-apps/commit/ab71575f590f8ee9f40f36d84d5bd90f5d8803ea) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Enable head script extensions

## 2.5.68

### Patch Changes

- [#6159](https://github.com/wso2/identity-apps/pull/6159) [`278ecb0690`](https://github.com/wso2/identity-apps/commit/278ecb0690b423acad61cb33f87765625fc400ff) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Revert "Enable head script extensions"

* [#6155](https://github.com/wso2/identity-apps/pull/6155) [`977dc88817`](https://github.com/wso2/identity-apps/commit/977dc88817d10486930642567c074a447a641273) Thanks [@brionmario](https://github.com/brionmario)! - Update `legacyAuthzRuntime` IdP urls in the pre-auth html

## 2.5.67

### Patch Changes

- [#6147](https://github.com/wso2/identity-apps/pull/6147) [`4382fe18e2`](https://github.com/wso2/identity-apps/commit/4382fe18e20d48e1e0bac1210b5755664b139714) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Enable head script extensions

## 2.5.66

### Patch Changes

- [#6145](https://github.com/wso2/identity-apps/pull/6145) [`d67eb137da`](https://github.com/wso2/identity-apps/commit/d67eb137da2cde0745ea4b14e330f3e1b6fafc0f) Thanks [@JeethJJ](https://github.com/JeethJJ)! - Modify api operation if value is null

- Updated dependencies [[`3ac5645982`](https://github.com/wso2/identity-apps/commit/3ac5645982b59a549a67d72f60c620df0941af5a), [`d67eb137da`](https://github.com/wso2/identity-apps/commit/d67eb137da2cde0745ea4b14e330f3e1b6fafc0f)]:
  - @wso2is/features@2.16.6

## 2.5.65

### Patch Changes

- [#6122](https://github.com/wso2/identity-apps/pull/6122) [`dc92a99c1d`](https://github.com/wso2/identity-apps/commit/dc92a99c1d8a684420797b5ba772580812fae0ed) Thanks [@NipuniBhagya](https://github.com/NipuniBhagya)! - Fix issues in groups feature

- Updated dependencies [[`c990bada3e`](https://github.com/wso2/identity-apps/commit/c990bada3e061fc68ffc6375d3938a239706e13d), [`0ffa29b3e7`](https://github.com/wso2/identity-apps/commit/0ffa29b3e7c121511a99d9a0d68e2648c3df74a7), [`dc92a99c1d`](https://github.com/wso2/identity-apps/commit/dc92a99c1d8a684420797b5ba772580812fae0ed)]:
  - @wso2is/features@2.16.5

## 2.5.64

### Patch Changes

- Updated dependencies [[`b90b3cb939`](https://github.com/wso2/identity-apps/commit/b90b3cb939f5eeb251db01c5a5dcadf17c0ea5ab)]:
  - @wso2is/features@2.16.4

## 2.5.63

### Patch Changes

- Updated dependencies [[`c2839fe3d8`](https://github.com/wso2/identity-apps/commit/c2839fe3d81fd128c9994a5e3d459bc4cf4ba3ad), [`0656e0a717`](https://github.com/wso2/identity-apps/commit/0656e0a717e01ff7817a2643d6b6c869e033789f)]:
  - @wso2is/i18n@2.2.11
  - @wso2is/features@2.16.3
  - @wso2is/core@2.0.42
  - @wso2is/access-control@3.0.2
  - @wso2is/forms@2.0.32
  - @wso2is/react-components@2.1.24

## 2.5.62

### Patch Changes

- Updated dependencies [[`9ee015fad6`](https://github.com/wso2/identity-apps/commit/9ee015fad6a856de9519b731255ffa729241526a)]:
  - @wso2is/features@2.16.2

## 2.5.61

### Patch Changes

- Updated dependencies [[`6b1f272a26`](https://github.com/wso2/identity-apps/commit/6b1f272a260ef75703f7ca1943d19d0e222d61af), [`0ecfae750e`](https://github.com/wso2/identity-apps/commit/0ecfae750e6a186820084e316e246745d4b07881), [`476b16bb06`](https://github.com/wso2/identity-apps/commit/476b16bb06d59ff1754c27eab26a44784340d785)]:
  - @wso2is/i18n@2.2.10
  - @wso2is/features@2.16.1

## 2.5.60

### Patch Changes

- Updated dependencies [[`6977b75151`](https://github.com/wso2/identity-apps/commit/6977b7515109d9666a16c109f4ccba40fb4f249e)]:
  - @wso2is/features@2.16.0

## 2.5.59

### Patch Changes

- [#6126](https://github.com/wso2/identity-apps/pull/6126) [`e0d5424271`](https://github.com/wso2/identity-apps/commit/e0d54242718986e7090dc0e59b6ed8d707a092d6) Thanks [@lashinijay](https://github.com/lashinijay)! - Update profile info when navigate to Profile Info tab

## 2.5.58

### Patch Changes

- Updated dependencies [[`d67f3d6f61`](https://github.com/wso2/identity-apps/commit/d67f3d6f61bee506e5924ccd8fdf2b3607df88ff)]:
  - @wso2is/features@2.15.38

## 2.5.57

### Patch Changes

- [#6087](https://github.com/wso2/identity-apps/pull/6087) [`0ed357528b`](https://github.com/wso2/identity-apps/commit/0ed357528b8404674a732cfd2283e4a487c3d0b7) Thanks [@NipuniBhagya](https://github.com/NipuniBhagya)! - Fix issue with listing unnecessary userstores

- Updated dependencies [[`0ed357528b`](https://github.com/wso2/identity-apps/commit/0ed357528b8404674a732cfd2283e4a487c3d0b7), [`0697ceacc0`](https://github.com/wso2/identity-apps/commit/0697ceacc0adc3f1869524df4c1d6f36955cb030)]:
  - @wso2is/features@2.15.37

## 2.5.56

### Patch Changes

- Updated dependencies [[`8f9c18b05f`](https://github.com/wso2/identity-apps/commit/8f9c18b05fe577b814d1207b4c5c869ecfa131a3)]:
  - @wso2is/theme@2.0.77
  - @wso2is/features@2.15.36
  - @wso2is/react-components@2.1.23

## 2.5.55

### Patch Changes

- Updated dependencies [[`e89478794e`](https://github.com/wso2/identity-apps/commit/e89478794eb22afa0d52bc5a89dfe1c5765b098a), [`a2d6f4cc8e`](https://github.com/wso2/identity-apps/commit/a2d6f4cc8ec22fbb344895d4955a9f112a1d88aa)]:
  - @wso2is/features@2.15.35

## 2.5.54

### Patch Changes

- [#6091](https://github.com/wso2/identity-apps/pull/6091) [`9b8a8c86db`](https://github.com/wso2/identity-apps/commit/9b8a8c86db55e1ad096ccca013d7347368ad3b3d) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Fix the glitch in the my account name field

- Updated dependencies [[`1757b8d52b`](https://github.com/wso2/identity-apps/commit/1757b8d52bc169b9a30f8c6444c71b7935e658e0)]:
  - @wso2is/features@2.15.34

## 2.5.53

### Patch Changes

- [#6104](https://github.com/wso2/identity-apps/pull/6104) [`1d75d93220`](https://github.com/wso2/identity-apps/commit/1d75d93220650324a2340ae9e572b48f5ca84b5f) Thanks [@savindi7](https://github.com/savindi7)! - Update logic to disable Reset Password button in user profile.

- Updated dependencies [[`1d75d93220`](https://github.com/wso2/identity-apps/commit/1d75d93220650324a2340ae9e572b48f5ca84b5f)]:
  - @wso2is/features@2.15.33

## 2.5.52

### Patch Changes

- Updated dependencies [[`26b59da530`](https://github.com/wso2/identity-apps/commit/26b59da5309040967c71a60f9c0a65b3e0e600e7)]:
  - @wso2is/i18n@2.2.9
  - @wso2is/features@2.15.32

## 2.5.51

### Patch Changes

- Updated dependencies [[`e4f57c3ab9`](https://github.com/wso2/identity-apps/commit/e4f57c3ab91072e7105c74032bedefdad246ed6a), [`15c1fee109`](https://github.com/wso2/identity-apps/commit/15c1fee1097417229b15c3e72e7acd30083d39c6)]:
  - @wso2is/features@2.15.31
  - @wso2is/i18n@2.2.8

## 2.5.50

### Patch Changes

- [#6088](https://github.com/wso2/identity-apps/pull/6088) [`c4bced3178`](https://github.com/wso2/identity-apps/commit/c4bced3178c80047c39ec732fc5ee7f05123536f) Thanks [@brionmario](https://github.com/brionmario)! - Add support to skip super tenant from app urls

- Updated dependencies [[`94ee13b2bb`](https://github.com/wso2/identity-apps/commit/94ee13b2bb94e8e47ed33c004060d2856d42e7df), [`e74cc7760e`](https://github.com/wso2/identity-apps/commit/e74cc7760e96130510625af061ec523dd0295d26), [`7b07a9a027`](https://github.com/wso2/identity-apps/commit/7b07a9a027a6bd98451cc7422ae80b18bc28b97f), [`c4bced3178`](https://github.com/wso2/identity-apps/commit/c4bced3178c80047c39ec732fc5ee7f05123536f), [`ae06330b69`](https://github.com/wso2/identity-apps/commit/ae06330b69786f795f59f67ff4b900cf9d1ef16c)]:
  - @wso2is/i18n@2.2.7
  - @wso2is/features@2.15.30
  - @wso2is/theme@2.0.76
  - @wso2is/react-components@2.1.22

## 2.5.49

### Patch Changes

- Updated dependencies [[`72eef0f393`](https://github.com/wso2/identity-apps/commit/72eef0f393dfafc57cf4429ed93293d5b69e1dcb)]:
  - @wso2is/features@2.15.29

## 2.5.48

### Patch Changes

- Updated dependencies [[`07bbb5ed78`](https://github.com/wso2/identity-apps/commit/07bbb5ed78f9f7ab0f1935705c20fa9650c164b5)]:
  - @wso2is/i18n@2.2.6
  - @wso2is/features@2.15.28

## 2.5.47

### Patch Changes

- Updated dependencies [[`9176386cc0`](https://github.com/wso2/identity-apps/commit/9176386cc0f3a9cfc745955529f68e4416965dbe)]:
  - @wso2is/features@2.15.27

## 2.5.46

### Patch Changes

- Updated dependencies [[`b6d50cdad8`](https://github.com/wso2/identity-apps/commit/b6d50cdad8a5508baa11443f7c578c351a0a5485)]:
  - @wso2is/i18n@2.2.5
  - @wso2is/features@2.15.26

## 2.5.45

### Patch Changes

- Updated dependencies [[`5a5d2104fe`](https://github.com/wso2/identity-apps/commit/5a5d2104fe72c676419c439d80d02d58f1b84ead)]:
  - @wso2is/features@2.15.25

## 2.5.44

### Patch Changes

- [#6061](https://github.com/wso2/identity-apps/pull/6061) [`828714e36d`](https://github.com/wso2/identity-apps/commit/828714e36dc69917f0ef1a5ebf16614cfdfaa589) Thanks [@NipuniBhagya](https://github.com/NipuniBhagya)! - Fix issue with fetching tenant associations when the org is switched

- Updated dependencies [[`a991e74cc2`](https://github.com/wso2/identity-apps/commit/a991e74cc2060d153c14118d68743b95a36df997), [`9d6cbb7a56`](https://github.com/wso2/identity-apps/commit/9d6cbb7a567c12aa9a56f44ba5528001481d2232), [`828714e36d`](https://github.com/wso2/identity-apps/commit/828714e36dc69917f0ef1a5ebf16614cfdfaa589)]:
  - @wso2is/features@2.15.24

## 2.5.43

### Patch Changes

- Updated dependencies [[`b7097d6fd2`](https://github.com/wso2/identity-apps/commit/b7097d6fd28e08fcaaa68e02727443531dde2a86), [`bd05cfb945`](https://github.com/wso2/identity-apps/commit/bd05cfb94509ac4e55315e609268fd371daa56ed)]:
  - @wso2is/features@2.15.23
  - @wso2is/theme@2.0.75
  - @wso2is/i18n@2.2.4
  - @wso2is/react-components@2.1.21

## 2.5.42

### Patch Changes

- Updated dependencies [[`76db512659`](https://github.com/wso2/identity-apps/commit/76db5126590c215e503b742665bdc9e47ff577ae)]:
  - @wso2is/features@2.15.22

## 2.5.41

### Patch Changes

- Updated dependencies [[`cc658af874`](https://github.com/wso2/identity-apps/commit/cc658af874921e1095a59cfdb2a28ee6670e4501)]:
  - @wso2is/theme@2.0.74
  - @wso2is/features@2.15.21
  - @wso2is/react-components@2.1.20

## 2.5.40

### Patch Changes

- Updated dependencies [[`a6487983d4`](https://github.com/wso2/identity-apps/commit/a6487983d428ed5e8364db1b6fa5c1b0fd7d68e7)]:
  - @wso2is/features@2.15.20

## 2.5.39

### Patch Changes

- Updated dependencies [[`1d9eb6f1a4`](https://github.com/wso2/identity-apps/commit/1d9eb6f1a46650b55ad3279869cca94f87ce8309)]:
  - @wso2is/features@2.15.19

## 2.5.38

### Patch Changes

- Updated dependencies [[`b3f72aa483`](https://github.com/wso2/identity-apps/commit/b3f72aa483c5118d1d1380406ff3d8f531499a43)]:
  - @wso2is/features@2.15.18

## 2.5.37

### Patch Changes

- [#6051](https://github.com/wso2/identity-apps/pull/6051) [`2865d28b24`](https://github.com/wso2/identity-apps/commit/2865d28b24137d73d4f8a6e65a9bdf9742c46f0f) Thanks [@brionmario](https://github.com/brionmario)! - Fix My Account logout issues with Super Tenant Proxies

- Updated dependencies [[`11237a0fb6`](https://github.com/wso2/identity-apps/commit/11237a0fb6570e6215175a103973ea02144f1d06)]:
  - @wso2is/features@2.15.17

## 2.5.36

### Patch Changes

- Updated dependencies [[`01d27ac6db`](https://github.com/wso2/identity-apps/commit/01d27ac6db717f1d1bcdffbccdd644188ec7fa33)]:
  - @wso2is/features@2.15.16

## 2.5.35

### Patch Changes

- [#6040](https://github.com/wso2/identity-apps/pull/6040) [`30fde0c49b`](https://github.com/wso2/identity-apps/commit/30fde0c49bb1fb60a4a7b06f533b8f2af514f15d) Thanks [@lashinijay](https://github.com/lashinijay)! - Improve invite parent users as admins wizard and disable iproov as a first factor authenticator

- Updated dependencies [[`30fde0c49b`](https://github.com/wso2/identity-apps/commit/30fde0c49bb1fb60a4a7b06f533b8f2af514f15d)]:
  - @wso2is/features@2.15.15
  - @wso2is/i18n@2.2.3

## 2.5.34

### Patch Changes

- Updated dependencies [[`fd72a16b08`](https://github.com/wso2/identity-apps/commit/fd72a16b0873b5c0c71828f4e12f661208190e2e)]:
  - @wso2is/i18n@2.2.2
  - @wso2is/features@2.15.14

## 2.5.33

### Patch Changes

- Updated dependencies [[`759ce2692a`](https://github.com/wso2/identity-apps/commit/759ce2692a83a9f6043d179d20dbc04a1f7ace93)]:
  - @wso2is/features@2.15.13

## 2.5.32

### Patch Changes

- Updated dependencies [[`9807a001d2`](https://github.com/wso2/identity-apps/commit/9807a001d2ccfb21b3557239992e0bb0884d49a5)]:
  - @wso2is/features@2.15.12

## 2.5.31

### Patch Changes

- [#6025](https://github.com/wso2/identity-apps/pull/6025) [`c1be275844`](https://github.com/wso2/identity-apps/commit/c1be275844f62fb7e22b5216d6a5a81554fb15a2) Thanks [@brionmario](https://github.com/brionmario)! - Fix My Account SSO issue when there's a Super Tenant proxy

## 2.5.30

### Patch Changes

- Updated dependencies [[`900c8ebd2a`](https://github.com/wso2/identity-apps/commit/900c8ebd2aec9b61e7fa22c0fd0cbb7b492119e5)]:
  - @wso2is/features@2.15.11

## 2.5.29

### Patch Changes

- [#6021](https://github.com/wso2/identity-apps/pull/6021) [`c012bf9c4a`](https://github.com/wso2/identity-apps/commit/c012bf9c4ad9e836b768d6aad552be761be84f1c) Thanks [@brionmario](https://github.com/brionmario)! - Fix My Account invalid params

## 2.5.28

### Patch Changes

- [#6018](https://github.com/wso2/identity-apps/pull/6018) [`012aa34fc8`](https://github.com/wso2/identity-apps/commit/012aa34fc860d8fdba1affcce478a8066f37e0b8) Thanks [@brionmario](https://github.com/brionmario)! - Fix error popups

- Updated dependencies [[`b6d8ca263e`](https://github.com/wso2/identity-apps/commit/b6d8ca263ea67a659cfb0b21eabcb8e3be6baaa1)]:
  - @wso2is/features@2.15.10

## 2.5.27

### Patch Changes

- [#6016](https://github.com/wso2/identity-apps/pull/6016) [`dc182a7490`](https://github.com/wso2/identity-apps/commit/dc182a74906b2ef28cf56c9f1ce396ae3dd61425) Thanks [@brionmario](https://github.com/brionmario)! - Fix fidp param

## 2.5.26

### Patch Changes

- [#6015](https://github.com/wso2/identity-apps/pull/6015) [`1b200e35e0`](https://github.com/wso2/identity-apps/commit/1b200e35e0b72b39628c83c6d50992437970e9e0) Thanks [@brionmario](https://github.com/brionmario)! - Fix NPE in `AppInsights`

* [#6013](https://github.com/wso2/identity-apps/pull/6013) [`6af2c8e686`](https://github.com/wso2/identity-apps/commit/6af2c8e686cf17e22e1909b42a398fd422028848) Thanks [@brionmario](https://github.com/brionmario)! - Update pre-auth logic of My Account

## 2.5.25

### Patch Changes

- Updated dependencies [[`46ad47e34a`](https://github.com/wso2/identity-apps/commit/46ad47e34a47fd1390998940b5d3fae7ab63a224), [`e7cee27745`](https://github.com/wso2/identity-apps/commit/e7cee277453b1d334ee79cdae912365375f3f13d)]:
  - @wso2is/i18n@2.2.1
  - @wso2is/features@2.15.9

## 2.5.24

### Patch Changes

- [#5976](https://github.com/wso2/identity-apps/pull/5976) [`b586a4d264`](https://github.com/wso2/identity-apps/commit/b586a4d264d9c26e5fe993765f29396dba9db9c4) Thanks [@brionmario](https://github.com/brionmario)! - New runtime migration groundwork

- Updated dependencies [[`b586a4d264`](https://github.com/wso2/identity-apps/commit/b586a4d264d9c26e5fe993765f29396dba9db9c4)]:
  - @wso2is/features@2.15.8

## 2.5.23

### Patch Changes

- Updated dependencies [[`20dc92d7cb`](https://github.com/wso2/identity-apps/commit/20dc92d7cb30b303ea45e46abc8ff03b05cd8743)]:
  - @wso2is/features@2.15.7

## 2.5.22

### Patch Changes

- Updated dependencies [[`3232ccf4bc`](https://github.com/wso2/identity-apps/commit/3232ccf4bc21487a97fd6fc7cb8071d9f92bbf6c)]:
  - @wso2is/react-components@2.1.19
  - @wso2is/features@2.15.6

## 2.5.21

### Patch Changes

- Updated dependencies [[`98c2550dec`](https://github.com/wso2/identity-apps/commit/98c2550dec5d0e0b15d6c8c219bf20c2277abd30)]:
  - @wso2is/features@2.15.5

## 2.5.20

### Patch Changes

- Updated dependencies [[`3052092135`](https://github.com/wso2/identity-apps/commit/3052092135a00302899f73e4295e00bc921bd4fe)]:
  - @wso2is/features@2.15.4

## 2.5.19

### Patch Changes

- Updated dependencies [[`783396c123`](https://github.com/wso2/identity-apps/commit/783396c12348d2f8021643b40bdb0797da7da656)]:
  - @wso2is/features@2.15.3

## 2.5.18

### Patch Changes

- Updated dependencies [[`965a123468`](https://github.com/wso2/identity-apps/commit/965a123468d8c76e2188bb96588f83bb3ec01e7e)]:
  - @wso2is/features@2.15.2

## 2.5.17

### Patch Changes

- Updated dependencies [[`9423e27c87`](https://github.com/wso2/identity-apps/commit/9423e27c873c9bd15b49ab738426a5b04433060e), [`8a00958d2c`](https://github.com/wso2/identity-apps/commit/8a00958d2c155a548afa297d73a8f47bba8065f4), [`9a2b1db7c8`](https://github.com/wso2/identity-apps/commit/9a2b1db7c8dbada90d02332677a8e83bd5afee85), [`5d00c6baa6`](https://github.com/wso2/identity-apps/commit/5d00c6baa608408a0b913dfababd5d683b51afb5), [`34d83c6ca1`](https://github.com/wso2/identity-apps/commit/34d83c6ca11512b83d015108d915b327023e66ba), [`4d9a61c3ab`](https://github.com/wso2/identity-apps/commit/4d9a61c3ab5ef4b06b1e91359df22ba486542831)]:
  - @wso2is/features@2.15.1
  - @wso2is/i18n@2.2.0

## 2.5.16

### Patch Changes

- [#5978](https://github.com/wso2/identity-apps/pull/5978) [`94b6c88a84`](https://github.com/wso2/identity-apps/commit/94b6c88a8486fd2e450bb5ce2f0f25a7e34a9316) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Fix issues with access control module

* [#5972](https://github.com/wso2/identity-apps/pull/5972) [`2c11ff7422`](https://github.com/wso2/identity-apps/commit/2c11ff74226d8787462fa83049a488efed80017c) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Fix updated custom text preferences not being reflected in UI immediately after branding is reverted

* Updated dependencies [[`76b3eba9bc`](https://github.com/wso2/identity-apps/commit/76b3eba9bc9b53a3a9ab5b699ddf25c87da8e30b), [`da7b19acf5`](https://github.com/wso2/identity-apps/commit/da7b19acf5cc5b926ddfcf02b1c2e6af55a25838), [`94b6c88a84`](https://github.com/wso2/identity-apps/commit/94b6c88a8486fd2e450bb5ce2f0f25a7e34a9316), [`2c11ff7422`](https://github.com/wso2/identity-apps/commit/2c11ff74226d8787462fa83049a488efed80017c)]:
  - @wso2is/i18n@2.1.12
  - @wso2is/features@2.15.0
  - @wso2is/theme@2.0.73
  - @wso2is/access-control@3.0.1
  - @wso2is/react-components@2.1.18

## 2.5.15

### Patch Changes

- Updated dependencies [[`d995f0752e`](https://github.com/wso2/identity-apps/commit/d995f0752e48cf204c9e7bbb5eccf75caeb97d94)]:
  - @wso2is/features@2.14.27

## 2.5.14

### Patch Changes

- Updated dependencies [[`f21d0c7f14`](https://github.com/wso2/identity-apps/commit/f21d0c7f14fcdcfed978546da56cbe8f504a3198)]:
  - @wso2is/features@2.14.26

## 2.5.13

### Patch Changes

- Updated dependencies [[`1c8757adf6`](https://github.com/wso2/identity-apps/commit/1c8757adf6539b13621c656bb91ab7d8f56e0494)]:
  - @wso2is/theme@2.0.72
  - @wso2is/features@2.14.25
  - @wso2is/react-components@2.1.17

## 2.5.12

### Patch Changes

- Updated dependencies [[`21d83bc92f`](https://github.com/wso2/identity-apps/commit/21d83bc92fc8ffae606aabd2398bc68c0ba3c60d), [`6a2e4407e3`](https://github.com/wso2/identity-apps/commit/6a2e4407e3d62f9998ff531534d81353bf39f782)]:
  - @wso2is/features@2.14.24

## 2.5.11

### Patch Changes

- Updated dependencies [[`343cb2a59a`](https://github.com/wso2/identity-apps/commit/343cb2a59a9b2190ab35c28aa311999070a38360)]:
  - @wso2is/features@2.14.23

## 2.5.10

### Patch Changes

- [#5901](https://github.com/wso2/identity-apps/pull/5901) [`bf827ef676`](https://github.com/wso2/identity-apps/commit/bf827ef6760c36c86caa38677e03214d38ebcc50) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Refactor access control methods to use React hooks

- Updated dependencies [[`bf827ef676`](https://github.com/wso2/identity-apps/commit/bf827ef6760c36c86caa38677e03214d38ebcc50)]:
  - @wso2is/access-control@3.0.0
  - @wso2is/core@2.0.41
  - @wso2is/features@2.14.22
  - @wso2is/forms@2.0.31
  - @wso2is/i18n@2.1.11
  - @wso2is/react-components@2.1.16
  - @wso2is/validation@2.0.4

## 2.5.9

### Patch Changes

- Updated dependencies [[`1586b3777b`](https://github.com/wso2/identity-apps/commit/1586b3777b3591bc2c81a9401c19eb232ea31372), [`012424a0bb`](https://github.com/wso2/identity-apps/commit/012424a0bbfe3f8c2625a1e15689d0452bdecee8)]:
  - @wso2is/core@2.0.40
  - @wso2is/features@2.14.21
  - @wso2is/access-control@2.0.25
  - @wso2is/forms@2.0.30
  - @wso2is/i18n@2.1.10
  - @wso2is/react-components@2.1.15

## 2.5.8

### Patch Changes

- Updated dependencies [[`b200392022`](https://github.com/wso2/identity-apps/commit/b200392022cf0644c9f85239e89e62313c0f901c), [`033a193622`](https://github.com/wso2/identity-apps/commit/033a193622835b690531b540d152384a4623df38), [`8261a2cc41`](https://github.com/wso2/identity-apps/commit/8261a2cc411b6ce0838943309cadb35ed4339943)]:
  - @wso2is/features@2.14.20
  - @wso2is/i18n@2.1.9

## 2.5.7

### Patch Changes

- Updated dependencies [[`e882bc3fdd`](https://github.com/wso2/identity-apps/commit/e882bc3fdd1ffdc9e632ea089feb621f5a899ffe)]:
  - @wso2is/features@2.14.19

## 2.5.6

### Patch Changes

- Updated dependencies [[`9a07d86e9f`](https://github.com/wso2/identity-apps/commit/9a07d86e9fafac1464c19334c42d7f728be0973e), [`51195d6ce3`](https://github.com/wso2/identity-apps/commit/51195d6ce333635e769886e1fd1f8b90d4cab7b1), [`1fdd9be566`](https://github.com/wso2/identity-apps/commit/1fdd9be566b110a7cb7aa053a5433ca13043cd4d)]:
  - @wso2is/core@2.0.39
  - @wso2is/features@2.14.18
  - @wso2is/access-control@2.0.24
  - @wso2is/forms@2.0.29
  - @wso2is/i18n@2.1.8
  - @wso2is/react-components@2.1.14

## 2.5.5

### Patch Changes

- Updated dependencies [[`270b764db7`](https://github.com/wso2/identity-apps/commit/270b764db773f6c8e7ab06302718a1583bdb4505)]:
  - @wso2is/features@2.14.17

## 2.5.4

### Patch Changes

- Updated dependencies [[`06a65cb60a`](https://github.com/wso2/identity-apps/commit/06a65cb60a6e37df9ea3fdf80701cbbf1da0889e), [`dba852ecf6`](https://github.com/wso2/identity-apps/commit/dba852ecf6d93e244241d92815fc5704631d1740), [`cf1bddc178`](https://github.com/wso2/identity-apps/commit/cf1bddc1786dfcf1adee367ca13a3979b2e385cf)]:
  - @wso2is/features@2.14.16

## 2.5.3

### Patch Changes

- Updated dependencies [[`2b039954fb`](https://github.com/wso2/identity-apps/commit/2b039954fb439d06fd461bb674d25eb9a40f1897)]:
  - @wso2is/features@2.14.15

## 2.5.2

### Patch Changes

- Updated dependencies [[`eeba472d82`](https://github.com/wso2/identity-apps/commit/eeba472d82895a23a382095dc92d2d71234c3d48)]:
  - @wso2is/features@2.14.14

## 2.5.1

### Patch Changes

- [#5929](https://github.com/wso2/identity-apps/pull/5929) [`4d2f511ab9`](https://github.com/wso2/identity-apps/commit/4d2f511ab9cc213e1196d75e162b9e46cfa55e7d) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Fix roles routing issue

- Updated dependencies [[`4d2f511ab9`](https://github.com/wso2/identity-apps/commit/4d2f511ab9cc213e1196d75e162b9e46cfa55e7d)]:
  - @wso2is/features@2.14.13

## 2.5.0

### Minor Changes

- [#5915](https://github.com/wso2/identity-apps/pull/5915) [`8645d13505`](https://github.com/wso2/identity-apps/commit/8645d13505fa1582f65b7236a6f6dedfe7ba145a) Thanks [@thiva-k](https://github.com/thiva-k)! - Remove modules/common reference from myaccount and add @wso2is/features as dependency

### Patch Changes

- [#5878](https://github.com/wso2/identity-apps/pull/5878) [`4dcf6d1912`](https://github.com/wso2/identity-apps/commit/4dcf6d1912bd083afeecc63907de4daef4d1cfb5) Thanks [@brionmario](https://github.com/brionmario)! - Clean up and separate out the legacy onSignIn hook in Console

- Updated dependencies [[`4dcf6d1912`](https://github.com/wso2/identity-apps/commit/4dcf6d1912bd083afeecc63907de4daef4d1cfb5), [`e1ed20a208`](https://github.com/wso2/identity-apps/commit/e1ed20a208dab287ba6b9314aef4eb835c0651fe)]:
  - @wso2is/features@2.14.11

## 2.4.11

### Patch Changes

- [#5894](https://github.com/wso2/identity-apps/pull/5894) [`616887f5f8`](https://github.com/wso2/identity-apps/commit/616887f5f8450f86c42a98a3d5d373e20d3f5810) Thanks [@savindi7](https://github.com/savindi7)! - Add branding to Identifier in Login and Password Recovery.

- Updated dependencies [[`616887f5f8`](https://github.com/wso2/identity-apps/commit/616887f5f8450f86c42a98a3d5d373e20d3f5810)]:
  - @wso2is/i18n@2.1.7

## 2.4.10

### Patch Changes

- [#5847](https://github.com/wso2/identity-apps/pull/5847) [`92c327a9ef`](https://github.com/wso2/identity-apps/commit/92c327a9ef7b584f7f105790f1ec389f2d62a39d) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Enable configurability for SCIM custom schema URI

- Updated dependencies [[`92c327a9ef`](https://github.com/wso2/identity-apps/commit/92c327a9ef7b584f7f105790f1ec389f2d62a39d)]:
  - @wso2is/core@2.0.38
  - @wso2is/access-control@2.0.23
  - @wso2is/forms@2.0.28
  - @wso2is/i18n@2.1.6
  - @wso2is/react-components@2.1.13

## 2.4.9

### Patch Changes

- [#5835](https://github.com/wso2/identity-apps/pull/5835) [`48d274b6b2`](https://github.com/wso2/identity-apps/commit/48d274b6b25895fe3254dc392f0b722dbc4caa74) Thanks [@VivekVinushanth](https://github.com/VivekVinushanth)! - Improve audit log ux

- Updated dependencies [[`48d274b6b2`](https://github.com/wso2/identity-apps/commit/48d274b6b25895fe3254dc392f0b722dbc4caa74)]:
  - @wso2is/react-components@2.1.12
  - @wso2is/theme@2.0.71
  - @wso2is/access-control@2.0.22

## 2.4.8

### Patch Changes

- [#5816](https://github.com/wso2/identity-apps/pull/5816) [`fd82055601`](https://github.com/wso2/identity-apps/commit/fd820556010c0f240bd695f0764bbe70b220d01c) Thanks [@Yasasr1](https://github.com/Yasasr1)! - Make secondary attribute dropdown in trusted token issuer advanced tab clearable

- Updated dependencies [[`fd82055601`](https://github.com/wso2/identity-apps/commit/fd820556010c0f240bd695f0764bbe70b220d01c)]:
  - @wso2is/i18n@2.1.5

## 2.4.7

### Patch Changes

- [#5773](https://github.com/wso2/identity-apps/pull/5773) [`a3a24504a9`](https://github.com/wso2/identity-apps/commit/a3a24504a969bb8d9a1fce5c77025cb6ecbaf2b6) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Add i18n text for sms otp first factor template card

- Updated dependencies [[`a3a24504a9`](https://github.com/wso2/identity-apps/commit/a3a24504a969bb8d9a1fce5c77025cb6ecbaf2b6)]:
  - @wso2is/i18n@2.1.4

## 2.4.6

### Patch Changes

- [#5775](https://github.com/wso2/identity-apps/pull/5775) [`ba15b1c3f2`](https://github.com/wso2/identity-apps/commit/ba15b1c3f2559394df61daf5ad9ded981f1c2059) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Temporarily disable extension scripts in console and myaccount

## 2.4.5

### Patch Changes

- [#5758](https://github.com/wso2/identity-apps/pull/5758) [`12e1dfa241`](https://github.com/wso2/identity-apps/commit/12e1dfa241b48900b03169cd970bcb22ea0c4584) Thanks [@dasuni-30](https://github.com/dasuni-30)! - Add changeset

* [#5758](https://github.com/wso2/identity-apps/pull/5758) [`2381bd93b8`](https://github.com/wso2/identity-apps/commit/2381bd93b883b2e491419d298796fbc35d4e7990) Thanks [@dasuni-30](https://github.com/dasuni-30)! - Fix the responsiveness issues in the info card

* Updated dependencies [[`12e1dfa241`](https://github.com/wso2/identity-apps/commit/12e1dfa241b48900b03169cd970bcb22ea0c4584), [`2381bd93b8`](https://github.com/wso2/identity-apps/commit/2381bd93b883b2e491419d298796fbc35d4e7990)]:
  - @wso2is/theme@2.0.70
  - @wso2is/react-components@2.1.11
  - @wso2is/forms@2.0.27

## 2.4.4

### Patch Changes

- [#5225](https://github.com/wso2/identity-apps/pull/5225) [`1f95aa54bd`](https://github.com/wso2/identity-apps/commit/1f95aa54bd2cdac214ad8d02767a0ff4c1966786) Thanks [@lashinijay](https://github.com/lashinijay)! - UI implementations required to onbaord iProov authenticator.

- Updated dependencies [[`1f95aa54bd`](https://github.com/wso2/identity-apps/commit/1f95aa54bd2cdac214ad8d02767a0ff4c1966786)]:
  - @wso2is/theme@2.0.69
  - @wso2is/i18n@2.1.3

## 2.4.3

### Patch Changes

- [#5743](https://github.com/wso2/identity-apps/pull/5743) [`d1bf5e8dc5`](https://github.com/wso2/identity-apps/commit/d1bf5e8dc5a34ede24f9799c23429a8861908eb3) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Fix linked accounts associated federated IdP logos not being shown in myaccount

## 2.4.2

### Patch Changes

- [#5674](https://github.com/wso2/identity-apps/pull/5674) [`193566482e`](https://github.com/wso2/identity-apps/commit/193566482eb74fdfa5a793ce046c3974a0a18caa) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Remove unwanted assets from theme

- Updated dependencies [[`adb6c24caa`](https://github.com/wso2/identity-apps/commit/adb6c24caa4b95d265808170d566f1e399cbcb4d), [`193566482e`](https://github.com/wso2/identity-apps/commit/193566482eb74fdfa5a793ce046c3974a0a18caa)]:
  - @wso2is/i18n@2.1.1
  - @wso2is/theme@2.0.68

## 2.4.1

### Patch Changes

- [#5721](https://github.com/wso2/identity-apps/pull/5721) [`e58b366693`](https://github.com/wso2/identity-apps/commit/e58b3666931dac0ef802aa00657c71ff2593d6cd) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Add missing i18n content

## 2.4.0

### Minor Changes

- [#5645](https://github.com/wso2/identity-apps/pull/5645) [`f0a1b1953e`](https://github.com/wso2/identity-apps/commit/f0a1b1953e5351d9b5aaa42aba99168e63f46682) Thanks [@thiva-k](https://github.com/thiva-k)! - Remove fr-FR and si-LK translations for console application

### Patch Changes

- [#5673](https://github.com/wso2/identity-apps/pull/5673) [`94ff2d352c`](https://github.com/wso2/identity-apps/commit/94ff2d352cdaf90f3f3bed6ef2321f73b68aa4fc) Thanks [@jathushan-r](https://github.com/jathushan-r)! - Modify application namespaces in i18n modules

* [#5709](https://github.com/wso2/identity-apps/pull/5709) [`7eb2a141e5`](https://github.com/wso2/identity-apps/commit/7eb2a141e521755331c725fc800c4c050fb9a8fd) Thanks [@dasuni-30](https://github.com/dasuni-30)! - Fix content overlapping issue in my account

* Updated dependencies [[`f0a1b1953e`](https://github.com/wso2/identity-apps/commit/f0a1b1953e5351d9b5aaa42aba99168e63f46682), [`94ff2d352c`](https://github.com/wso2/identity-apps/commit/94ff2d352cdaf90f3f3bed6ef2321f73b68aa4fc)]:
  - @wso2is/i18n@2.1.0

## 2.3.45

### Patch Changes

- [#5695](https://github.com/wso2/identity-apps/pull/5695) [`e69c015e67`](https://github.com/wso2/identity-apps/commit/e69c015e67e481082573b4e02e54a73280f4d1eb) Thanks [@jathushan-r](https://github.com/jathushan-r)! - modified wsFederationsConfig namespaces in i18n modules

* [#5665](https://github.com/wso2/identity-apps/pull/5665) [`f61777b45a`](https://github.com/wso2/identity-apps/commit/f61777b45a3990e54ae96d9c66ae18d94cccacbd) Thanks [@jathushan-r](https://github.com/jathushan-r)! - modified helpPanel namespaces in i18n modules

- [#5669](https://github.com/wso2/identity-apps/pull/5669) [`c8ebea2196`](https://github.com/wso2/identity-apps/commit/c8ebea21968102a4e7003a7dba5550a82943cfe5) Thanks [@jathushan-r](https://github.com/jathushan-r)! - modified idvp namespaces in i18n modules

* [#5684](https://github.com/wso2/identity-apps/pull/5684) [`a3ed68c805`](https://github.com/wso2/identity-apps/commit/a3ed68c8054f6608ea3958576a995492a0b025a3) Thanks [@jathushan-r](https://github.com/jathushan-r)! - modified placeholders namespaces in i18n modules

- [#5690](https://github.com/wso2/identity-apps/pull/5690) [`508219110c`](https://github.com/wso2/identity-apps/commit/508219110c7f6843dc779180ab3bd6dafb2d856d) Thanks [@jathushan-r](https://github.com/jathushan-r)! - modified saml2configs namespaces in i18n modules

* [#5668](https://github.com/wso2/identity-apps/pull/5668) [`2b4f99be20`](https://github.com/wso2/identity-apps/commit/2b4f99be20bbe669d3f5fd132155649ec3ae1ac1) Thanks [@jathushan-r](https://github.com/jathushan-r)! - modified idp namespaces in i18n modules

- [#5662](https://github.com/wso2/identity-apps/pull/5662) [`5fd92df3ff`](https://github.com/wso2/identity-apps/commit/5fd92df3ff2688c9b5af02e2fa3a420cda85d5c3) Thanks [@jathushan-r](https://github.com/jathushan-r)! - Modify authenticationProvider namespaces in i18n modules

* [#5694](https://github.com/wso2/identity-apps/pull/5694) [`7263a458b1`](https://github.com/wso2/identity-apps/commit/7263a458b1f36eeb340669580eac64adc175f179) Thanks [@jathushan-r](https://github.com/jathushan-r)! - modified sessionmanagement namespaces in i18n modules

- [#5682](https://github.com/wso2/identity-apps/pull/5682) [`faff2b22df`](https://github.com/wso2/identity-apps/commit/faff2b22dfb851944201b8db27ce4e8386bbf160) Thanks [@jathushan-r](https://github.com/jathushan-r)! - modified pages namespaces in i18n modules

* [#5678](https://github.com/wso2/identity-apps/pull/5678) [`7fb7170e3e`](https://github.com/wso2/identity-apps/commit/7fb7170e3e8c161417c7aa85afff9a5dd630648e) Thanks [@jathushan-r](https://github.com/jathushan-r)! - modified notifications namespaces in i18n modules

- [#5670](https://github.com/wso2/identity-apps/pull/5670) [`db353e0642`](https://github.com/wso2/identity-apps/commit/db353e06422205558b849a9c5a1bf407fb3d6917) Thanks [@jathushan-r](https://github.com/jathushan-r)! - modified templates namespaces in i18n modules

* [#5664](https://github.com/wso2/identity-apps/pull/5664) [`58ddc8cc0e`](https://github.com/wso2/identity-apps/commit/58ddc8cc0e2c17173d5ec46989d709c33ddab503) Thanks [@jathushan-r](https://github.com/jathushan-r)! - Modify suborganizations namespaces in i18n modules

* Updated dependencies [[`e69c015e67`](https://github.com/wso2/identity-apps/commit/e69c015e67e481082573b4e02e54a73280f4d1eb), [`f61777b45a`](https://github.com/wso2/identity-apps/commit/f61777b45a3990e54ae96d9c66ae18d94cccacbd), [`c8ebea2196`](https://github.com/wso2/identity-apps/commit/c8ebea21968102a4e7003a7dba5550a82943cfe5), [`a3ed68c805`](https://github.com/wso2/identity-apps/commit/a3ed68c8054f6608ea3958576a995492a0b025a3), [`508219110c`](https://github.com/wso2/identity-apps/commit/508219110c7f6843dc779180ab3bd6dafb2d856d), [`2b4f99be20`](https://github.com/wso2/identity-apps/commit/2b4f99be20bbe669d3f5fd132155649ec3ae1ac1), [`5fd92df3ff`](https://github.com/wso2/identity-apps/commit/5fd92df3ff2688c9b5af02e2fa3a420cda85d5c3), [`7263a458b1`](https://github.com/wso2/identity-apps/commit/7263a458b1f36eeb340669580eac64adc175f179), [`faff2b22df`](https://github.com/wso2/identity-apps/commit/faff2b22dfb851944201b8db27ce4e8386bbf160), [`7fb7170e3e`](https://github.com/wso2/identity-apps/commit/7fb7170e3e8c161417c7aa85afff9a5dd630648e), [`db353e0642`](https://github.com/wso2/identity-apps/commit/db353e06422205558b849a9c5a1bf407fb3d6917), [`58ddc8cc0e`](https://github.com/wso2/identity-apps/commit/58ddc8cc0e2c17173d5ec46989d709c33ddab503)]:
  - @wso2is/i18n@2.0.132

## 2.3.44

### Patch Changes

- [#5701](https://github.com/wso2/identity-apps/pull/5701) [`85ea8bc934`](https://github.com/wso2/identity-apps/commit/85ea8bc9347fe899be2203d214082f1164b66b98) Thanks [@jathushan-r](https://github.com/jathushan-r)! - Modified common in i18n modules namespaces

- Updated dependencies [[`85ea8bc934`](https://github.com/wso2/identity-apps/commit/85ea8bc9347fe899be2203d214082f1164b66b98)]:
  - @wso2is/i18n@2.0.131

## 2.3.43

### Patch Changes

- [#5650](https://github.com/wso2/identity-apps/pull/5650) [`191f5f3588`](https://github.com/wso2/identity-apps/commit/191f5f3588f540bcda403aea8b8669fd4b618682) Thanks [@dasuni-30](https://github.com/dasuni-30)! - Fix my account logout url issue

* [#5626](https://github.com/wso2/identity-apps/pull/5626) [`17be9fce9c`](https://github.com/wso2/identity-apps/commit/17be9fce9ce703a35c50c0119e9486c8b47995b0) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Fix issue with bot detection and firefox browsers

* Updated dependencies [[`17be9fce9c`](https://github.com/wso2/identity-apps/commit/17be9fce9ce703a35c50c0119e9486c8b47995b0)]:
  - @wso2is/forms@2.0.26

## 2.3.42

### Patch Changes

- [#5640](https://github.com/wso2/identity-apps/pull/5640) [`e226fb015d`](https://github.com/wso2/identity-apps/commit/e226fb015df7530769c15e56d600fac98fdc8dde) Thanks [@dasuni-30](https://github.com/dasuni-30)! - Fix my account logout issue

## 2.3.41

### Patch Changes

- [#5611](https://github.com/wso2/identity-apps/pull/5611) [`b101792fc4`](https://github.com/wso2/identity-apps/commit/b101792fc43b6468c5a893397658d239f28739d0) Thanks [@Achintha444](https://github.com/Achintha444)! - [improvement] improve URL validation in branding and move HTML text sanitization to `core`

* [#5560](https://github.com/wso2/identity-apps/pull/5560) [`4b6e6194e3`](https://github.com/wso2/identity-apps/commit/4b6e6194e3ce8bad6e1601349a72bdeafa4c268b) Thanks [@dasuni-30](https://github.com/dasuni-30)! - Fix logout issue in tenanted myaccount

* Updated dependencies [[`b101792fc4`](https://github.com/wso2/identity-apps/commit/b101792fc43b6468c5a893397658d239f28739d0)]:
  - @wso2is/react-components@2.1.10
  - @wso2is/access-control@2.0.21
  - @wso2is/forms@2.0.25
  - @wso2is/core@2.0.37
  - @wso2is/i18n@2.0.130

## 2.3.40

### Patch Changes

- [#5537](https://github.com/wso2/identity-apps/pull/5537) [`80e65dcd30`](https://github.com/wso2/identity-apps/commit/80e65dcd302c9eff72f3b8af8ebb53c167040411) Thanks [@Achintha444](https://github.com/Achintha444)! - [improvement] change the text "Password reset success" to "Email Confirmation Sent"

- Updated dependencies [[`80e65dcd30`](https://github.com/wso2/identity-apps/commit/80e65dcd302c9eff72f3b8af8ebb53c167040411)]:
  - @wso2is/i18n@2.0.129

## 2.3.39

### Patch Changes

- [#5621](https://github.com/wso2/identity-apps/pull/5621) [`e893389d32`](https://github.com/wso2/identity-apps/commit/e893389d32def59e0cdf4f851c5aefc20d756b86) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Bump i18n version

- Updated dependencies [[`56ea2ff27a`](https://github.com/wso2/identity-apps/commit/56ea2ff27a91b919a6717e44089440415b61abc4)]:
  - @wso2is/i18n@2.0.128

## 2.3.38

### Patch Changes

- [#5604](https://github.com/wso2/identity-apps/pull/5604) [`e362dba2a0`](https://github.com/wso2/identity-apps/commit/e362dba2a00f72b8dde2c10378098fff34309353) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Make extension scripts load deferred in console and myaccount

## 2.3.37

### Patch Changes

- [#5579](https://github.com/wso2/identity-apps/pull/5579) [`48281a7045`](https://github.com/wso2/identity-apps/commit/48281a7045878a4010487c5bb078276e697fe7f2) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Remove unwanted curly braces

## 2.3.36

### Patch Changes

- [#5577](https://github.com/wso2/identity-apps/pull/5577) [`3e7598151d`](https://github.com/wso2/identity-apps/commit/3e7598151d4ffcd7826b8c8e26f7f705ba18f148) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Add sub-org level validation rules

## 2.3.35

### Patch Changes

- [#5546](https://github.com/wso2/identity-apps/pull/5546) [`593bfb1b81`](https://github.com/wso2/identity-apps/commit/593bfb1b816e0210fb631efc3edd4542f6568df3) Thanks [@Shalindri](https://github.com/Shalindri)! - Add validation for user store input fields

* [#5556](https://github.com/wso2/identity-apps/pull/5556) [`156b149fea`](https://github.com/wso2/identity-apps/commit/156b149fea83b93c6981a034bb1308c4b259b0e6) Thanks [@savindi7](https://github.com/savindi7)! - Update content related to Authorize API Resource modal and empty illustration.

* Updated dependencies [[`593bfb1b81`](https://github.com/wso2/identity-apps/commit/593bfb1b816e0210fb631efc3edd4542f6568df3)]:
  - @wso2is/i18n@2.0.127

## 2.3.34

### Patch Changes

- [#5553](https://github.com/wso2/identity-apps/pull/5553) [`95a73bfa92`](https://github.com/wso2/identity-apps/commit/95a73bfa92564f82763ce9b9e0965202639a4ef9) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Handle users without a local account

## 2.3.33

### Patch Changes

- [#5542](https://github.com/wso2/identity-apps/pull/5542) [`f423ee0d5d`](https://github.com/wso2/identity-apps/commit/f423ee0d5d82818e079af6a5cc5ec2d761151685) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Fix alignment issues in the permission selection dropdown

* [#5540](https://github.com/wso2/identity-apps/pull/5540) [`2450476542`](https://github.com/wso2/identity-apps/commit/24504765423f58bf611721b05799bdb2eb38308d) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Fix the issues in user's danger section and user table actions

- [#5543](https://github.com/wso2/identity-apps/pull/5543) [`c442b2fd0f`](https://github.com/wso2/identity-apps/commit/c442b2fd0ffa18e3f4d641387d42dadd5eb29721) Thanks [@brionmario](https://github.com/brionmario)! - Fix the visual editor update button

- Updated dependencies [[`f423ee0d5d`](https://github.com/wso2/identity-apps/commit/f423ee0d5d82818e079af6a5cc5ec2d761151685), [`2450476542`](https://github.com/wso2/identity-apps/commit/24504765423f58bf611721b05799bdb2eb38308d), [`c442b2fd0f`](https://github.com/wso2/identity-apps/commit/c442b2fd0ffa18e3f4d641387d42dadd5eb29721)]:
  - @wso2is/theme@2.0.67
  - @wso2is/react-components@2.1.9
  - @wso2is/access-control@2.0.20
  - @wso2is/core@2.0.36
  - @wso2is/forms@2.0.24
  - @wso2is/i18n@2.0.126

## 2.3.32

### Patch Changes

- [#5524](https://github.com/wso2/identity-apps/pull/5524) [`d39283c8f0`](https://github.com/wso2/identity-apps/commit/d39283c8f0e684931e6393cba53f606e59b927ce) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Add a note explaining the consequences of switching from sharing an app with all orgs to sharing an app with selected orgs

* [#5521](https://github.com/wso2/identity-apps/pull/5521) [`dee6342be9`](https://github.com/wso2/identity-apps/commit/dee6342be98f63a7612cb122a6043fd1cb895ced) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Address text changes in the Connections role mapping UI

* Updated dependencies [[`d39283c8f0`](https://github.com/wso2/identity-apps/commit/d39283c8f0e684931e6393cba53f606e59b927ce), [`dee6342be9`](https://github.com/wso2/identity-apps/commit/dee6342be98f63a7612cb122a6043fd1cb895ced)]:
  - @wso2is/i18n@2.0.125

## 2.3.31

### Patch Changes

- [#5515](https://github.com/wso2/identity-apps/pull/5515) [`a252735e1f`](https://github.com/wso2/identity-apps/commit/a252735e1f206c2c47e0d5d0011381e793cc83f4) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Fix UX issues related to role attributes in connections

- Updated dependencies [[`a252735e1f`](https://github.com/wso2/identity-apps/commit/a252735e1f206c2c47e0d5d0011381e793cc83f4)]:
  - @wso2is/i18n@2.0.124

## 2.3.30

### Patch Changes

- [#5512](https://github.com/wso2/identity-apps/pull/5512) [`e2e8dda0f2`](https://github.com/wso2/identity-apps/commit/e2e8dda0f2ffb9633477ee69aad6defa1047efbd) Thanks [@savindi7](https://github.com/savindi7)! - Update passkey icon.

* [#5511](https://github.com/wso2/identity-apps/pull/5511) [`101b8e535e`](https://github.com/wso2/identity-apps/commit/101b8e535e67354cb3bbb5c88f3b9d3633d596a4) Thanks [@NipuniBhagya](https://github.com/NipuniBhagya)! - Improve the messaging of the group attribute dropdown in connections

* Updated dependencies [[`e2e8dda0f2`](https://github.com/wso2/identity-apps/commit/e2e8dda0f2ffb9633477ee69aad6defa1047efbd), [`101b8e535e`](https://github.com/wso2/identity-apps/commit/101b8e535e67354cb3bbb5c88f3b9d3633d596a4)]:
  - @wso2is/theme@2.0.65
  - @wso2is/i18n@2.0.123

## 2.3.29

### Patch Changes

- [#5498](https://github.com/wso2/identity-apps/pull/5498) [`900d253e7e`](https://github.com/wso2/identity-apps/commit/900d253e7e15fb74ee6d149ff19bb87e88c835e7) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Unify the trusted token issuer text content

- Updated dependencies [[`900d253e7e`](https://github.com/wso2/identity-apps/commit/900d253e7e15fb74ee6d149ff19bb87e88c835e7)]:
  - @wso2is/i18n@2.0.122

## 2.3.28

### Patch Changes

- [#5494](https://github.com/wso2/identity-apps/pull/5494) [`3377084214`](https://github.com/wso2/identity-apps/commit/33770842141e8177d3e17be382256d3ab647be51) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Bump i18n module version

- Updated dependencies [[`3377084214`](https://github.com/wso2/identity-apps/commit/33770842141e8177d3e17be382256d3ab647be51)]:
  - @wso2is/i18n@2.0.121

## 2.3.27

### Patch Changes

- [#5485](https://github.com/wso2/identity-apps/pull/5485) [`9589f58413`](https://github.com/wso2/identity-apps/commit/9589f58413652c2a61ca908659599cbfa66d1f81) Thanks [@savindi7](https://github.com/savindi7)! - Update Connection icons.

- Updated dependencies [[`9589f58413`](https://github.com/wso2/identity-apps/commit/9589f58413652c2a61ca908659599cbfa66d1f81)]:
  - @wso2is/react-components@2.1.8
  - @wso2is/theme@2.0.64
  - @wso2is/forms@2.0.23

## 2.3.26

### Patch Changes

- [#5488](https://github.com/wso2/identity-apps/pull/5488) [`65c62b577a`](https://github.com/wso2/identity-apps/commit/65c62b577add1783fd28c606c78a949aa2647250) Thanks [@NipuniBhagya](https://github.com/NipuniBhagya)! - Fix overflow issue in workflow approvals

- Updated dependencies [[`65c62b577a`](https://github.com/wso2/identity-apps/commit/65c62b577add1783fd28c606c78a949aa2647250)]:
  - @wso2is/react-components@2.1.7
  - @wso2is/forms@2.0.22
  - @wso2is/theme@2.0.63

## 2.3.25

### Patch Changes

- [#5483](https://github.com/wso2/identity-apps/pull/5483) [`2575c34693`](https://github.com/wso2/identity-apps/commit/2575c34693943f56dbe824f69ac2f7ba715bd721) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Fix grouping in dynamic governance connectors

- Updated dependencies [[`2575c34693`](https://github.com/wso2/identity-apps/commit/2575c34693943f56dbe824f69ac2f7ba715bd721)]:
  - @wso2is/i18n@2.0.120

## 2.3.24

### Patch Changes

- [#5467](https://github.com/wso2/identity-apps/pull/5467) [`09d63db07d`](https://github.com/wso2/identity-apps/commit/09d63db07dabf8f9eb531834bf67904d7d5bba11) Thanks [@NipuniBhagya](https://github.com/NipuniBhagya)! - Add support to show group attribute in conntections attributes tab

- Updated dependencies [[`09d63db07d`](https://github.com/wso2/identity-apps/commit/09d63db07dabf8f9eb531834bf67904d7d5bba11)]:
  - @wso2is/i18n@2.0.119

## 2.3.23

### Patch Changes

- [#5470](https://github.com/wso2/identity-apps/pull/5470) [`f58ad94c02`](https://github.com/wso2/identity-apps/commit/f58ad94c02ba67759480812d52e6cecc9bd3bc95) Thanks [@brionmario](https://github.com/brionmario)! - Stop minifying public assets

- Updated dependencies [[`f58ad94c02`](https://github.com/wso2/identity-apps/commit/f58ad94c02ba67759480812d52e6cecc9bd3bc95)]:
  - @wso2is/react-components@2.1.6
  - @wso2is/forms@2.0.21

## 2.3.22

### Patch Changes

- [#5471](https://github.com/wso2/identity-apps/pull/5471) [`a403c37202`](https://github.com/wso2/identity-apps/commit/a403c372020862d14438a24de3ddfa9fc3df2de6) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Fix for the SCIM attribute URI issue

## 2.3.21

### Patch Changes

- [#5466](https://github.com/wso2/identity-apps/pull/5466) [`9344aa01a5`](https://github.com/wso2/identity-apps/commit/9344aa01a5d5b296f65b50d41e06c83b76218af9) Thanks [@brionmario](https://github.com/brionmario)! - Add JavaScript & CSS extension points for Console & My Account

## 2.3.20

### Patch Changes

- [#5455](https://github.com/wso2/identity-apps/pull/5455) [`d57abf987f`](https://github.com/wso2/identity-apps/commit/d57abf987f8752ee33c964b20e38ba52c6d4fd76) Thanks [@dasuni-30](https://github.com/dasuni-30)! - Add info message to the SMS Provider

* [#5447](https://github.com/wso2/identity-apps/pull/5447) [`cc77f90975`](https://github.com/wso2/identity-apps/commit/cc77f909754080d55ae375f74b29c6387df24298) Thanks [@savindi7](https://github.com/savindi7)! - Update content and validations in Ask password configs

* Updated dependencies [[`d57abf987f`](https://github.com/wso2/identity-apps/commit/d57abf987f8752ee33c964b20e38ba52c6d4fd76), [`cc77f90975`](https://github.com/wso2/identity-apps/commit/cc77f909754080d55ae375f74b29c6387df24298)]:
  - @wso2is/i18n@2.0.118

## 2.3.19

### Patch Changes

- [#5454](https://github.com/wso2/identity-apps/pull/5454) [`b6c27667fc`](https://github.com/wso2/identity-apps/commit/b6c27667fc6e1984184b2d756918f0185a7825bf) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Add support to conditionally enable downtime banner

* [#5448](https://github.com/wso2/identity-apps/pull/5448) [`53a104f778`](https://github.com/wso2/identity-apps/commit/53a104f77830e39f1717b079b40bcba860fd1209) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Update hasRequiredScopes method to cater organization level UI scopes

* Updated dependencies [[`b6c27667fc`](https://github.com/wso2/identity-apps/commit/b6c27667fc6e1984184b2d756918f0185a7825bf), [`53a104f778`](https://github.com/wso2/identity-apps/commit/53a104f77830e39f1717b079b40bcba860fd1209)]:
  - @wso2is/theme@2.0.62
  - @wso2is/react-components@2.1.5
  - @wso2is/core@2.0.35
  - @wso2is/access-control@2.0.19
  - @wso2is/forms@2.0.20
  - @wso2is/i18n@2.0.117

## 2.3.18

### Patch Changes

- [#5438](https://github.com/wso2/identity-apps/pull/5438) [`c8df38c747`](https://github.com/wso2/identity-apps/commit/c8df38c747c0b802c733639642f21367279fd5c4) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Fix subject attribute issue in OIDC applications

* [#5445](https://github.com/wso2/identity-apps/pull/5445) [`2716489838`](https://github.com/wso2/identity-apps/commit/2716489838478b4092beec1201fb936a8b4042ee) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Bump common module

* Updated dependencies [[`c8df38c747`](https://github.com/wso2/identity-apps/commit/c8df38c747c0b802c733639642f21367279fd5c4)]:
  - @wso2is/i18n@2.0.116

## 2.3.17

### Patch Changes

- [#5432](https://github.com/wso2/identity-apps/pull/5432) [`0f81fbe7f3`](https://github.com/wso2/identity-apps/commit/0f81fbe7f39a6f787867a281ab6b50f45ab0b57f) Thanks [@ChanikaRuchini](https://github.com/ChanikaRuchini)! - Replace Roles dropdown with Groups in parent user invite flow

* [#5437](https://github.com/wso2/identity-apps/pull/5437) [`7a0f6170fc`](https://github.com/wso2/identity-apps/commit/7a0f6170fcd14b07fb52fa980332ae956220469e) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Fix search and filter action panel issues

* Updated dependencies [[`0f81fbe7f3`](https://github.com/wso2/identity-apps/commit/0f81fbe7f39a6f787867a281ab6b50f45ab0b57f), [`7a0f6170fc`](https://github.com/wso2/identity-apps/commit/7a0f6170fcd14b07fb52fa980332ae956220469e)]:
  - @wso2is/i18n@2.0.115
  - @wso2is/react-components@2.1.4
  - @wso2is/forms@2.0.19

## 2.3.16

### Patch Changes

- [#5384](https://github.com/wso2/identity-apps/pull/5384) [`70bb714df1`](https://github.com/wso2/identity-apps/commit/70bb714df1684f8df5622028b6adf7a72e262ad3) Thanks [@brionmario](https://github.com/brionmario)! - Rename `Sign-in Method` -> `Login Flow`

- Updated dependencies [[`70bb714df1`](https://github.com/wso2/identity-apps/commit/70bb714df1684f8df5622028b6adf7a72e262ad3)]:
  - @wso2is/i18n@2.0.114
  - @wso2is/core@2.0.34

## 2.3.15

### Patch Changes

- [#5348](https://github.com/wso2/identity-apps/pull/5348) [`ddbab54578`](https://github.com/wso2/identity-apps/commit/ddbab5457853c557cd27e1bdb9af0590a4400ff4) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Bump i18n module

- Updated dependencies [[`ddbab54578`](https://github.com/wso2/identity-apps/commit/ddbab5457853c557cd27e1bdb9af0590a4400ff4)]:
  - @wso2is/i18n@2.0.113

## 2.3.14

### Patch Changes

- [#5423](https://github.com/wso2/identity-apps/pull/5423) [`8549c61efd`](https://github.com/wso2/identity-apps/commit/8549c61efd7c90b808c7927f30fbdfa02e7be23a) Thanks [@Achintha444](https://github.com/Achintha444)! - [improvement] add text customization to the password-reset-success interface

- Updated dependencies [[`8549c61efd`](https://github.com/wso2/identity-apps/commit/8549c61efd7c90b808c7927f30fbdfa02e7be23a)]:
  - @wso2is/i18n@2.0.112
  - @wso2is/theme@2.0.61

## 2.3.13

### Patch Changes

- [#5396](https://github.com/wso2/identity-apps/pull/5396) [`e2b6712595`](https://github.com/wso2/identity-apps/commit/e2b6712595cff0c1d5f4786433b854196aa3c5af) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Add custom protocol application template

- Updated dependencies [[`e2b6712595`](https://github.com/wso2/identity-apps/commit/e2b6712595cff0c1d5f4786433b854196aa3c5af)]:
  - @wso2is/theme@2.0.60
  - @wso2is/i18n@2.0.111
  - @wso2is/core@2.0.33
  - @wso2is/react-components@2.1.3

## 2.3.12

### Patch Changes

- [#5402](https://github.com/wso2/identity-apps/pull/5402) [`dd9f034dca`](https://github.com/wso2/identity-apps/commit/dd9f034dca970f20d9851d7e791de1de81ff3e14) Thanks [@Achintha444](https://github.com/Achintha444)! - Add changeset for recovery text customization

- Updated dependencies [[`dd9f034dca`](https://github.com/wso2/identity-apps/commit/dd9f034dca970f20d9851d7e791de1de81ff3e14)]:
  - @wso2is/i18n@2.0.110

## 2.3.11

### Patch Changes

- [#5394](https://github.com/wso2/identity-apps/pull/5394) [`9135fd0241`](https://github.com/wso2/identity-apps/commit/9135fd024135d72a27bee084371e4e773d50d990) Thanks [@Achintha444](https://github.com/Achintha444)! - Add Recovery UI Text customization to Console

- Updated dependencies [[`9135fd0241`](https://github.com/wso2/identity-apps/commit/9135fd024135d72a27bee084371e4e773d50d990)]:
  - @wso2is/i18n@2.0.109

## 2.3.10

### Patch Changes

- [#5347](https://github.com/wso2/identity-apps/pull/5347) [`cc28be662d`](https://github.com/wso2/identity-apps/commit/cc28be662d01e758f6b7df468b04186759cf2b9e) Thanks [@savindi7](https://github.com/savindi7)! - Improve button text consistency.

- Updated dependencies [[`cc28be662d`](https://github.com/wso2/identity-apps/commit/cc28be662d01e758f6b7df468b04186759cf2b9e)]:
  - @wso2is/i18n@2.0.108

## 2.3.9

### Patch Changes

- [#5337](https://github.com/wso2/identity-apps/pull/5337) [`f34a5e6a7e`](https://github.com/wso2/identity-apps/commit/f34a5e6a7e11103584df5c8ae26274f5ef5e5c8a) Thanks [@dasuni-30](https://github.com/dasuni-30)! - Add support to upload a pkcs12 file

- Updated dependencies [[`f34a5e6a7e`](https://github.com/wso2/identity-apps/commit/f34a5e6a7e11103584df5c8ae26274f5ef5e5c8a)]:
  - @wso2is/react-components@2.1.2
  - @wso2is/forms@2.0.18

## 2.3.8

### Patch Changes

- [#5366](https://github.com/wso2/identity-apps/pull/5366) [`dff169ea0f`](https://github.com/wso2/identity-apps/commit/dff169ea0f295bcba3cd028f3a5a23db1bc8e716) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Fix sub org branding not being applied in myaccount

## 2.3.7

### Patch Changes

- [#5340](https://github.com/wso2/identity-apps/pull/5340) [`4a28cfacc4`](https://github.com/wso2/identity-apps/commit/4a28cfacc4b08409fe12d968c82c22fc69baedc1) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Change customEnterpriseSchema URN in my account

## 2.3.6

### Patch Changes

- [#5343](https://github.com/wso2/identity-apps/pull/5343) [`346c000b2b`](https://github.com/wso2/identity-apps/commit/346c000b2b64bbcbeb0590a3e9baecb6d9f4fbee) Thanks [@hwupathum](https://github.com/hwupathum)! - Framework and oauth version range bump

## 2.3.5

### Patch Changes

- [#5333](https://github.com/wso2/identity-apps/pull/5333) [`8412da0a99`](https://github.com/wso2/identity-apps/commit/8412da0a996f5b3cfe4d9075df8cc5ebb346e93f) Thanks [@savindi7](https://github.com/savindi7)! - Remove organization label in My Account.

* [#5327](https://github.com/wso2/identity-apps/pull/5327) [`4daf62f1b2`](https://github.com/wso2/identity-apps/commit/4daf62f1b20a50affa871e151b753e4b3f0219dc) Thanks [@savindi7](https://github.com/savindi7)! - Fix placeholder text in mapped attributes.

* Updated dependencies [[`4daf62f1b2`](https://github.com/wso2/identity-apps/commit/4daf62f1b20a50affa871e151b753e4b3f0219dc)]:
  - @wso2is/i18n@2.0.107

## 2.3.4

### Patch Changes

- [#5306](https://github.com/wso2/identity-apps/pull/5306) [`e91ba6d123`](https://github.com/wso2/identity-apps/commit/e91ba6d12307d580608ecde1551f9541af426d30) Thanks [@savindi7](https://github.com/savindi7)! - Add validation to user store name.

- Updated dependencies [[`e91ba6d123`](https://github.com/wso2/identity-apps/commit/e91ba6d12307d580608ecde1551f9541af426d30)]:
  - @wso2is/i18n@2.0.106

## 2.3.3

### Patch Changes

- [#5298](https://github.com/wso2/identity-apps/pull/5298) [`f42ecb1522`](https://github.com/wso2/identity-apps/commit/f42ecb15227b64f51d68f91ed2f1580c1411c625) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Fix issue with organization switch unauthorized route

- Updated dependencies [[`f42ecb1522`](https://github.com/wso2/identity-apps/commit/f42ecb15227b64f51d68f91ed2f1580c1411c625)]:
  - @wso2is/core@2.0.32
  - @wso2is/access-control@2.0.18
  - @wso2is/forms@2.0.17
  - @wso2is/i18n@2.0.105
  - @wso2is/react-components@2.1.1

## 2.3.2

### Patch Changes

- [#5299](https://github.com/wso2/identity-apps/pull/5299) [`00a40bca0a`](https://github.com/wso2/identity-apps/commit/00a40bca0af01a295073f7d7fa144494eda70cdb) Thanks [@NipuniBhagya](https://github.com/NipuniBhagya)! - Fix UX issue with the user wizard

- Updated dependencies [[`00a40bca0a`](https://github.com/wso2/identity-apps/commit/00a40bca0af01a295073f7d7fa144494eda70cdb)]:
  - @wso2is/i18n@2.0.104

## 2.3.1

### Patch Changes

- [#5270](https://github.com/wso2/identity-apps/pull/5270) [`0a89131aa6`](https://github.com/wso2/identity-apps/commit/0a89131aa66312abbd7d5e7074d94516952a39c2) Thanks [@PasinduYeshan](https://github.com/PasinduYeshan)! - Fix multiple user import error message

- Updated dependencies [[`0a89131aa6`](https://github.com/wso2/identity-apps/commit/0a89131aa66312abbd7d5e7074d94516952a39c2)]:
  - @wso2is/i18n@2.0.103

## 2.3.0

### Minor Changes

- [#5291](https://github.com/wso2/identity-apps/pull/5291) [`6395f654df`](https://github.com/wso2/identity-apps/commit/6395f654df1e65dfb9219954abadcdf6c9754cf1) Thanks [@NipuniBhagya](https://github.com/NipuniBhagya)! - Add support to enable workflow approvals on demand

### Patch Changes

- [#5289](https://github.com/wso2/identity-apps/pull/5289) [`0e70f8c7f9`](https://github.com/wso2/identity-apps/commit/0e70f8c7f968693397bd7bd6e4972bb0e1b8e111) Thanks [@brionmario](https://github.com/brionmario)! - Rename `Tenant Permissions` -> `Root Organization Permissions`

* [#5272](https://github.com/wso2/identity-apps/pull/5272) [`99a993a902`](https://github.com/wso2/identity-apps/commit/99a993a9021727c62a00d75a805f37cccea882d1) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Fix form autofill preventing form submission

- [#5286](https://github.com/wso2/identity-apps/pull/5286) [`486a47329a`](https://github.com/wso2/identity-apps/commit/486a47329a0e025d4841ee8dc87b96519f1879cb) Thanks [@brionmario](https://github.com/brionmario)! - Fix Backup code icon branding issues

- Updated dependencies [[`0e70f8c7f9`](https://github.com/wso2/identity-apps/commit/0e70f8c7f968693397bd7bd6e4972bb0e1b8e111), [`99a993a902`](https://github.com/wso2/identity-apps/commit/99a993a9021727c62a00d75a805f37cccea882d1), [`6395f654df`](https://github.com/wso2/identity-apps/commit/6395f654df1e65dfb9219954abadcdf6c9754cf1), [`486a47329a`](https://github.com/wso2/identity-apps/commit/486a47329a0e025d4841ee8dc87b96519f1879cb)]:
  - @wso2is/i18n@2.0.102
  - @wso2is/core@2.0.31
  - @wso2is/forms@2.0.16
  - @wso2is/react-components@2.1.0
  - @wso2is/theme@2.0.59

## 2.2.95

### Patch Changes

- [#5283](https://github.com/wso2/identity-apps/pull/5283) [`5990acc002`](https://github.com/wso2/identity-apps/commit/5990acc002340fa8d12dffebea30794365554f51) Thanks [@dasuni-30](https://github.com/dasuni-30)! - Change the outbound provisioning connectors title

- Updated dependencies [[`5990acc002`](https://github.com/wso2/identity-apps/commit/5990acc002340fa8d12dffebea30794365554f51)]:
  - @wso2is/i18n@2.0.101

## 2.2.94

### Patch Changes

- [#5262](https://github.com/wso2/identity-apps/pull/5262) [`4d6fe7fd99`](https://github.com/wso2/identity-apps/commit/4d6fe7fd999d0e4023dbcd13e855e0122723bc75) Thanks [@savindi7](https://github.com/savindi7)! - Add password validation in sign up page for JIT provisioned users.

- Updated dependencies [[`4d6fe7fd99`](https://github.com/wso2/identity-apps/commit/4d6fe7fd999d0e4023dbcd13e855e0122723bc75)]:
  - @wso2is/theme@2.0.58
  - @wso2is/react-components@2.0.40

## 2.2.93

### Patch Changes

- [#5260](https://github.com/wso2/identity-apps/pull/5260) [`6079baa09b`](https://github.com/wso2/identity-apps/commit/6079baa09b8fd353f5fd6b25197ec18fc3883a43) Thanks [@brionmario](https://github.com/brionmario)! - Fix OIDC Session Management issues in Console & My Account

- Updated dependencies [[`6079baa09b`](https://github.com/wso2/identity-apps/commit/6079baa09b8fd353f5fd6b25197ec18fc3883a43)]:
  - @wso2is/core@2.0.30
  - @wso2is/access-control@2.0.17
  - @wso2is/forms@2.0.15
  - @wso2is/i18n@2.0.100
  - @wso2is/react-components@2.0.39

## 2.2.92

### Patch Changes

- [#4261](https://github.com/wso2/identity-apps/pull/4261) [`2ff01804ed`](https://github.com/wso2/identity-apps/commit/2ff01804ed2e623529810bd53ed6fefe5909a24d) Thanks [@mpmadhavig](https://github.com/mpmadhavig)! - Change email OTP isNumeric checkbox to isAlphanumeric.

* [#5220](https://github.com/wso2/identity-apps/pull/5220) [`68b347c845`](https://github.com/wso2/identity-apps/commit/68b347c84552c9d4dc4b7fa5ca05c6f7fe4113e9) Thanks [@jcgarciaa](https://github.com/jcgarciaa)! - Show email in profile for users with custom username.

* Updated dependencies [[`2ff01804ed`](https://github.com/wso2/identity-apps/commit/2ff01804ed2e623529810bd53ed6fefe5909a24d)]:
  - @wso2is/i18n@2.0.99

## 2.2.91

### Patch Changes

- [#5232](https://github.com/wso2/identity-apps/pull/5232) [`8f02c6b07f`](https://github.com/wso2/identity-apps/commit/8f02c6b07fb930751f6da730180862293f05a927) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Bump i18n module

* [#5223](https://github.com/wso2/identity-apps/pull/5223) [`34d6d31b3f`](https://github.com/wso2/identity-apps/commit/34d6d31b3f5784584940b32f7380a5bbf8581d27) Thanks [@Avarjana](https://github.com/Avarjana)! - Remove unsupported special chars from username.

* Updated dependencies [[`8f02c6b07f`](https://github.com/wso2/identity-apps/commit/8f02c6b07fb930751f6da730180862293f05a927), [`34d6d31b3f`](https://github.com/wso2/identity-apps/commit/34d6d31b3f5784584940b32f7380a5bbf8581d27)]:
  - @wso2is/i18n@2.0.98

## 2.2.90

### Patch Changes

- [#5230](https://github.com/wso2/identity-apps/pull/5230) [`1e8fab14ee`](https://github.com/wso2/identity-apps/commit/1e8fab14eef7fb055ac861dcfe0a07c568b17be8) Thanks [@savindi7](https://github.com/savindi7)! - Add WS Fed logo to app template listing page

- Updated dependencies [[`1e8fab14ee`](https://github.com/wso2/identity-apps/commit/1e8fab14eef7fb055ac861dcfe0a07c568b17be8)]:
  - @wso2is/react-components@2.0.38
  - @wso2is/theme@2.0.57

## 2.2.89

### Patch Changes

- [#5222](https://github.com/wso2/identity-apps/pull/5222) [`c9c2cc1996`](https://github.com/wso2/identity-apps/commit/c9c2cc19968d8985000fb310b98003a1b2934603) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Fix rbac issue with organization and api-resource permissions

- Updated dependencies [[`c9c2cc1996`](https://github.com/wso2/identity-apps/commit/c9c2cc19968d8985000fb310b98003a1b2934603)]:
  - @wso2is/forms@2.0.14
  - @wso2is/i18n@2.0.97
  - @wso2is/core@2.0.29
  - @wso2is/react-components@2.0.37

## 2.2.88

### Patch Changes

- [#5211](https://github.com/wso2/identity-apps/pull/5211) [`ff31e57334`](https://github.com/wso2/identity-apps/commit/ff31e57334d56bec64e7b41b9de8605238041c17) Thanks [@Yoshani](https://github.com/Yoshani)! - improve revoke token hint

- Updated dependencies [[`ff31e57334`](https://github.com/wso2/identity-apps/commit/ff31e57334d56bec64e7b41b9de8605238041c17)]:
  - @wso2is/i18n@2.0.96

## 2.2.87

### Patch Changes

- [#5174](https://github.com/wso2/identity-apps/pull/5174) [`59b0340c95`](https://github.com/wso2/identity-apps/commit/59b0340c9583e44b8f08ef7f4cd8d4e3b0ed58ca) Thanks [@brionmario](https://github.com/brionmario)! - Fix outbound provisioning list

- Updated dependencies [[`59b0340c95`](https://github.com/wso2/identity-apps/commit/59b0340c9583e44b8f08ef7f4cd8d4e3b0ed58ca)]:
  - @wso2is/theme@2.0.56
  - @wso2is/react-components@2.0.36

## 2.2.86

### Patch Changes

- [#5205](https://github.com/wso2/identity-apps/pull/5205) [`48a842bb2a`](https://github.com/wso2/identity-apps/commit/48a842bb2aa7cc8cddcff814449dcee7bc6ac256) Thanks [@brionmario](https://github.com/brionmario)! - Fix my account logout issues

## 2.2.85

### Patch Changes

- [#5200](https://github.com/wso2/identity-apps/pull/5200) [`0d34235611`](https://github.com/wso2/identity-apps/commit/0d34235611229eee382218d2c1b00313cecc96cf) Thanks [@savindi7](https://github.com/savindi7)! - Remove Carbon log configuration capability and fix UI issues in the Remote Logging page.

* [#5202](https://github.com/wso2/identity-apps/pull/5202) [`1883513877`](https://github.com/wso2/identity-apps/commit/1883513877d53d42c73f7b8b1b6d7c2cf0e5d849) Thanks [@brionmario](https://github.com/brionmario)! - Add passive STS cert hint

* Updated dependencies [[`0d34235611`](https://github.com/wso2/identity-apps/commit/0d34235611229eee382218d2c1b00313cecc96cf), [`1883513877`](https://github.com/wso2/identity-apps/commit/1883513877d53d42c73f7b8b1b6d7c2cf0e5d849)]:
  - @wso2is/react-components@2.0.35
  - @wso2is/theme@2.0.55
  - @wso2is/i18n@2.0.95
  - @wso2is/access-control@2.0.16
  - @wso2is/forms@2.0.13
  - @wso2is/core@2.0.28

## 2.2.84

### Patch Changes

- [#5194](https://github.com/wso2/identity-apps/pull/5194) [`05673b852f`](https://github.com/wso2/identity-apps/commit/05673b852f9b0fc80ec2b5e092d310c01a06ceee) Thanks [@brionmario](https://github.com/brionmario)! - Fix federated association image resolving issues.

- Updated dependencies [[`05673b852f`](https://github.com/wso2/identity-apps/commit/05673b852f9b0fc80ec2b5e092d310c01a06ceee)]:
  - @wso2is/theme@2.0.54

## 2.2.83

### Patch Changes

- [#5196](https://github.com/wso2/identity-apps/pull/5196) [`bac44d722d`](https://github.com/wso2/identity-apps/commit/bac44d722dc180b8d58bea22a402696f4fe17026) Thanks [@Achintha444](https://github.com/Achintha444)! - [fix] Fix the character length of the fields in the email provider

- Updated dependencies [[`bac44d722d`](https://github.com/wso2/identity-apps/commit/bac44d722dc180b8d58bea22a402696f4fe17026)]:
  - @wso2is/i18n@2.0.94

## 2.2.82

### Patch Changes

- [#5182](https://github.com/wso2/identity-apps/pull/5182) [`4480cc0094`](https://github.com/wso2/identity-apps/commit/4480cc0094268ca86030ff7d307bdb5fd2e6a763) Thanks [@dasuni-30](https://github.com/dasuni-30)! - Conditionally display the regex field for attributes

- Updated dependencies [[`4480cc0094`](https://github.com/wso2/identity-apps/commit/4480cc0094268ca86030ff7d307bdb5fd2e6a763)]:
  - @wso2is/core@2.0.27
  - @wso2is/access-control@2.0.15
  - @wso2is/forms@2.0.12
  - @wso2is/i18n@2.0.93
  - @wso2is/react-components@2.0.34

## 2.2.81

### Patch Changes

- [#5178](https://github.com/wso2/identity-apps/pull/5178) [`402f7c900b`](https://github.com/wso2/identity-apps/commit/402f7c900be04cc5fa41c8f392fda7f291c33674) Thanks [@dasuni-30](https://github.com/dasuni-30)! - Fix build failure in forms module

- Updated dependencies [[`402f7c900b`](https://github.com/wso2/identity-apps/commit/402f7c900be04cc5fa41c8f392fda7f291c33674)]:
  - @wso2is/forms@2.0.11

## 2.2.80

### Patch Changes

- [#5109](https://github.com/wso2/identity-apps/pull/5109) [`ccf90cfa9b`](https://github.com/wso2/identity-apps/commit/ccf90cfa9b816ba078824170af3b3301b568e38d) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Fix issue with sending userstore domain ID to search users in secondary user store

- Updated dependencies [[`ccf90cfa9b`](https://github.com/wso2/identity-apps/commit/ccf90cfa9b816ba078824170af3b3301b568e38d)]:
  - @wso2is/i18n@2.0.92

## 2.2.79

### Patch Changes

- [#5151](https://github.com/wso2/identity-apps/pull/5151) [`c040ebb287`](https://github.com/wso2/identity-apps/commit/c040ebb28774818045cad8ad405871f9ad897f6e) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Fix RBAC console issue for application view/edit and userstore view/edit roles

* [#5172](https://github.com/wso2/identity-apps/pull/5172) [`2c84895c1f`](https://github.com/wso2/identity-apps/commit/2c84895c1fb817520aeee514dd05bd7dcacd89af) Thanks [@savindi7](https://github.com/savindi7)! - Update Oxygen version to 1.8.5

* Updated dependencies [[`c040ebb287`](https://github.com/wso2/identity-apps/commit/c040ebb28774818045cad8ad405871f9ad897f6e), [`2c84895c1f`](https://github.com/wso2/identity-apps/commit/2c84895c1fb817520aeee514dd05bd7dcacd89af)]:
  - @wso2is/i18n@2.0.91
  - @wso2is/react-components@2.0.33
  - @wso2is/forms@2.0.10

## 2.2.78

### Patch Changes

- [#5154](https://github.com/wso2/identity-apps/pull/5154) [`afbc0c147d`](https://github.com/wso2/identity-apps/commit/afbc0c147d9d8aaf43fe93a8fe56932d066f289e) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Bump i18n and react-components modules

- Updated dependencies [[`afbc0c147d`](https://github.com/wso2/identity-apps/commit/afbc0c147d9d8aaf43fe93a8fe56932d066f289e)]:
  - @wso2is/react-components@2.0.32
  - @wso2is/i18n@2.0.90

## 2.2.77

### Patch Changes

- [#5148](https://github.com/wso2/identity-apps/pull/5148) [`5fe0424f8e`](https://github.com/wso2/identity-apps/commit/5fe0424f8eb283e54d2f8f23eab6ffa7013e92c4) Thanks [@dasuni-30](https://github.com/dasuni-30)! - Dynamically render custom connector wizard fields according to the selected mode

* [#5144](https://github.com/wso2/identity-apps/pull/5144) [`fbdecb98fa`](https://github.com/wso2/identity-apps/commit/fbdecb98fa95cb15aa041bd21a52f0809ca82da9) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Add translations in authentication portal

- [#5141](https://github.com/wso2/identity-apps/pull/5141) [`068dd0721c`](https://github.com/wso2/identity-apps/commit/068dd0721c96b769c242afa962a3eab09343044b) Thanks [@brionmario](https://github.com/brionmario)! - Enable Organization login for My Account

- Updated dependencies [[`5fe0424f8e`](https://github.com/wso2/identity-apps/commit/5fe0424f8eb283e54d2f8f23eab6ffa7013e92c4), [`fbdecb98fa`](https://github.com/wso2/identity-apps/commit/fbdecb98fa95cb15aa041bd21a52f0809ca82da9), [`068dd0721c`](https://github.com/wso2/identity-apps/commit/068dd0721c96b769c242afa962a3eab09343044b)]:
  - @wso2is/react-components@2.0.31
  - @wso2is/forms@2.0.9
  - @wso2is/i18n@2.0.89
  - @wso2is/access-control@2.0.14
  - @wso2is/core@2.0.26
  - @wso2is/validation@2.0.3

## 2.2.76

### Patch Changes

- [#5119](https://github.com/wso2/identity-apps/pull/5119) [`b58e80cb1d`](https://github.com/wso2/identity-apps/commit/b58e80cb1dffab5dafab3dfba508383118c4aacd) Thanks [@PasinduYeshan](https://github.com/PasinduYeshan)! - Provide multiple parent user invite support

- Updated dependencies [[`b58e80cb1d`](https://github.com/wso2/identity-apps/commit/b58e80cb1dffab5dafab3dfba508383118c4aacd)]:
  - @wso2is/i18n@2.0.88

## 2.2.75

### Patch Changes

- [#5053](https://github.com/wso2/identity-apps/pull/5053) [`13266edfe2`](https://github.com/wso2/identity-apps/commit/13266edfe28afa6e7bdadb98beee4d0277c0b390) Thanks [@ayeshajay](https://github.com/ayeshajay)! - Add brazil language support for IS

- Updated dependencies [[`6e50301122`](https://github.com/wso2/identity-apps/commit/6e50301122858fb3023086d78ca5ca7e34536d78), [`13266edfe2`](https://github.com/wso2/identity-apps/commit/13266edfe28afa6e7bdadb98beee4d0277c0b390)]:
  - @wso2is/i18n@2.0.87

## 2.2.74

### Patch Changes

- [#5134](https://github.com/wso2/identity-apps/pull/5134) [`835c173536`](https://github.com/wso2/identity-apps/commit/835c173536e1590121b6f4ba0092ffd61adc7b35) Thanks [@nipunsampath](https://github.com/nipunsampath)! - Improve UX in organization enable/disable action

- Updated dependencies [[`835c173536`](https://github.com/wso2/identity-apps/commit/835c173536e1590121b6f4ba0092ffd61adc7b35)]:
  - @wso2is/i18n@2.0.86

## 2.2.73

### Patch Changes

- [#5052](https://github.com/wso2/identity-apps/pull/5052) [`8c344f3ec4`](https://github.com/wso2/identity-apps/commit/8c344f3ec4ced3c93ede47a1c0accd023f2d73e0) Thanks [@brionmario](https://github.com/brionmario)! - Enable sub org logins for Console

- Updated dependencies [[`8c344f3ec4`](https://github.com/wso2/identity-apps/commit/8c344f3ec4ced3c93ede47a1c0accd023f2d73e0)]:
  - @wso2is/react-components@2.0.30
  - @wso2is/access-control@2.0.13
  - @wso2is/theme@2.0.53
  - @wso2is/core@2.0.25
  - @wso2is/i18n@2.0.85

## 2.2.72

### Patch Changes

- [#5126](https://github.com/wso2/identity-apps/pull/5126) [`f506af671f`](https://github.com/wso2/identity-apps/commit/f506af671ffdaca6414fe8ca4b90a635b32684f6) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Bump oxygen-ui version

* [#5128](https://github.com/wso2/identity-apps/pull/5128) [`3e05f7c015`](https://github.com/wso2/identity-apps/commit/3e05f7c0157657798b982446608866d0d445809f) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Fix the checkbox branding issue

* Updated dependencies [[`f506af671f`](https://github.com/wso2/identity-apps/commit/f506af671ffdaca6414fe8ca4b90a635b32684f6), [`3e05f7c015`](https://github.com/wso2/identity-apps/commit/3e05f7c0157657798b982446608866d0d445809f)]:
  - @wso2is/react-components@2.0.29
  - @wso2is/theme@2.0.52

## 2.2.71

### Patch Changes

- [#5100](https://github.com/wso2/identity-apps/pull/5100) [`286bd104d0`](https://github.com/wso2/identity-apps/commit/286bd104d0a7d229072cd489792b81a2319963c4) Thanks [@NipuniBhagya](https://github.com/NipuniBhagya)! - Bump i18n module version

- Updated dependencies [[`0377a66ee3`](https://github.com/wso2/identity-apps/commit/0377a66ee37caede060ee77ab16cbb1d3138a094)]:
  - @wso2is/i18n@2.0.84

## 2.2.70

### Patch Changes

- [#5097](https://github.com/wso2/identity-apps/pull/5097) [`2a3ec9029a`](https://github.com/wso2/identity-apps/commit/2a3ec9029a3d3d25fe791f199e2765800b6c2f66) Thanks [@nipunsampath](https://github.com/nipunsampath)! - Add option to switch to a particular sub organization from its settings page.

- Updated dependencies [[`2a3ec9029a`](https://github.com/wso2/identity-apps/commit/2a3ec9029a3d3d25fe791f199e2765800b6c2f66)]:
  - @wso2is/i18n@2.0.83

## 2.2.69

### Patch Changes

- [#5050](https://github.com/wso2/identity-apps/pull/5050) [`b3b5a88a90`](https://github.com/wso2/identity-apps/commit/b3b5a88a90bac33a6072cd2a9afb603f2a652708) Thanks [@dhaura](https://github.com/dhaura)! - Add Functionality Enable or Disable ID Token Issuer Validation in My Account and Console

## 2.2.68

### Patch Changes

- [#5023](https://github.com/wso2/identity-apps/pull/5023) [`21a47f85f6`](https://github.com/wso2/identity-apps/commit/21a47f85f6b17ea8bc38b90172ab3789b263c35a) Thanks [@Avarjana](https://github.com/Avarjana)! - Fix typo and exclude back tick from username.

- Updated dependencies [[`21a47f85f6`](https://github.com/wso2/identity-apps/commit/21a47f85f6b17ea8bc38b90172ab3789b263c35a)]:
  - @wso2is/i18n@2.0.82

## 2.2.67

### Patch Changes

- [#5043](https://github.com/wso2/identity-apps/pull/5043) [`16d5e3da5a`](https://github.com/wso2/identity-apps/commit/16d5e3da5a8f3691bc32c4a0559e4d4536571fdd) Thanks [@brionmario](https://github.com/brionmario)! - [Legacy Mode] Fix Console/My Account browser path issues

## 2.2.66

### Patch Changes

- [#5083](https://github.com/wso2/identity-apps/pull/5083) [`2653310a5b`](https://github.com/wso2/identity-apps/commit/2653310a5bdd7ec96985b4c2c0b7b2ccbdb4136a) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Fix UI issues in displaying long usernames in dynamic prompt generic form

- Updated dependencies [[`2653310a5b`](https://github.com/wso2/identity-apps/commit/2653310a5bdd7ec96985b4c2c0b7b2ccbdb4136a)]:
  - @wso2is/theme@2.0.51

## 2.2.65

### Patch Changes

- [#5075](https://github.com/wso2/identity-apps/pull/5075) [`0256394c2f`](https://github.com/wso2/identity-apps/commit/0256394c2f8c9e5d6d5150cf72ed38a283d9df58) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Change the connection create error content

- Updated dependencies [[`0256394c2f`](https://github.com/wso2/identity-apps/commit/0256394c2f8c9e5d6d5150cf72ed38a283d9df58)]:
  - @wso2is/i18n@2.0.81

## 2.2.64

### Patch Changes

- [#5057](https://github.com/wso2/identity-apps/pull/5057) [`36ae93a6fa`](https://github.com/wso2/identity-apps/commit/36ae93a6fa5d44cba538923cbfffedbb06626173) Thanks [@Achintha444](https://github.com/Achintha444)! - (Fix) Fix generate password button is not aligned in the add user modal

* [#5044](https://github.com/wso2/identity-apps/pull/5044) [`c6dc46bcd2`](https://github.com/wso2/identity-apps/commit/c6dc46bcd25b0571280f2ea4b1bf9b98a70c9dab) Thanks [@savindi7](https://github.com/savindi7)! - Hide Xacml feature with config

* Updated dependencies [[`36ae93a6fa`](https://github.com/wso2/identity-apps/commit/36ae93a6fa5d44cba538923cbfffedbb06626173), [`c6dc46bcd2`](https://github.com/wso2/identity-apps/commit/c6dc46bcd25b0571280f2ea4b1bf9b98a70c9dab)]:
  - @wso2is/theme@2.0.49
  - @wso2is/core@2.0.23
  - @wso2is/access-control@2.0.12

## 2.2.63

### Patch Changes

- [#5025](https://github.com/wso2/identity-apps/pull/5025) [`041a34cf47`](https://github.com/wso2/identity-apps/commit/041a34cf479e7351d8a8faaa10789d60b97bd8a5) Thanks [@savindi7](https://github.com/savindi7)! - Add validation to OIDC scope name input.

- Updated dependencies [[`041a34cf47`](https://github.com/wso2/identity-apps/commit/041a34cf479e7351d8a8faaa10789d60b97bd8a5)]:
  - @wso2is/i18n@2.0.80

## 2.2.62

### Patch Changes

- [#5034](https://github.com/wso2/identity-apps/pull/5034) [`2509098839`](https://github.com/wso2/identity-apps/commit/250909883919579d646f81dea67696b8c441ed65) Thanks [@nipunsampath](https://github.com/nipunsampath)! - Bump my account version due to the changes done in the PR #5032.

- Updated dependencies [[`6d5e1e680f`](https://github.com/wso2/identity-apps/commit/6d5e1e680f54ed216ab133b87d0f5cda51b78a74)]:
  - @wso2is/i18n@2.0.79

## 2.2.61

### Patch Changes

- [#5011](https://github.com/wso2/identity-apps/pull/5011) [`8f1998f6a3`](https://github.com/wso2/identity-apps/commit/8f1998f6a3c18251627228832e064f444ecb9ae3) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Update user role section description

* [#5011](https://github.com/wso2/identity-apps/pull/5011) [`370edebcdc`](https://github.com/wso2/identity-apps/commit/370edebcdcada4a99a2a69f4e83d4e83b10d0a7b) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Bump oxygen-ui version to `1.8.2`

* Updated dependencies [[`8f1998f6a3`](https://github.com/wso2/identity-apps/commit/8f1998f6a3c18251627228832e064f444ecb9ae3), [`370edebcdc`](https://github.com/wso2/identity-apps/commit/370edebcdcada4a99a2a69f4e83d4e83b10d0a7b)]:
  - @wso2is/i18n@2.0.78
  - @wso2is/react-components@2.0.27

## 2.2.60

### Patch Changes

- [#4955](https://github.com/wso2/identity-apps/pull/4955) [`dcd3ef5420`](https://github.com/wso2/identity-apps/commit/dcd3ef5420c3abc7812067c1ee04938c8dccd194) Thanks [@PasinduYeshan](https://github.com/PasinduYeshan)! - Add userstore option to bulk user import

- Updated dependencies [[`dcd3ef5420`](https://github.com/wso2/identity-apps/commit/dcd3ef5420c3abc7812067c1ee04938c8dccd194)]:
  - @wso2is/i18n@2.0.77

## 2.2.59

### Patch Changes

- [#4996](https://github.com/wso2/identity-apps/pull/4996) [`7b885d1d9a`](https://github.com/wso2/identity-apps/commit/7b885d1d9ae08e0766097b654defb106f6fc8284) Thanks [@Avarjana](https://github.com/Avarjana)! - Update special character username hint.

- Updated dependencies [[`7b885d1d9a`](https://github.com/wso2/identity-apps/commit/7b885d1d9ae08e0766097b654defb106f6fc8284)]:
  - @wso2is/i18n@2.0.76

## 2.2.58

### Patch Changes

- [#4979](https://github.com/wso2/identity-apps/pull/4979) [`0c4b0b19e5`](https://github.com/wso2/identity-apps/commit/0c4b0b19e5ed8c55a58e2c57b10f5219775dfc18) Thanks [@savindi7](https://github.com/savindi7)! - Add missing Microsoft icon in default theme

- Updated dependencies [[`0c4b0b19e5`](https://github.com/wso2/identity-apps/commit/0c4b0b19e5ed8c55a58e2c57b10f5219775dfc18)]:
  - @wso2is/theme@2.0.48

## 2.2.57

### Patch Changes

- [#4971](https://github.com/wso2/identity-apps/pull/4971) [`6efc836269`](https://github.com/wso2/identity-apps/commit/6efc8362691feb92df9fbec3c9e411940ebb908d) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Bump i18n module

- Updated dependencies [[`51f8e7c470`](https://github.com/wso2/identity-apps/commit/51f8e7c4709841ac25cd7dda8df181a1f94ae671)]:
  - @wso2is/i18n@2.0.74

## 2.2.56

### Patch Changes

- [#4933](https://github.com/wso2/identity-apps/pull/4933) [`c5cd4b8d51`](https://github.com/wso2/identity-apps/commit/c5cd4b8d51e38eb0d82d0ec733d009993a2e9e3a) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Introduce legacy mode to console

- Updated dependencies [[`c5cd4b8d51`](https://github.com/wso2/identity-apps/commit/c5cd4b8d51e38eb0d82d0ec733d009993a2e9e3a)]:
  - @wso2is/core@2.0.22
  - @wso2is/access-control@2.0.11
  - @wso2is/forms@2.0.8
  - @wso2is/i18n@2.0.73
  - @wso2is/react-components@2.0.26

## 2.2.55

### Patch Changes

- [#4937](https://github.com/wso2/identity-apps/pull/4937) [`d76056b45f`](https://github.com/wso2/identity-apps/commit/d76056b45f83a765d15f30a28c7de0d97c163ed8) Thanks [@dasuni-30](https://github.com/dasuni-30)! - Improve add multiple users wizard

* [#4903](https://github.com/wso2/identity-apps/pull/4903) [`6bc38c40e6`](https://github.com/wso2/identity-apps/commit/6bc38c40e697a031f79fafe907750f39a06478fe) Thanks [@savindi7](https://github.com/savindi7)! - Support to configure ELK Analytics from the Sign in methods of an App

* Updated dependencies [[`d76056b45f`](https://github.com/wso2/identity-apps/commit/d76056b45f83a765d15f30a28c7de0d97c163ed8), [`6bc38c40e6`](https://github.com/wso2/identity-apps/commit/6bc38c40e697a031f79fafe907750f39a06478fe)]:
  - @wso2is/i18n@2.0.72
  - @wso2is/theme@2.0.47

## 2.2.54

### Patch Changes

- [#4906](https://github.com/wso2/identity-apps/pull/4906) [`cac64194c6`](https://github.com/wso2/identity-apps/commit/cac64194c6613ba352f4d11695dcaaff16ad6283) Thanks [@AnjanaSamindraPerera](https://github.com/AnjanaSamindraPerera)! - Change wording in Vonage sms provider

- Updated dependencies [[`cac64194c6`](https://github.com/wso2/identity-apps/commit/cac64194c6613ba352f4d11695dcaaff16ad6283)]:
  - @wso2is/i18n@2.0.70

## 2.2.53

### Patch Changes

- [#4914](https://github.com/wso2/identity-apps/pull/4914) [`da915ea6a0`](https://github.com/wso2/identity-apps/commit/da915ea6a02efae9d554961e3447c5247adec4d7) Thanks [@sahandilshan](https://github.com/sahandilshan)! - Remove unnecessary information from consent page

- Updated dependencies [[`da915ea6a0`](https://github.com/wso2/identity-apps/commit/da915ea6a02efae9d554961e3447c5247adec4d7)]:
  - @wso2is/theme@2.0.45

## 2.2.52

### Patch Changes

- [#4900](https://github.com/wso2/identity-apps/pull/4900) [`951c6434c0`](https://github.com/wso2/identity-apps/commit/951c6434c03c45f8d4fa6624f5eff84a492487dd) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Fix issues in the user attributes section

- Updated dependencies [[`951c6434c0`](https://github.com/wso2/identity-apps/commit/951c6434c03c45f8d4fa6624f5eff84a492487dd)]:
  - @wso2is/core@2.0.21
  - @wso2is/access-control@2.0.10
  - @wso2is/forms@2.0.7
  - @wso2is/i18n@2.0.69
  - @wso2is/react-components@2.0.25

## 2.2.51

### Patch Changes

- [#4902](https://github.com/wso2/identity-apps/pull/4902) [`8a13e28839`](https://github.com/wso2/identity-apps/commit/8a13e288390862d83a7b9ce5129f251a3dc19359) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Add enterprise idp logo with the idp name

- Updated dependencies [[`8a13e28839`](https://github.com/wso2/identity-apps/commit/8a13e288390862d83a7b9ce5129f251a3dc19359)]:
  - @wso2is/theme@2.0.44

## 2.2.50

### Patch Changes

- [#4889](https://github.com/wso2/identity-apps/pull/4889) [`144b485698`](https://github.com/wso2/identity-apps/commit/144b485698b58b7b4812e0b2a2ae7c589ff5b2b8) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Fix UX issues in Passkey based login

- Updated dependencies [[`144b485698`](https://github.com/wso2/identity-apps/commit/144b485698b58b7b4812e0b2a2ae7c589ff5b2b8)]:
  - @wso2is/i18n@2.0.67

## 2.2.49

### Patch Changes

- [#4885](https://github.com/wso2/identity-apps/pull/4885) [`143df44dd3`](https://github.com/wso2/identity-apps/commit/143df44dd3ac1ba44c46e34590c436f38fd3c143) Thanks [@Achintha444](https://github.com/Achintha444)! - (improvement) Adding config for API Based Authn configuration

* [#4885](https://github.com/wso2/identity-apps/pull/4885) [`614bc01dc7`](https://github.com/wso2/identity-apps/commit/614bc01dc7631402b61756a8583f6eff0bd8a6ff) Thanks [@Achintha444](https://github.com/Achintha444)! - config for api based authn

* Updated dependencies [[`143df44dd3`](https://github.com/wso2/identity-apps/commit/143df44dd3ac1ba44c46e34590c436f38fd3c143), [`614bc01dc7`](https://github.com/wso2/identity-apps/commit/614bc01dc7631402b61756a8583f6eff0bd8a6ff)]:
  - @wso2is/react-components@2.0.24
  - @wso2is/core@2.0.20
  - @wso2is/i18n@2.0.66
  - @wso2is/access-control@2.0.9
  - @wso2is/forms@2.0.6
  - @wso2is/theme@2.0.43

## 2.2.48

### Patch Changes

- [#4879](https://github.com/wso2/identity-apps/pull/4879) [`96ffe3a45d`](https://github.com/wso2/identity-apps/commit/96ffe3a45d5263f31f14f71beb70a9fd7b198f60) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Bump i18n module

- Updated dependencies [[`96ffe3a45d`](https://github.com/wso2/identity-apps/commit/96ffe3a45d5263f31f14f71beb70a9fd7b198f60)]:
  - @wso2is/i18n@2.0.65

## 2.2.47

### Patch Changes

- [#4878](https://github.com/wso2/identity-apps/pull/4878) [`c7f7826c7b`](https://github.com/wso2/identity-apps/commit/c7f7826c7b613e6da9ad87654a482562d3c3c248) Thanks [@Achintha444](https://github.com/Achintha444)! - (improvement) revamp the UI of the Application native authentication

- Updated dependencies [[`c7f7826c7b`](https://github.com/wso2/identity-apps/commit/c7f7826c7b613e6da9ad87654a482562d3c3c248)]:
  - @wso2is/i18n@2.0.64

## 2.2.46

### Patch Changes

- [#4838](https://github.com/wso2/identity-apps/pull/4838) [`88e753d8de`](https://github.com/wso2/identity-apps/commit/88e753d8dedeca61d3c1dde98d56bd95af990c54) Thanks [@ChanikaRuchini](https://github.com/ChanikaRuchini)! - Update the message when multiple user addition feature is disabled

- Updated dependencies [[`88e753d8de`](https://github.com/wso2/identity-apps/commit/88e753d8dedeca61d3c1dde98d56bd95af990c54)]:
  - @wso2is/i18n@2.0.63

## 2.2.45

### Patch Changes

- [#4856](https://github.com/wso2/identity-apps/pull/4856) [`442bac7b10`](https://github.com/wso2/identity-apps/commit/442bac7b10dd1dac14fcd3459d2d9ead5fb00471) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Improve UX in Application Roles assignment

- Updated dependencies [[`442bac7b10`](https://github.com/wso2/identity-apps/commit/442bac7b10dd1dac14fcd3459d2d9ead5fb00471), [`d7615d4be1`](https://github.com/wso2/identity-apps/commit/d7615d4be17d618d954bd1277d5be21b38bad927)]:
  - @wso2is/i18n@2.0.62

## 2.2.44

### Patch Changes

- [#4828](https://github.com/wso2/identity-apps/pull/4828) [`b9a44a77fb`](https://github.com/wso2/identity-apps/commit/b9a44a77fbd30029aac10aa1a7520b8bacf53101) Thanks [@Thisara-Welmilla](https://github.com/Thisara-Welmilla)! - Improve url building

## 2.2.43

### Patch Changes

- [#4830](https://github.com/wso2/identity-apps/pull/4830) [`783a812ee5`](https://github.com/wso2/identity-apps/commit/783a812ee578e9f823c463196476a6af2ed50686) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Bump i18n module

- Updated dependencies [[`783a812ee5`](https://github.com/wso2/identity-apps/commit/783a812ee578e9f823c463196476a6af2ed50686), [`3147be47e0`](https://github.com/wso2/identity-apps/commit/3147be47e04f398fc8eb78a613b95aa48b50bada)]:
  - @wso2is/i18n@2.0.60

## 2.2.42

### Patch Changes

- [#4824](https://github.com/wso2/identity-apps/pull/4824) [`cf33dd27d8`](https://github.com/wso2/identity-apps/commit/cf33dd27d8b18d2a4fb26d397c9d3acc72b1ea8b) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Bump i18n module

- Updated dependencies [[`61814ff51e`](https://github.com/wso2/identity-apps/commit/61814ff51ea2bd4d22251eb2a496d271216efc0b)]:
  - @wso2is/i18n@2.0.59

## 2.2.41

### Patch Changes

- [#4817](https://github.com/wso2/identity-apps/pull/4817) [`f0b4bcf9fe`](https://github.com/wso2/identity-apps/commit/f0b4bcf9fe367f3838ffba2f0386a86531360319) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Hide MFA backup options in the my account if the config is not present

## 2.2.40

### Patch Changes

- [#4819](https://github.com/wso2/identity-apps/pull/4819) [`2c9715c4de`](https://github.com/wso2/identity-apps/commit/2c9715c4dec09200c65750e62602a725cebf5b2e) Thanks [@Avarjana](https://github.com/Avarjana)! - Rephrase usernameSpecialCharHint.

- Updated dependencies [[`2c9715c4de`](https://github.com/wso2/identity-apps/commit/2c9715c4dec09200c65750e62602a725cebf5b2e)]:
  - @wso2is/i18n@2.0.58

## 2.2.39

### Patch Changes

- [#4794](https://github.com/wso2/identity-apps/pull/4794) [`3ff5ae5e97`](https://github.com/wso2/identity-apps/commit/3ff5ae5e97085dad7d64bcd34644cd42b1774533) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Hide delete button in admin role for console application

* [#4810](https://github.com/wso2/identity-apps/pull/4810) [`493a19fa6c`](https://github.com/wso2/identity-apps/commit/493a19fa6cf28c7227f380fb38dd2f00f777e772) Thanks [@NipuniBhagya](https://github.com/NipuniBhagya)! - Fix issues with login and registration section

- [#4802](https://github.com/wso2/identity-apps/pull/4802) [`374121b059`](https://github.com/wso2/identity-apps/commit/374121b059bbe37ba90a8226bdab5978baac7e5a) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Fix the connections related bugs

* [#4797](https://github.com/wso2/identity-apps/pull/4797) [`827e21fa38`](https://github.com/wso2/identity-apps/commit/827e21fa38d65ec67cc30e97c9ce321c2f4549f4) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Fix issues in the user management section

* Updated dependencies [[`3ff5ae5e97`](https://github.com/wso2/identity-apps/commit/3ff5ae5e97085dad7d64bcd34644cd42b1774533), [`493a19fa6c`](https://github.com/wso2/identity-apps/commit/493a19fa6cf28c7227f380fb38dd2f00f777e772), [`02599b5d1a`](https://github.com/wso2/identity-apps/commit/02599b5d1a0aba9197986275617ecd3ff5e7625e), [`374121b059`](https://github.com/wso2/identity-apps/commit/374121b059bbe37ba90a8226bdab5978baac7e5a), [`827e21fa38`](https://github.com/wso2/identity-apps/commit/827e21fa38d65ec67cc30e97c9ce321c2f4549f4)]:
  - @wso2is/core@2.0.19
  - @wso2is/access-control@2.0.8
  - @wso2is/forms@2.0.5
  - @wso2is/i18n@2.0.57
  - @wso2is/react-components@2.0.23
  - @wso2is/theme@2.0.42

## 2.2.38

### Patch Changes

- [#4780](https://github.com/wso2/identity-apps/pull/4780) [`a62910f64f`](https://github.com/wso2/identity-apps/commit/a62910f64fdd05bbffcbdedf1392ec451d37c6b8) Thanks [@Achintha444](https://github.com/Achintha444)! - (fix) Revert the fix the user avatar default shape to square

* [#4773](https://github.com/wso2/identity-apps/pull/4773) [`e5b37f6de4`](https://github.com/wso2/identity-apps/commit/e5b37f6de4d6692c7da9919a0edeb94d6a64bfd4) Thanks [@SujanSanjula96](https://github.com/SujanSanjula96)! - Add backward compatibility for myaccount in legacy authz runtime

* Updated dependencies [[`a62910f64f`](https://github.com/wso2/identity-apps/commit/a62910f64fdd05bbffcbdedf1392ec451d37c6b8)]:
  - @wso2is/react-components@2.0.22
  - @wso2is/access-control@2.0.7
  - @wso2is/forms@2.0.4
  - @wso2is/theme@2.0.41
  - @wso2is/core@2.0.18
  - @wso2is/i18n@2.0.56

## 2.2.37

### Patch Changes

- [#4556](https://github.com/wso2/identity-apps/pull/4556) [`dce62fba48`](https://github.com/wso2/identity-apps/commit/dce62fba48bb0daf47c899e471a704db1885a4d4) Thanks [@bhagyasakalanka](https://github.com/bhagyasakalanka)! - Move Email and SMS providers to a new category called Email & SMS

- Updated dependencies [[`dce62fba48`](https://github.com/wso2/identity-apps/commit/dce62fba48bb0daf47c899e471a704db1885a4d4)]:
  - @wso2is/i18n@2.0.55

## 2.2.36

### Patch Changes

- [#4747](https://github.com/wso2/identity-apps/pull/4747) [`41104e4934`](https://github.com/wso2/identity-apps/commit/41104e493424c3abb76ef5a4c84d35b2d147d369) Thanks [@brionmario](https://github.com/brionmario)! - Add Console Settings feature

- Updated dependencies [[`41104e4934`](https://github.com/wso2/identity-apps/commit/41104e493424c3abb76ef5a4c84d35b2d147d369)]:
  - @wso2is/react-components@2.0.21
  - @wso2is/access-control@2.0.6
  - @wso2is/forms@2.0.3
  - @wso2is/theme@2.0.40
  - @wso2is/core@2.0.17
  - @wso2is/i18n@2.0.53

## 2.2.35

### Patch Changes

- [#4745](https://github.com/wso2/identity-apps/pull/4745) [`eac39db02f`](https://github.com/wso2/identity-apps/commit/eac39db02f845275e0ab4fbc03d0ab6050ba0d76) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Update the wording permission to scope in API resources

- Updated dependencies [[`eac39db02f`](https://github.com/wso2/identity-apps/commit/eac39db02f845275e0ab4fbc03d0ab6050ba0d76)]:
  - @wso2is/i18n@2.0.52

## 2.2.34

### Patch Changes

- [#4737](https://github.com/wso2/identity-apps/pull/4737) [`31fc142c2b`](https://github.com/wso2/identity-apps/commit/31fc142c2b0ed9c74e97a8cc6f2d58e20eec709a) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Hide default subject attribute selection dropdown for OIDC apps

* [#4727](https://github.com/wso2/identity-apps/pull/4727) [`b533228182`](https://github.com/wso2/identity-apps/commit/b533228182a5092b13584912e7032c1147eacc69) Thanks [@AnjanaSamindraPerera](https://github.com/AnjanaSamindraPerera)! - Change error msg when deleting a role

* Updated dependencies [[`31fc142c2b`](https://github.com/wso2/identity-apps/commit/31fc142c2b0ed9c74e97a8cc6f2d58e20eec709a), [`b533228182`](https://github.com/wso2/identity-apps/commit/b533228182a5092b13584912e7032c1147eacc69)]:
  - @wso2is/core@2.0.16
  - @wso2is/access-control@2.0.5
  - @wso2is/forms@2.0.2
  - @wso2is/i18n@2.0.51
  - @wso2is/react-components@2.0.20

## 2.2.33

### Patch Changes

- [#4715](https://github.com/wso2/identity-apps/pull/4715) [`dd1d45d009`](https://github.com/wso2/identity-apps/commit/dd1d45d00935303cc397c69f96f2aabad2f43ade) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Improve the application list view

- Updated dependencies [[`dd1d45d009`](https://github.com/wso2/identity-apps/commit/dd1d45d00935303cc397c69f96f2aabad2f43ade)]:
  - @wso2is/i18n@2.0.50

## 2.2.32

### Patch Changes

- [#4728](https://github.com/wso2/identity-apps/pull/4728) [`1019609267`](https://github.com/wso2/identity-apps/commit/1019609267d9ce9e5b600a51bed3071ff0f80626) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Bump theme module

- Updated dependencies [[`1019609267`](https://github.com/wso2/identity-apps/commit/1019609267d9ce9e5b600a51bed3071ff0f80626)]:
  - @wso2is/theme@2.0.39

## 2.2.31

### Patch Changes

- [#4650](https://github.com/wso2/identity-apps/pull/4650) [`afb3d189eb`](https://github.com/wso2/identity-apps/commit/afb3d189ebcaadcf1630c1abdce64e156ccd4f2d) Thanks [@Lakshan-Banneheke](https://github.com/Lakshan-Banneheke)! - Set domain cookie upon language switch in myaccount

## 2.2.30

### Patch Changes

- [#4616](https://github.com/wso2/identity-apps/pull/4616) [`e2ed10aaa3`](https://github.com/wso2/identity-apps/commit/e2ed10aaa3c1bc125cee4996a20e8ae21906bd9c) Thanks [@RivinduM](https://github.com/RivinduM)! - Restrict FAPI related configs to standard based applications.

- Updated dependencies [[`e2ed10aaa3`](https://github.com/wso2/identity-apps/commit/e2ed10aaa3c1bc125cee4996a20e8ae21906bd9c)]:
  - @wso2is/i18n@2.0.49

## 2.2.29

### Patch Changes

- [#4696](https://github.com/wso2/identity-apps/pull/4696) [`fd29c60700`](https://github.com/wso2/identity-apps/commit/fd29c6070019dd2193690e6d85fcae670bd64815) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Implement capability of assigning FIDP groups to a role.

- Updated dependencies [[`fd29c60700`](https://github.com/wso2/identity-apps/commit/fd29c6070019dd2193690e6d85fcae670bd64815)]:
  - @wso2is/i18n@2.0.48

## 2.2.28

### Patch Changes

- [#4674](https://github.com/wso2/identity-apps/pull/4674) [`eb5515c08c`](https://github.com/wso2/identity-apps/commit/eb5515c08c8ad7453356f30f653b0e176f2e3a72) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Improve user management section

- Updated dependencies [[`eb5515c08c`](https://github.com/wso2/identity-apps/commit/eb5515c08c8ad7453356f30f653b0e176f2e3a72)]:
  - @wso2is/i18n@2.0.47

## 2.2.27

### Patch Changes

- [#4705](https://github.com/wso2/identity-apps/pull/4705) [`e85986248f`](https://github.com/wso2/identity-apps/commit/e85986248f67b729887a353e379f499489edc1f4) Thanks [@Avarjana](https://github.com/Avarjana)! - Add interface to configure protocol in Console.

- Updated dependencies [[`e85986248f`](https://github.com/wso2/identity-apps/commit/e85986248f67b729887a353e379f499489edc1f4)]:
  - @wso2is/i18n@2.0.46

## 2.2.26

### Patch Changes

- [#4600](https://github.com/wso2/identity-apps/pull/4600) [`466fe513fb`](https://github.com/wso2/identity-apps/commit/466fe513fbca5ed9dc13f15d2633888895fb948b) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - pnpm changeset

* [#4697](https://github.com/wso2/identity-apps/pull/4697) [`77354238c5`](https://github.com/wso2/identity-apps/commit/77354238c545e24c0efecebc19a907e2fe16a939) Thanks [@Achintha444](https://github.com/Achintha444)! - (fix) Change page title of `channels` to be changed based on the enabled providers.

- [#4700](https://github.com/wso2/identity-apps/pull/4700) [`c36581e863`](https://github.com/wso2/identity-apps/commit/c36581e863622eb5ab25272d2b4af35234b0d03a) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Add local dropdown for user profile

- Updated dependencies [[`b78719fff3`](https://github.com/wso2/identity-apps/commit/b78719fff3358a15b621623c5a09872713b634d1), [`466fe513fb`](https://github.com/wso2/identity-apps/commit/466fe513fbca5ed9dc13f15d2633888895fb948b), [`77354238c5`](https://github.com/wso2/identity-apps/commit/77354238c545e24c0efecebc19a907e2fe16a939), [`c36581e863`](https://github.com/wso2/identity-apps/commit/c36581e863622eb5ab25272d2b4af35234b0d03a)]:
  - @wso2is/i18n@2.0.45

## 2.2.25

### Patch Changes

- [#4687](https://github.com/wso2/identity-apps/pull/4687) [`24eb66f570`](https://github.com/wso2/identity-apps/commit/24eb66f57020805ba81456e8d68ab7b49415ef7b) Thanks [@kayathiri4](https://github.com/kayathiri4)! - Fix groups edit page title and add audience to role assign view

- Updated dependencies [[`24eb66f570`](https://github.com/wso2/identity-apps/commit/24eb66f57020805ba81456e8d68ab7b49415ef7b)]:
  - @wso2is/i18n@2.0.44
  - @wso2is/react-components@2.0.19

## 2.2.24

### Patch Changes

- [#4681](https://github.com/wso2/identity-apps/pull/4681) [`a8073bb7aa`](https://github.com/wso2/identity-apps/commit/a8073bb7aab05c8b04930ed751e75637f0eee24e) Thanks [@kayathiri4](https://github.com/kayathiri4)! - Fix groups edit page title and add audience to role assign view

- Updated dependencies [[`a8073bb7aa`](https://github.com/wso2/identity-apps/commit/a8073bb7aab05c8b04930ed751e75637f0eee24e)]:
  - @wso2is/i18n@2.0.43
  - @wso2is/react-components@2.0.18
  - @wso2is/theme@2.0.38

## 2.2.23

### Patch Changes

- [#4666](https://github.com/wso2/identity-apps/pull/4666) [`5d602f7397`](https://github.com/wso2/identity-apps/commit/5d602f739726fa887340096a98cd838407c517c0) Thanks [@Achintha444](https://github.com/Achintha444)! - (fix) Fix the user avatar default shape to square

* [#4562](https://github.com/wso2/identity-apps/pull/4562) [`d2d53420be`](https://github.com/wso2/identity-apps/commit/d2d53420beb05e7ea9ab134ad7f506021da8c86e) Thanks [@PasinduYeshan](https://github.com/PasinduYeshan)! - Add bulk user import helper panel

- [#4669](https://github.com/wso2/identity-apps/pull/4669) [`49e6a466b1`](https://github.com/wso2/identity-apps/commit/49e6a466b17f41cb3bd9d99a1997c40bb0936c1b) Thanks [@Lakshan-Banneheke](https://github.com/Lakshan-Banneheke)! - Fix label for back button on administrator user page

* [#4500](https://github.com/wso2/identity-apps/pull/4500) [`9ecc95eebd`](https://github.com/wso2/identity-apps/commit/9ecc95eebd43807e022f675075740cc7bf38c09a) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Fix the issues in the header logo section of My Account and Console

* Updated dependencies [[`5d602f7397`](https://github.com/wso2/identity-apps/commit/5d602f739726fa887340096a98cd838407c517c0), [`d2d53420be`](https://github.com/wso2/identity-apps/commit/d2d53420beb05e7ea9ab134ad7f506021da8c86e), [`49e6a466b1`](https://github.com/wso2/identity-apps/commit/49e6a466b17f41cb3bd9d99a1997c40bb0936c1b), [`9ecc95eebd`](https://github.com/wso2/identity-apps/commit/9ecc95eebd43807e022f675075740cc7bf38c09a)]:
  - @wso2is/react-components@2.0.17
  - @wso2is/i18n@2.0.42
  - @wso2is/theme@2.0.37

## 2.2.22

### Patch Changes

- [#4574](https://github.com/wso2/identity-apps/pull/4574) [`9260cecd00`](https://github.com/wso2/identity-apps/commit/9260cecd008a26d5d15596e943bf5a919a1d0c97) Thanks [@dasuni-30](https://github.com/dasuni-30)! - Change portugese-brazil to portugese-portugal in language dropdown

* [#4641](https://github.com/wso2/identity-apps/pull/4641) [`640820b3c6`](https://github.com/wso2/identity-apps/commit/640820b3c6daeefa415c76e5aa0fd37a3680b9f0) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Add deployment configs to conditionally enable/disable classic features

* Updated dependencies [[`9260cecd00`](https://github.com/wso2/identity-apps/commit/9260cecd008a26d5d15596e943bf5a919a1d0c97), [`640820b3c6`](https://github.com/wso2/identity-apps/commit/640820b3c6daeefa415c76e5aa0fd37a3680b9f0)]:
  - @wso2is/i18n@2.0.41
  - @wso2is/core@2.0.14
  - @wso2is/access-control@2.0.4
  - @wso2is/forms@2.0.1
  - @wso2is/react-components@2.0.16

## 2.2.21

### Patch Changes

- [#4629](https://github.com/wso2/identity-apps/pull/4629) [`9f35177e00`](https://github.com/wso2/identity-apps/commit/9f35177e00033796d44c97050402f8f8f88f94fd) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Fix the overlay issue on the login page timeout error message

* [#4559](https://github.com/wso2/identity-apps/pull/4559) [`17462364ba`](https://github.com/wso2/identity-apps/commit/17462364ba5f03e7c7aba1ef78df94812ca8ffc4) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Remove delete action of the `everyone` role

* Updated dependencies [[`9f35177e00`](https://github.com/wso2/identity-apps/commit/9f35177e00033796d44c97050402f8f8f88f94fd), [`17462364ba`](https://github.com/wso2/identity-apps/commit/17462364ba5f03e7c7aba1ef78df94812ca8ffc4)]:
  - @wso2is/theme@2.0.36
  - @wso2is/core@2.0.13

## 2.2.20

### Patch Changes

- [#4623](https://github.com/wso2/identity-apps/pull/4623) [`826163ef8a`](https://github.com/wso2/identity-apps/commit/826163ef8a87118577b5e093b9f95185c244ac21) Thanks [@Achintha444](https://github.com/Achintha444)! - (fix) enable custom user store managers

- Updated dependencies [[`826163ef8a`](https://github.com/wso2/identity-apps/commit/826163ef8a87118577b5e093b9f95185c244ac21)]:
  - @wso2is/theme@2.0.35

## 2.2.19

### Patch Changes

- [#4555](https://github.com/wso2/identity-apps/pull/4555) [`0535f1f945`](https://github.com/wso2/identity-apps/commit/0535f1f945600db877cf040796ce99d2f51a5d6f) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Fix UI issues in saml IDP settings tab

* [#4611](https://github.com/wso2/identity-apps/pull/4611) [`ce60d2efb1`](https://github.com/wso2/identity-apps/commit/ce60d2efb105b5558e802363fb123a02e80d2698) Thanks [@Achintha444](https://github.com/Achintha444)! - (fix) admin username not getting displaying properly in myaccount.

* Updated dependencies [[`0535f1f945`](https://github.com/wso2/identity-apps/commit/0535f1f945600db877cf040796ce99d2f51a5d6f)]:
  - @wso2is/theme@2.0.34
  - @wso2is/i18n@2.0.39

## 2.2.18

### Patch Changes

- [#4594](https://github.com/wso2/identity-apps/pull/4594) [`9c95fded1e`](https://github.com/wso2/identity-apps/commit/9c95fded1e1af7fe035bd0526805f14e82912e24) Thanks [@dasuni-30](https://github.com/dasuni-30)! - Bump my account version

- Updated dependencies [[`f61b7ad629`](https://github.com/wso2/identity-apps/commit/f61b7ad62974d7be55aa96bb0b2e2cdd5c80002c), [`3e305e7929`](https://github.com/wso2/identity-apps/commit/3e305e7929ea3c91a0dbf0b6dcd14f9940876ecd)]:
  - @wso2is/i18n@2.0.38

## 2.2.17

### Patch Changes

- [#4549](https://github.com/wso2/identity-apps/pull/4549) [`67b884e836`](https://github.com/wso2/identity-apps/commit/67b884e836e2a55d6147c43b0b4df72bc020f7ad) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Fix invalid error message in remote logging page

* [#4593](https://github.com/wso2/identity-apps/pull/4593) [`772196ccd8`](https://github.com/wso2/identity-apps/commit/772196ccd8815d73b8688dde15706732112fdb1a) Thanks [@Achintha444](https://github.com/Achintha444)! - (fix) Fix content of roles tabs in users and groups to convey that this tab is read only

- [#4598](https://github.com/wso2/identity-apps/pull/4598) [`60e9da3933`](https://github.com/wso2/identity-apps/commit/60e9da39331b754ed296130e4ffa9f06dc8f9743) Thanks [@Achintha444](https://github.com/Achintha444)! - (fix) add missing localization text in the account recovery panel in my account

- Updated dependencies [[`67b884e836`](https://github.com/wso2/identity-apps/commit/67b884e836e2a55d6147c43b0b4df72bc020f7ad), [`772196ccd8`](https://github.com/wso2/identity-apps/commit/772196ccd8815d73b8688dde15706732112fdb1a), [`60e9da3933`](https://github.com/wso2/identity-apps/commit/60e9da39331b754ed296130e4ffa9f06dc8f9743)]:
  - @wso2is/i18n@2.0.37

## 2.2.16

### Patch Changes

- [#4581](https://github.com/wso2/identity-apps/pull/4581) [`e0c4bf346f`](https://github.com/wso2/identity-apps/commit/e0c4bf346fd2c6ad6a63ba2196098d6ee8696a12) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Bump i18n module version

- Updated dependencies [[`e81a728ec2`](https://github.com/wso2/identity-apps/commit/e81a728ec287cf93a90882cff112f3a64bb1ab6e), [`e0c4bf346f`](https://github.com/wso2/identity-apps/commit/e0c4bf346fd2c6ad6a63ba2196098d6ee8696a12)]:
  - @wso2is/react-components@2.0.15
  - @wso2is/i18n@2.0.36

## 2.2.15

### Patch Changes

- [#4572](https://github.com/wso2/identity-apps/pull/4572) [`d6b83f8118`](https://github.com/wso2/identity-apps/commit/d6b83f8118c5ad0f25172366b93c053ead6c988a) Thanks [@Achintha444](https://github.com/Achintha444)! - Fix alignment issue in sub0org invited user list page

- Updated dependencies [[`d6b83f8118`](https://github.com/wso2/identity-apps/commit/d6b83f8118c5ad0f25172366b93c053ead6c988a), [`94edb8d036`](https://github.com/wso2/identity-apps/commit/94edb8d0360865c0d556487ddb4208c8a3206452)]:
  - @wso2is/theme@2.0.33
  - @wso2is/i18n@2.0.35

## 2.2.14

### Patch Changes

- [#4564](https://github.com/wso2/identity-apps/pull/4564) [`bc18db27a5`](https://github.com/wso2/identity-apps/commit/bc18db27a59d43ccb38f965899c0546c9816d2b7) Thanks [@nipunsampath](https://github.com/nipunsampath)! - Fix password patterns updated via console not being reflected in My Account and reset password window

* [#4560](https://github.com/wso2/identity-apps/pull/4560) [`7cff1f63fb`](https://github.com/wso2/identity-apps/commit/7cff1f63fb4c0caf14a6505c13490c4820a233b1) Thanks [@JeethJJ](https://github.com/JeethJJ)! - Make Backup Codes enabled by default

* Updated dependencies [[`bc18db27a5`](https://github.com/wso2/identity-apps/commit/bc18db27a59d43ccb38f965899c0546c9816d2b7), [`9ae04065e4`](https://github.com/wso2/identity-apps/commit/9ae04065e429f465e5085afeb7b9a59d01a2feb1)]:
  - @wso2is/core@2.0.12
  - @wso2is/i18n@2.0.34

## 2.2.13

### Patch Changes

- fix connections search issue

- Updated dependencies []:
  - @wso2is/react-components@2.0.14
  - @wso2is/theme@2.0.32

## 2.2.12

### Patch Changes

- [#4532](https://github.com/wso2/identity-apps/pull/4532) [`3db28dcd8e`](https://github.com/wso2/identity-apps/commit/3db28dcd8e78f16f3573bc26f42bee0ccd3a3ca3) Thanks [@shanggeeth](https://github.com/shanggeeth)! - Change disabled dropdown style for better UX

- Updated dependencies [[`3db28dcd8e`](https://github.com/wso2/identity-apps/commit/3db28dcd8e78f16f3573bc26f42bee0ccd3a3ca3)]:
  - @wso2is/theme@2.0.31

## 2.2.11

### Patch Changes

- [#4528](https://github.com/wso2/identity-apps/pull/4528) [`1b74de3e5b`](https://github.com/wso2/identity-apps/commit/1b74de3e5b08c5b0b33fe224be123fe09d7bb20a) Thanks [@bhagyasakalanka](https://github.com/bhagyasakalanka)! - Change wording in SMS/ Email provider.

- Updated dependencies [[`1b74de3e5b`](https://github.com/wso2/identity-apps/commit/1b74de3e5b08c5b0b33fe224be123fe09d7bb20a)]:
  - @wso2is/i18n@2.0.32

## 2.2.10

### Patch Changes

- [#4516](https://github.com/wso2/identity-apps/pull/4516) [`2fb7b58007`](https://github.com/wso2/identity-apps/commit/2fb7b58007edd8fd1ecb8a05be7a589a784e4a9c) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Fix danger zone text taking full width in medium and large screen sizes

* [#4526](https://github.com/wso2/identity-apps/pull/4526) [`352f7882bd`](https://github.com/wso2/identity-apps/commit/352f7882bd88c0b468a13df9aad3fbea08ffc455) Thanks [@Achintha444](https://github.com/Achintha444)! - Add self signup URL text to the branding.

* Updated dependencies [[`2fb7b58007`](https://github.com/wso2/identity-apps/commit/2fb7b58007edd8fd1ecb8a05be7a589a784e4a9c), [`352f7882bd`](https://github.com/wso2/identity-apps/commit/352f7882bd88c0b468a13df9aad3fbea08ffc455)]:
  - @wso2is/react-components@2.0.13
  - @wso2is/theme@2.0.30
  - @wso2is/i18n@2.0.31

## 2.2.9

### Patch Changes

- [#4507](https://github.com/wso2/identity-apps/pull/4507) [`b81948fe05`](https://github.com/wso2/identity-apps/commit/b81948fe050d5be8a8476090f30a791fd4b6b87d) Thanks [@AfraHussaindeen](https://github.com/AfraHussaindeen)! - Fix typo

* [#4499](https://github.com/wso2/identity-apps/pull/4499) [`92f29f6105`](https://github.com/wso2/identity-apps/commit/92f29f61051309c211178f03697e0c29ff164584) Thanks [@Rashmini](https://github.com/Rashmini)! - dd validation for email domain availability in organization discovery feature

* Updated dependencies [[`53764bfbe4`](https://github.com/wso2/identity-apps/commit/53764bfbe44a04e317fc6bc0c5e737366f5c7003), [`b81948fe05`](https://github.com/wso2/identity-apps/commit/b81948fe050d5be8a8476090f30a791fd4b6b87d), [`92f29f6105`](https://github.com/wso2/identity-apps/commit/92f29f61051309c211178f03697e0c29ff164584), [`1ed2c49041`](https://github.com/wso2/identity-apps/commit/1ed2c4904159252c6966202501b0943268a8586a)]:
  - @wso2is/i18n@2.0.30

## 2.2.8

### Patch Changes

- [#4493](https://github.com/wso2/identity-apps/pull/4493) [`216054b7ae`](https://github.com/wso2/identity-apps/commit/216054b7aebcaf52247eff618a7ed4f69d98d4ac) Thanks [@Achintha444](https://github.com/Achintha444)! - More details popover handled on hover

- Updated dependencies [[`216054b7ae`](https://github.com/wso2/identity-apps/commit/216054b7aebcaf52247eff618a7ed4f69d98d4ac)]:
  - @wso2is/core@2.0.11
  - @wso2is/theme@2.0.28

## 2.2.7

### Patch Changes

- [#4482](https://github.com/wso2/identity-apps/pull/4482) [`6a46abddbb`](https://github.com/wso2/identity-apps/commit/6a46abddbbd3d54c8c05f0ed32b787c1af4deeb0) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Fix danger zone subheader taking full width in medium and large screen sizes

- Updated dependencies [[`6a46abddbb`](https://github.com/wso2/identity-apps/commit/6a46abddbbd3d54c8c05f0ed32b787c1af4deeb0)]:
  - @wso2is/theme@2.0.27

## 2.2.6

### Patch Changes

- [#4481](https://github.com/wso2/identity-apps/pull/4481) [`8972f071cf`](https://github.com/wso2/identity-apps/commit/8972f071cfe5c844a759ca1278f5895855aeb6e2) Thanks [@Rashmini](https://github.com/Rashmini)! - Add email domain validation for organization discovery

* [#4479](https://github.com/wso2/identity-apps/pull/4479) [`65f3a79b4a`](https://github.com/wso2/identity-apps/commit/65f3a79b4a1cf85d0fc18928dbf8df1d7157ced7) Thanks [@asekawa](https://github.com/asekawa)! - Improve update message of Login and Registration section.

* Updated dependencies [[`8972f071cf`](https://github.com/wso2/identity-apps/commit/8972f071cfe5c844a759ca1278f5895855aeb6e2), [`65f3a79b4a`](https://github.com/wso2/identity-apps/commit/65f3a79b4a1cf85d0fc18928dbf8df1d7157ced7)]:
  - @wso2is/validation@2.0.2
  - @wso2is/i18n@2.0.29

## 2.2.5

### Patch Changes

- [#4460](https://github.com/wso2/identity-apps/pull/4460) [`1e515a6da6`](https://github.com/wso2/identity-apps/commit/1e515a6da610b6955d5d3b0ea4cc5413e7e640b3) Thanks [@AfraHussaindeen](https://github.com/AfraHussaindeen)! - Add multi-language support for fido specific components and fix bugs in fido related components

- Updated dependencies [[`1e515a6da6`](https://github.com/wso2/identity-apps/commit/1e515a6da610b6955d5d3b0ea4cc5413e7e640b3), [`e5cbb09265`](https://github.com/wso2/identity-apps/commit/e5cbb0926585b0589ea927691c6ff328c4ed1b8a), [`8318089363`](https://github.com/wso2/identity-apps/commit/831808936323c8241c93b0e582c31a3e2778adb9), [`abfc5e25ea`](https://github.com/wso2/identity-apps/commit/abfc5e25eaa7a4afd8d2063fd019e6147fc39021), [`eec164e767`](https://github.com/wso2/identity-apps/commit/eec164e767859c028e9ab5b7fd07e7b655a5fa86)]:
  - @wso2is/i18n@2.0.28
  - @wso2is/validation@2.0.1

## 2.2.4

### Patch Changes

- [#4458](https://github.com/wso2/identity-apps/pull/4458) [`2f2ea8dc9c`](https://github.com/wso2/identity-apps/commit/2f2ea8dc9c57e0c18fffe57d99a6103302ca92d2) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Release My Account 2.2.4

## 2.2.3

### Patch Changes

- [#4450](https://github.com/wso2/identity-apps/pull/4450) [`2f4cc56ff7`](https://github.com/wso2/identity-apps/commit/2f4cc56ff758960fe1ec4d85524dedca511cd246) Thanks [@NipuniBhagya](https://github.com/NipuniBhagya)! - Fix issue on the profile widget when organization name is provided

## 2.2.2

### Patch Changes

- [#4430](https://github.com/wso2/identity-apps/pull/4430) [`261ac530b3`](https://github.com/wso2/identity-apps/commit/261ac530b3b815f7f55267cd3e4209e66ae37f2a) Thanks [@NipuniBhagya](https://github.com/NipuniBhagya)! - Fix issue with accessing carbon.super tenanted path

## 2.2.1

### Patch Changes

- [#4413](https://github.com/wso2/identity-apps/pull/4413) [`33f3b751b9`](https://github.com/wso2/identity-apps/commit/33f3b751b9c071ff27de54648e816bff9b730316) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Trigger My Account release

## 2.2.0

### Minor Changes

- [#4403](https://github.com/wso2/identity-apps/pull/4403) [`dca4d34ad6`](https://github.com/wso2/identity-apps/commit/dca4d34ad67ffbe4d4a952edfa256aa1dd186cf5) Thanks [@NipuniBhagya](https://github.com/NipuniBhagya)! - Add support to the My Account to adopt the new Authz Runtime

## 2.1.14

### Patch Changes

- [#4404](https://github.com/wso2/identity-apps/pull/4404) [`8f53e4fccb`](https://github.com/wso2/identity-apps/commit/8f53e4fccb76ded393a41d5ffbf40754c95b059b) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Bump i18n module

- Updated dependencies [[`8f53e4fccb`](https://github.com/wso2/identity-apps/commit/8f53e4fccb76ded393a41d5ffbf40754c95b059b)]:
  - @wso2is/i18n@2.0.25

## 2.1.13

### Patch Changes

- [#4390](https://github.com/wso2/identity-apps/pull/4390) [`3216c6bc96`](https://github.com/wso2/identity-apps/commit/3216c6bc96a930a3ce016ac846808bafed017456) Thanks [@Rashmini](https://github.com/Rashmini)! - Bump oxygen-ui version to 1.6.2

- Updated dependencies [[`3216c6bc96`](https://github.com/wso2/identity-apps/commit/3216c6bc96a930a3ce016ac846808bafed017456)]:
  - @wso2is/react-components@2.0.12

## 2.1.12

### Patch Changes

- [#4156](https://github.com/wso2/identity-apps/pull/4156) [`3d726abaa2`](https://github.com/wso2/identity-apps/commit/3d726abaa2fe38081c647bec22d8333af8b48bb8) Thanks [@AfraHussaindeen](https://github.com/AfraHussaindeen)! - Integrate FIDO passkey enrollment during the authentication process, enabling its configuration as a primary, secondary factor along with giving prominence to "Passkey" while reducing the emphasis on "Security Key/Biometrics"

- Updated dependencies [[`9566504a92`](https://github.com/wso2/identity-apps/commit/9566504a9270c7805af809ea1087a95d53d338fb), [`3d726abaa2`](https://github.com/wso2/identity-apps/commit/3d726abaa2fe38081c647bec22d8333af8b48bb8)]:
  - @wso2is/i18n@2.0.23
  - @wso2is/react-components@2.0.11
  - @wso2is/access-control@2.0.3
  - @wso2is/theme@2.0.26
  - @wso2is/core@2.0.9

## 2.1.11

### Patch Changes

- [#4359](https://github.com/wso2/identity-apps/pull/4359) [`72b6c71250`](https://github.com/wso2/identity-apps/commit/72b6c71250161090c90ad46858a068316018e05c) Thanks [@Achintha444](https://github.com/Achintha444)! - fix `tenantDomain` not setting properly.

* [#4368](https://github.com/wso2/identity-apps/pull/4368) [`15f2bb0341`](https://github.com/wso2/identity-apps/commit/15f2bb0341d9f1b52f65a13e2074d220799c825e) Thanks [@Achintha444](https://github.com/Achintha444)! - update hasRequiredScopes function

- [#4367](https://github.com/wso2/identity-apps/pull/4367) [`905d37424a`](https://github.com/wso2/identity-apps/commit/905d37424a5ad496340332d2acd38cc2afbc2762) Thanks [@NipuniBhagya](https://github.com/NipuniBhagya)! - Fix my account setting section component issue

- Updated dependencies [[`825f22c6cb`](https://github.com/wso2/identity-apps/commit/825f22c6cbc2d68e5d574e120806ab557fb12e13), [`72b6c71250`](https://github.com/wso2/identity-apps/commit/72b6c71250161090c90ad46858a068316018e05c), [`15f2bb0341`](https://github.com/wso2/identity-apps/commit/15f2bb0341d9f1b52f65a13e2074d220799c825e), [`905d37424a`](https://github.com/wso2/identity-apps/commit/905d37424a5ad496340332d2acd38cc2afbc2762), [`a06dc54272`](https://github.com/wso2/identity-apps/commit/a06dc54272bce7720ee51e49be63f9c175cec4c2)]:
  - @wso2is/i18n@2.0.22
  - @wso2is/core@2.0.8
  - @wso2is/theme@2.0.25

## 2.1.10

### Patch Changes

- [#4182](https://github.com/wso2/identity-apps/pull/4182) [`a57e0d8773`](https://github.com/wso2/identity-apps/commit/a57e0d87739e4ebe8c358e54145688305159a665) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Addressed the problem where branding changes in the cookie policy were not being displayed.

- Updated dependencies [[`9d7867c224`](https://github.com/wso2/identity-apps/commit/9d7867c22480f92e07614d1b874efa1102dc71bb), [`a57e0d8773`](https://github.com/wso2/identity-apps/commit/a57e0d87739e4ebe8c358e54145688305159a665)]:
  - @wso2is/i18n@2.0.21
  - @wso2is/theme@2.0.24
  - @wso2is/core@2.0.7

## 2.1.9

### Patch Changes

- [#4255](https://github.com/wso2/identity-apps/pull/4255) [`0716ce8389`](https://github.com/wso2/identity-apps/commit/0716ce8389a7147aadb8f664c830cd96735854df) Thanks [@amanda-ariyaratne](https://github.com/amanda-ariyaratne)! - Add M2M template

- Updated dependencies [[`0716ce8389`](https://github.com/wso2/identity-apps/commit/0716ce8389a7147aadb8f664c830cd96735854df)]:
  - @wso2is/theme@2.0.22
  - @wso2is/i18n@2.0.15

## 2.1.8

### Patch Changes

- [#4305](https://github.com/wso2/identity-apps/pull/4305) [`0b0edf4707`](https://github.com/wso2/identity-apps/commit/0b0edf470794779de8e7a27b08c323c965772c2b) Thanks [@Achintha444](https://github.com/Achintha444)! - Complete role creation

- Updated dependencies [[`0b0edf4707`](https://github.com/wso2/identity-apps/commit/0b0edf470794779de8e7a27b08c323c965772c2b)]:
  - @wso2is/i18n@2.0.14
  - @wso2is/theme@2.0.21

## 2.1.7

### Patch Changes

- [#4297](https://github.com/wso2/identity-apps/pull/4297) [`990032d4d9`](https://github.com/wso2/identity-apps/commit/990032d4d9e4f2c0e711c6caacba19b5696ea30e) Thanks [@savindi7](https://github.com/savindi7)! - Revamp the UI of Login & Registration page

- Updated dependencies [[`990032d4d9`](https://github.com/wso2/identity-apps/commit/990032d4d9e4f2c0e711c6caacba19b5696ea30e)]:
  - @wso2is/react-components@2.0.9
  - @wso2is/theme@2.0.20
  - @wso2is/core@2.0.5
  - @wso2is/i18n@2.0.13

## 2.1.6

### Patch Changes

- [#4290](https://github.com/wso2/identity-apps/pull/4290) [`d32dfab48d`](https://github.com/wso2/identity-apps/commit/d32dfab48d2deb5ac94e5c056f018bb891b3b74b) Thanks [@Achintha444](https://github.com/Achintha444)! - Update the basic section of the role

- Updated dependencies [[`eeb2da4a7c`](https://github.com/wso2/identity-apps/commit/eeb2da4a7c57d8870e6d1aef37a4337a151e1e6c), [`d32dfab48d`](https://github.com/wso2/identity-apps/commit/d32dfab48d2deb5ac94e5c056f018bb891b3b74b)]:
  - @wso2is/i18n@2.0.12

## 2.1.5

### Patch Changes

- [#4278](https://github.com/wso2/identity-apps/pull/4278) [`8be0337845`](https://github.com/wso2/identity-apps/commit/8be03378456c5b8799fc3052e4b7a315b65f7013) Thanks [@Achintha444](https://github.com/Achintha444)! - Add permissions selection section to the create role interface

* [#4280](https://github.com/wso2/identity-apps/pull/4280) [`7ee4e2e360`](https://github.com/wso2/identity-apps/commit/7ee4e2e360f463be9b9ca72814e4ee90077995da) Thanks [@Achintha444](https://github.com/Achintha444)! - Update roles list interface

* Updated dependencies [[`8be0337845`](https://github.com/wso2/identity-apps/commit/8be03378456c5b8799fc3052e4b7a315b65f7013), [`7ee4e2e360`](https://github.com/wso2/identity-apps/commit/7ee4e2e360f463be9b9ca72814e4ee90077995da)]:
  - @wso2is/i18n@2.0.11
  - @wso2is/theme@2.0.18

## 2.1.4

### Patch Changes

- [#4275](https://github.com/wso2/identity-apps/pull/4275) [`c34909a7c1`](https://github.com/wso2/identity-apps/commit/c34909a7c10c3f9cc9bde49dba118ea384f8ba9e) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Fix the logo theme issue

* [#4274](https://github.com/wso2/identity-apps/pull/4274) [`aa6e1e6012`](https://github.com/wso2/identity-apps/commit/aa6e1e6012fea5ec6c04d54f4c6e6b17e268239e) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Add class for the `Reject All` button in the cookie banner

* Updated dependencies [[`c34909a7c1`](https://github.com/wso2/identity-apps/commit/c34909a7c10c3f9cc9bde49dba118ea384f8ba9e), [`aa6e1e6012`](https://github.com/wso2/identity-apps/commit/aa6e1e6012fea5ec6c04d54f4c6e6b17e268239e)]:
  - @wso2is/theme@2.0.17

## 2.1.3

### Patch Changes

- [#4266](https://github.com/wso2/identity-apps/pull/4266) [`d94fa3f961`](https://github.com/wso2/identity-apps/commit/d94fa3f9610eb933210e930a54499bdbf097c32b) Thanks [@Achintha444](https://github.com/Achintha444)! - Add create role UI

- Updated dependencies [[`583e0aa16a`](https://github.com/wso2/identity-apps/commit/583e0aa16a3ff394f62baa837e8be395557b7f70), [`ed53722390`](https://github.com/wso2/identity-apps/commit/ed5372239055ab28d75f9bb3630870cf4c0b4905), [`c0ea5f71e6`](https://github.com/wso2/identity-apps/commit/c0ea5f71e62471f207bca1e927eefa56cd3c224a), [`d94fa3f961`](https://github.com/wso2/identity-apps/commit/d94fa3f9610eb933210e930a54499bdbf097c32b), [`199144fe70`](https://github.com/wso2/identity-apps/commit/199144fe70a3a6a7167c5e97ecdd9cddec1f3d45)]:
  - @wso2is/i18n@2.0.10
  - @wso2is/theme@2.0.16

## 2.1.2

### Patch Changes

- [#4257](https://github.com/wso2/identity-apps/pull/4257) [`af417322fe`](https://github.com/wso2/identity-apps/commit/af417322fe54f8aba0e51893ca7bbf509f2d71f2) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Improve application name text to show full text

- Updated dependencies [[`af417322fe`](https://github.com/wso2/identity-apps/commit/af417322fe54f8aba0e51893ca7bbf509f2d71f2)]:
  - @wso2is/theme@2.0.15

## 2.1.1

### Patch Changes

- [#4249](https://github.com/wso2/identity-apps/pull/4249) [`2e7d5bee3a`](https://github.com/wso2/identity-apps/commit/2e7d5bee3a9d4d890a43a4bce137468608729147) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Fix some issues with remove default branding migrate.

## 2.1.0

### Minor Changes

- [#4226](https://github.com/wso2/identity-apps/pull/4226) [`2d6fbb97cd`](https://github.com/wso2/identity-apps/commit/2d6fbb97cd3bbfaeeee82d39a5d9e8ba65e011a9) Thanks [@madurangasiriwardena](https://github.com/madurangasiriwardena)! - Add organization display name in branding

### Patch Changes

- Updated dependencies [[`206d4a8436`](https://github.com/wso2/identity-apps/commit/206d4a8436d93683f59d2cffc818418073eb8825)]:
  - @wso2is/theme@2.0.13
  - @wso2is/i18n@2.0.8

## 2.0.14

### Patch Changes

- [#4220](https://github.com/wso2/identity-apps/pull/4220) [`7db6a4b05f`](https://github.com/wso2/identity-apps/commit/7db6a4b05fff7524f544c28855edd303c2f742c7) Thanks [@brionmario](https://github.com/brionmario)! - Add Text based UI

* [#4212](https://github.com/wso2/identity-apps/pull/4212) [`0790c25dce`](https://github.com/wso2/identity-apps/commit/0790c25dce7f70a8e222dbc9919c9e595074fe4c) Thanks [@Achintha444](https://github.com/Achintha444)! - Updated the UIs of the assign groups and assign roles interfaces.

* Updated dependencies [[`7db6a4b05f`](https://github.com/wso2/identity-apps/commit/7db6a4b05fff7524f544c28855edd303c2f742c7), [`459c9713fb`](https://github.com/wso2/identity-apps/commit/459c9713fb7943244682c632b7ac0b9245874b40), [`0790c25dce`](https://github.com/wso2/identity-apps/commit/0790c25dce7f70a8e222dbc9919c9e595074fe4c), [`35c5f3bb9c`](https://github.com/wso2/identity-apps/commit/35c5f3bb9c160940cd8db6ceca95540bf4b6d8dd)]:
  - @wso2is/react-components@2.0.7
  - @wso2is/theme@2.0.12
  - @wso2is/i18n@2.0.7
  - @wso2is/core@2.0.4

## 2.0.13

### Patch Changes

- [#4214](https://github.com/wso2/identity-apps/pull/4214) [`d0a7d166f9`](https://github.com/wso2/identity-apps/commit/d0a7d166f955d733f664ddc9d94cedebf460fff1) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Fix issues with handling empty app basename

## 2.0.12

### Patch Changes

- [#4128](https://github.com/wso2/identity-apps/pull/4128) [`e8f4db20c0`](https://github.com/wso2/identity-apps/commit/e8f4db20c094972249df1fff8d6772225433699e) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Update the pre-loader components to support branding changes

## 2.0.11

### Patch Changes

- [#4179](https://github.com/wso2/identity-apps/pull/4179) [`b2bfe06334`](https://github.com/wso2/identity-apps/commit/b2bfe06334e5f860239cca76dcf1d456f9ecd62d) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Change theme storing variable names in localstorage

## 2.0.10

### Patch Changes

- [#4160](https://github.com/wso2/identity-apps/pull/4160) [`011b6fcab1`](https://github.com/wso2/identity-apps/commit/011b6fcab11329116957ca9bc00265dcb6bc9e96) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Bring Chinese and Japanese language support

* [#4160](https://github.com/wso2/identity-apps/pull/4160) [`011b6fcab1`](https://github.com/wso2/identity-apps/commit/011b6fcab11329116957ca9bc00265dcb6bc9e96) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Improve i18n support for My Account app

* Updated dependencies [[`011b6fcab1`](https://github.com/wso2/identity-apps/commit/011b6fcab11329116957ca9bc00265dcb6bc9e96), [`011b6fcab1`](https://github.com/wso2/identity-apps/commit/011b6fcab11329116957ca9bc00265dcb6bc9e96), [`011b6fcab1`](https://github.com/wso2/identity-apps/commit/011b6fcab11329116957ca9bc00265dcb6bc9e96), [`011b6fcab1`](https://github.com/wso2/identity-apps/commit/011b6fcab11329116957ca9bc00265dcb6bc9e96)]:
  - @wso2is/theme@2.0.8
  - @wso2is/i18n@2.0.6
  - @wso2is/react-components@2.0.5

## 2.0.9

### Patch Changes

- [#4166](https://github.com/wso2/identity-apps/pull/4166) [`337db8ebb6`](https://github.com/wso2/identity-apps/commit/337db8ebb6edc052f57f8678da622f322496886d) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Update missing dependency in dynamic-forms module

## 2.0.8

### Patch Changes

- [#4153](https://github.com/wso2/identity-apps/pull/4153) [`f1e6dbe8c5`](https://github.com/wso2/identity-apps/commit/f1e6dbe8c513f868a04df680fbc6aeff366bab71) Thanks [@Yasasr1](https://github.com/Yasasr1)! - bump react-sdk version

* [#4150](https://github.com/wso2/identity-apps/pull/4150) [`51833efb2f`](https://github.com/wso2/identity-apps/commit/51833efb2f505217b83b457d502031b978c57d0e) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Improvements and Bug fixes

* Updated dependencies [[`f1e6dbe8c5`](https://github.com/wso2/identity-apps/commit/f1e6dbe8c513f868a04df680fbc6aeff366bab71), [`6653bac2ef`](https://github.com/wso2/identity-apps/commit/6653bac2ef53bd770a30786f67fab6f2776405f2), [`51833efb2f`](https://github.com/wso2/identity-apps/commit/51833efb2f505217b83b457d502031b978c57d0e)]:
  - @wso2is/core@2.0.3
  - @wso2is/react-components@2.0.4
  - @wso2is/theme@2.0.6
  - @wso2is/i18n@2.0.5

## 2.0.7

### Patch Changes

- [#4127](https://github.com/wso2/identity-apps/pull/4127) [`e09ada60b1`](https://github.com/wso2/identity-apps/commit/e09ada60b1b1f5ae47a47ae3007f0974d79dc690) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Add a startup config file to store the config variables.
  Fix the logout issue of tenanted myaccount login.
  Update the development server config to support IS.
- Updated dependencies [[`b75e9fa2fc`](https://github.com/wso2/identity-apps/commit/b75e9fa2fc01bb8424a5bc3c3882c494a45e7530), [`9e75f3f3f1`](https://github.com/wso2/identity-apps/commit/9e75f3f3f170938319aa6d4c0f3b9a63d2bd3bd7)]:
  - @wso2is/theme@2.0.5
  - @wso2is/i18n@2.0.4

## 2.0.6

### Patch Changes

- [#4135](https://github.com/wso2/identity-apps/pull/4135) [`9bb63bf50e`](https://github.com/wso2/identity-apps/commit/9bb63bf50e805d423d8094cb79a9b0d125041255) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Improvements and bug fixes

- Updated dependencies [[`9bb63bf50e`](https://github.com/wso2/identity-apps/commit/9bb63bf50e805d423d8094cb79a9b0d125041255)]:
  - @wso2is/theme@2.0.4
  - @wso2is/core@2.0.2
  - @wso2is/i18n@2.0.2
  - @wso2is/react-components@2.0.3

## 2.0.5

### Patch Changes

- [#4122](https://github.com/wso2/identity-apps/pull/4122) [`43443daa55`](https://github.com/wso2/identity-apps/commit/43443daa5566e30b5fdcf8e44918af5457c28b65) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Bump myaccount theme version

## 2.0.4

### Patch Changes

- [#4105](https://github.com/wso2/identity-apps/pull/4105) [`b8389d6800`](https://github.com/wso2/identity-apps/commit/b8389d680042502b46b8cc1ad6b6740583b962c6) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Unify My Account app between Asgardeo and IS

- Updated dependencies [[`b8389d6800`](https://github.com/wso2/identity-apps/commit/b8389d680042502b46b8cc1ad6b6740583b962c6)]:
  - @wso2is/theme@2.0.2
  - @wso2is/core@2.0.1

## 2.0.3

### Patch Changes

- [#4108](https://github.com/wso2/identity-apps/pull/4108) [`cc28e9826c`](https://github.com/wso2/identity-apps/commit/cc28e9826c94e93af6aaefd02d597e32d4008103) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Remove nx module.

## 2.0.2

### Patch Changes

- [#4081](https://github.com/wso2/identity-apps/pull/4081) [`d291c9d5ee`](https://github.com/wso2/identity-apps/commit/d291c9d5ee63cbf257c85f377d396bd0c8bd2b9b) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Fix issues with external links

- Updated dependencies [[`d291c9d5ee`](https://github.com/wso2/identity-apps/commit/d291c9d5ee63cbf257c85f377d396bd0c8bd2b9b)]:
  - @wso2is/react-components@2.0.2
  - @wso2is/i18n@2.0.1

## 2.0.1

### Patch Changes

- [#4087](https://github.com/wso2/identity-apps/pull/4087) [`ff494a5fce`](https://github.com/wso2/identity-apps/commit/ff494a5fcedfb2303a77d991a1e2b0183bdd55b1) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Initial release
