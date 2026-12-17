# @wso2is/admin.flow-builder-core.v1

## 0.18.2

### Patch Changes

- [#11044](https://github.com/wso2/identity-apps/pull/11044) [`2d35f8fdb1b920f034c92944c67077346db83782`](https://github.com/wso2/identity-apps/commit/2d35f8fdb1b920f034c92944c67077346db83782) Thanks [@pamodaaw](https://github.com/pamodaaw)! - Require the action code on the Authsignal node of flows

## 0.18.1

### Patch Changes

- [#10951](https://github.com/wso2/identity-apps/pull/10951) [`701e71ac48b6908b4dcb0b80ed402ca5a879dc4b`](https://github.com/wso2/identity-apps/commit/701e71ac48b6908b4dcb0b80ed402ca5a879dc4b) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Show the allow My Account setting of the user verification step only in the device registration flow builder

## 0.18.0

### Minor Changes

- [#10930](https://github.com/wso2/identity-apps/pull/10930) [`46fff723a942f682784140f5042679959d9c8c9e`](https://github.com/wso2/identity-apps/commit/46fff723a942f682784140f5042679959d9c8c9e) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Add self device registration through the device registration flow

### Patch Changes

- Updated dependencies [[`46fff723a942f682784140f5042679959d9c8c9e`](https://github.com/wso2/identity-apps/commit/46fff723a942f682784140f5042679959d9c8c9e)]:
  - @wso2is/admin.flows.v1@1.3.0
  - @wso2is/admin.core.v1@2.65.0
  - @wso2is/admin.branding.v1@2.34.1
  - @wso2is/admin.registration-flow-builder.v1@0.16.4

## 0.17.3

### Patch Changes

- [#10914](https://github.com/wso2/identity-apps/pull/10914) [`e9c25aaf38accfd6cb035a1c3ead9604357130c3`](https://github.com/wso2/identity-apps/commit/e9c25aaf38accfd6cb035a1c3ead9604357130c3) Thanks [@ashanthamara](https://github.com/ashanthamara)! - Offer only the operators that suit the data type of a flow header or runtime value in rule conditions

- Updated dependencies [[`e9c25aaf38accfd6cb035a1c3ead9604357130c3`](https://github.com/wso2/identity-apps/commit/e9c25aaf38accfd6cb035a1c3ead9604357130c3)]:
  - @wso2is/admin.rules.v1@0.7.56

## 0.17.2

### Patch Changes

- [#10880](https://github.com/wso2/identity-apps/pull/10880) [`92cf6f53da9344cb90aa28146c9bdafe337bf9e3`](https://github.com/wso2/identity-apps/commit/92cf6f53da9344cb90aa28146c9bdafe337bf9e3) Thanks [@ashanthamara](https://github.com/ashanthamara)! - Let flow extensions read a flow's runtime values and request headers, and write runtime values, configured per flow type in the access configuration and from the flow extension step of the flow builder

* [#10880](https://github.com/wso2/identity-apps/pull/10880) [`92cf6f53da9344cb90aa28146c9bdafe337bf9e3`](https://github.com/wso2/identity-apps/commit/92cf6f53da9344cb90aa28146c9bdafe337bf9e3) Thanks [@ashanthamara](https://github.com/ashanthamara)! - Let flow extensions read the organization a registration flow onboards, in the access configuration and from the flow extension step of the flow builder

## 0.17.1

### Patch Changes

- [#10907](https://github.com/wso2/identity-apps/pull/10907) [`ffecc5aeebd6eea61768b1afc6d00862664aa348`](https://github.com/wso2/identity-apps/commit/ffecc5aeebd6eea61768b1afc6d00862664aa348) Thanks [@RovinKYK](https://github.com/RovinKYK)! - Translate the time units in the user verification and flow handoff properties

## 0.17.0

### Minor Changes

- [#10898](https://github.com/wso2/identity-apps/pull/10898) [`89d2dc5c4f601e2bea343ff4c598ccf39061d97e`](https://github.com/wso2/identity-apps/commit/89d2dc5c4f601e2bea343ff4c598ccf39061d97e) Thanks [@RovinKYK](https://github.com/RovinKYK)! - Add user verification, flow handoff and user resolve factor validation to the flow builder core

### Patch Changes

- Updated dependencies [[`89d2dc5c4f601e2bea343ff4c598ccf39061d97e`](https://github.com/wso2/identity-apps/commit/89d2dc5c4f601e2bea343ff4c598ccf39061d97e)]:
  - @wso2is/admin.flows.v1@1.1.0
  - @wso2is/admin.branding.v1@2.32.182
  - @wso2is/admin.core.v1@2.63.7
  - @wso2is/admin.registration-flow-builder.v1@0.16.3

## 0.16.2

### Patch Changes

- [#10900](https://github.com/wso2/identity-apps/pull/10900) [`ff600bfc0d7f31b9e3bfbc851612a61ebffe9f0a`](https://github.com/wso2/identity-apps/commit/ff600bfc0d7f31b9e3bfbc851612a61ebffe9f0a) Thanks [@ashanthamara](https://github.com/ashanthamara)! - Allow only the array of strings data type for flow headers

- Updated dependencies [[`ff600bfc0d7f31b9e3bfbc851612a61ebffe9f0a`](https://github.com/wso2/identity-apps/commit/ff600bfc0d7f31b9e3bfbc851612a61ebffe9f0a)]:
  - @wso2is/admin.registration-flow-builder.v1@0.16.2

## 0.16.1

### Patch Changes

- [#10787](https://github.com/wso2/identity-apps/pull/10787) [`6f9d70514f7abb0bc92e0a31e02e6725927e5fff`](https://github.com/wso2/identity-apps/commit/6f9d70514f7abb0bc92e0a31e02e6725927e5fff) Thanks [@pamodaaw](https://github.com/pamodaaw)! - Add a properties panel to configure the Authsignal action code of an Authsignal executor step, shown only when the Authsignal connector is deployed

- Updated dependencies [[`6f9d70514f7abb0bc92e0a31e02e6725927e5fff`](https://github.com/wso2/identity-apps/commit/6f9d70514f7abb0bc92e0a31e02e6725927e5fff)]:
  - @wso2is/admin.registration-flow-builder.v1@0.16.1

## 0.16.0

### Minor Changes

- [#10890](https://github.com/wso2/identity-apps/pull/10890) [`575de49e6d88789969d548c53cd8683d7186c749`](https://github.com/wso2/identity-apps/commit/575de49e6d88789969d548c53cd8683d7186c749) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Register another device by scanning a QR code and entering the pairing code shown on it. Add a QR code component, per-phase component rules and device registration widgets and templates to the flow builders.

### Patch Changes

- Updated dependencies [[`575de49e6d88789969d548c53cd8683d7186c749`](https://github.com/wso2/identity-apps/commit/575de49e6d88789969d548c53cd8683d7186c749)]:
  - @wso2is/admin.registration-flow-builder.v1@0.16.0
  - @wso2is/admin.branding.v1@2.32.181
  - @wso2is/admin.core.v1@2.63.6
  - @wso2is/admin.flows.v1@1.0.186

## 0.15.1

### Patch Changes

- [#10854](https://github.com/wso2/identity-apps/pull/10854) [`fd5b880c14df007f45fdeb73765348c437326049`](https://github.com/wso2/identity-apps/commit/fd5b880c14df007f45fdeb73765348c437326049) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Hide device policy management in sub-organizations and show the device registration step's policy as read-only there.

## 0.15.0

### Minor Changes

- [#10838](https://github.com/wso2/identity-apps/pull/10838) [`c894cac48f1f9682f0718d71742986c10c0701b5`](https://github.com/wso2/identity-apps/commit/c894cac48f1f9682f0718d71742986c10c0701b5) Thanks [@ashanthamara](https://github.com/ashanthamara)! - Add flow variables for headers and runtime values, with an A/B testing key in the accounts portal

### Patch Changes

- Updated dependencies [[`c894cac48f1f9682f0718d71742986c10c0701b5`](https://github.com/wso2/identity-apps/commit/c894cac48f1f9682f0718d71742986c10c0701b5)]:
  - @wso2is/admin.core.v1@2.63.2
  - @wso2is/admin.registration-flow-builder.v1@0.15.0
  - @wso2is/admin.branding.v1@2.32.179
  - @wso2is/admin.flows.v1@1.0.185

## 0.14.0

### Minor Changes

- [#10835](https://github.com/wso2/identity-apps/pull/10835) [`eeacfebf1353235777742e170ea2f21b8e7e7471`](https://github.com/wso2/identity-apps/commit/eeacfebf1353235777742e170ea2f21b8e7e7471) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Add device policy selection, authentication validation and a starter template for the device registration step in the registration flow builders

### Patch Changes

- Updated dependencies [[`eeacfebf1353235777742e170ea2f21b8e7e7471`](https://github.com/wso2/identity-apps/commit/eeacfebf1353235777742e170ea2f21b8e7e7471)]:
  - @wso2is/admin.registration-flow-builder.v1@0.14.0
  - @wso2is/admin.branding.v1@2.32.178
  - @wso2is/admin.core.v1@2.63.1
  - @wso2is/admin.flows.v1@1.0.184

## 0.13.1

### Patch Changes

- [#10804](https://github.com/wso2/identity-apps/pull/10804) [`4c99902b93e4e51aa3756b9c342b7a667f5327db`](https://github.com/wso2/identity-apps/commit/4c99902b93e4e51aa3756b9c342b7a667f5327db) Thanks [@Mahima-Sanketh-Git](https://github.com/Mahima-Sanketh-Git)! - Show the required indicator on radio group labels in the registration flow designer and signup page.

## 0.13.0

### Minor Changes

- [#10784](https://github.com/wso2/identity-apps/pull/10784) [`82708b9dd3a1b64b899c0149b8f7d08b248bd62f`](https://github.com/wso2/identity-apps/commit/82708b9dd3a1b64b899c0149b8f7d08b248bd62f) Thanks [@ashanthamara](https://github.com/ashanthamara)! - Add decision steps to the flow builder, which route a flow to one of its branches by rules on the flow's data

### Patch Changes

- Updated dependencies [[`82708b9dd3a1b64b899c0149b8f7d08b248bd62f`](https://github.com/wso2/identity-apps/commit/82708b9dd3a1b64b899c0149b8f7d08b248bd62f)]:
  - @wso2is/admin.core.v1@2.61.2
  - @wso2is/admin.registration-flow-builder.v1@0.13.0
  - @wso2is/admin.rules.v1@0.7.54
  - @wso2is/admin.branding.v1@2.32.177
  - @wso2is/admin.flows.v1@1.0.183

## 0.12.0

### Minor Changes

- [#10746](https://github.com/wso2/identity-apps/pull/10746) [`15dfc4d39d846c90072e69d8759eeac0f216e5d4`](https://github.com/wso2/identity-apps/commit/15dfc4d39d846c90072e69d8759eeac0f216e5d4) Thanks [@Mahima-Sanketh-Git](https://github.com/Mahima-Sanketh-Git)! - Add organization onboarding fields, provisioning settings, role selection, and organization attribute selection in flow-extension access configuration.

### Patch Changes

- Updated dependencies [[`15dfc4d39d846c90072e69d8759eeac0f216e5d4`](https://github.com/wso2/identity-apps/commit/15dfc4d39d846c90072e69d8759eeac0f216e5d4)]:
  - @wso2is/admin.registration-flow-builder.v1@0.12.0
  - @wso2is/admin.branding.v1@2.32.176
  - @wso2is/admin.core.v1@2.61.1
  - @wso2is/admin.flows.v1@1.0.182

## 0.11.0

### Minor Changes

- [#10615](https://github.com/wso2/identity-apps/pull/10615) [`48bc2416dfc2a2e40699f1fd8e95ddd4893e0a11`](https://github.com/wso2/identity-apps/commit/48bc2416dfc2a2e40699f1fd8e95ddd4893e0a11) Thanks [@Zeta201](https://github.com/Zeta201)! - Add UI implementation for OpenID4VP digital wallet authentication, including presentation definitions management, trusted issuer configuration, digital wallet connection wizard, and flow builder canvas support.

### Patch Changes

- Updated dependencies [[`48bc2416dfc2a2e40699f1fd8e95ddd4893e0a11`](https://github.com/wso2/identity-apps/commit/48bc2416dfc2a2e40699f1fd8e95ddd4893e0a11)]:
  - @wso2is/admin.core.v1@2.60.0
  - @wso2is/admin.registration-flow-builder.v1@0.11.0
  - @wso2is/admin.branding.v1@2.32.174
  - @wso2is/admin.flows.v1@1.0.181

## 0.10.224

### Patch Changes

- [#10607](https://github.com/wso2/identity-apps/pull/10607) [`92f04ea2aeb793dd159c54ef93c4c3fd1a33c2ed`](https://github.com/wso2/identity-apps/commit/92f04ea2aeb793dd159c54ef93c4c3fd1a33c2ed) Thanks [@VIHANGAGIT](https://github.com/VIHANGAGIT)! - Resolve steps in flow builder for dynamically registered executors from /dropins

- Updated dependencies [[`92f04ea2aeb793dd159c54ef93c4c3fd1a33c2ed`](https://github.com/wso2/identity-apps/commit/92f04ea2aeb793dd159c54ef93c4c3fd1a33c2ed)]:
  - @wso2is/admin.registration-flow-builder.v1@0.10.178

## 0.10.223

### Patch Changes

- [#10551](https://github.com/wso2/identity-apps/pull/10551) [`1f92355a3f9d099148c1595b0e5c05b1c247e44c`](https://github.com/wso2/identity-apps/commit/1f92355a3f9d099148c1595b0e5c05b1c247e44c) Thanks [@hwupathum](https://github.com/hwupathum)! - Remove policy from the steps

## 0.10.222

### Patch Changes

- [#10430](https://github.com/wso2/identity-apps/pull/10430) [`4ebf145fc3bd1b76f5304ea1d374023fd2859a5a`](https://github.com/wso2/identity-apps/commit/4ebf145fc3bd1b76f5304ea1d374023fd2859a5a) Thanks [@Mahima-Sanketh-Git](https://github.com/Mahima-Sanketh-Git)! - Add support for configuring link target behavior in Rich Text Editor

- Updated dependencies [[`4ebf145fc3bd1b76f5304ea1d374023fd2859a5a`](https://github.com/wso2/identity-apps/commit/4ebf145fc3bd1b76f5304ea1d374023fd2859a5a)]:
  - @wso2is/admin.registration-flow-builder.v1@0.10.177

## 0.10.221

### Patch Changes

- [#10537](https://github.com/wso2/identity-apps/pull/10537) [`9e230b44cbf1d8852af9cb3c02bbe8bb526b19ac`](https://github.com/wso2/identity-apps/commit/9e230b44cbf1d8852af9cb3c02bbe8bb526b19ac) Thanks [@KD23243](https://github.com/KD23243)! - Add flow extension step support to password recovery and ask password flow builders

## 0.10.220

### Patch Changes

- [#10440](https://github.com/wso2/identity-apps/pull/10440) [`345c029afc01616dfc1e6b799c832b2d95218bc8`](https://github.com/wso2/identity-apps/commit/345c029afc01616dfc1e6b799c832b2d95218bc8) Thanks [@dannguyen24](https://github.com/dannguyen24)! - Replace inline array default props with module-level constants to prevent unnecessary re-renders

- Updated dependencies [[`345c029afc01616dfc1e6b799c832b2d95218bc8`](https://github.com/wso2/identity-apps/commit/345c029afc01616dfc1e6b799c832b2d95218bc8)]:
  - @wso2is/core@2.13.6

## 0.10.219

### Patch Changes

- [#10375](https://github.com/wso2/identity-apps/pull/10375) [`3c89aa4a568dd851faffa49a5e0cfe53f8191dd5`](https://github.com/wso2/identity-apps/commit/3c89aa4a568dd851faffa49a5e0cfe53f8191dd5) Thanks [@hwupathum](https://github.com/hwupathum)! - Add default policies UI

- Updated dependencies [[`3c89aa4a568dd851faffa49a5e0cfe53f8191dd5`](https://github.com/wso2/identity-apps/commit/3c89aa4a568dd851faffa49a5e0cfe53f8191dd5)]:
  - @wso2is/admin.branding.v1@2.32.169
  - @wso2is/admin.core.v1@2.57.18
  - @wso2is/admin.registration-flow-builder.v1@0.10.176
  - @wso2is/common.consents.v1@1.0.3

## 0.10.218

### Patch Changes

- [#10350](https://github.com/wso2/identity-apps/pull/10350) [`2282759fcffa31ca2d3ec513f353aaed00700185`](https://github.com/wso2/identity-apps/commit/2282759fcffa31ca2d3ec513f353aaed00700185) Thanks [@ImalshaD](https://github.com/ImalshaD)! - Add user_identifier to flow builder.

- Updated dependencies [[`2282759fcffa31ca2d3ec513f353aaed00700185`](https://github.com/wso2/identity-apps/commit/2282759fcffa31ca2d3ec513f353aaed00700185), [`719f2bb79f04803d0fa0c74206f0d326bac10f55`](https://github.com/wso2/identity-apps/commit/719f2bb79f04803d0fa0c74206f0d326bac10f55)]:
  - @wso2is/admin.registration-flow-builder.v1@0.10.175
  - @wso2is/common.branding.v1@2.28.5

## 0.10.217

### Patch Changes

- [#10329](https://github.com/wso2/identity-apps/pull/10329) [`3b9b7c925601820a0105f0c016bb288cfda2f5b0`](https://github.com/wso2/identity-apps/commit/3b9b7c925601820a0105f0c016bb288cfda2f5b0) Thanks [@hwupathum](https://github.com/hwupathum)! - Add preference management management UI

- Updated dependencies [[`3b9b7c925601820a0105f0c016bb288cfda2f5b0`](https://github.com/wso2/identity-apps/commit/3b9b7c925601820a0105f0c016bb288cfda2f5b0)]:
  - @wso2is/admin.registration-flow-builder.v1@0.10.174
  - @wso2is/common.consents.v1@1.0.2

## 0.10.216

### Patch Changes

- [#10337](https://github.com/wso2/identity-apps/pull/10337) [`c8c969f9b91d34a4a08ff828f1da38aab7f1c918`](https://github.com/wso2/identity-apps/commit/c8c969f9b91d34a4a08ff828f1da38aab7f1c918) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Fix the issue where the last dropped node ID is missing from the last accessed resource

## 0.10.215

### Patch Changes

- [#10331](https://github.com/wso2/identity-apps/pull/10331) [`b0fbf72335c6dcb6790f62a6e7bcc3c8e2b7407a`](https://github.com/wso2/identity-apps/commit/b0fbf72335c6dcb6790f62a6e7bcc3c8e2b7407a) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Introduce in flow extension configuration support to registration flow builder

- Updated dependencies [[`b0fbf72335c6dcb6790f62a6e7bcc3c8e2b7407a`](https://github.com/wso2/identity-apps/commit/b0fbf72335c6dcb6790f62a6e7bcc3c8e2b7407a)]:
  - @wso2is/admin.core.v1@2.57.14
  - @wso2is/admin.registration-flow-builder.v1@0.10.173

## 0.10.214

### Patch Changes

- [#10286](https://github.com/wso2/identity-apps/pull/10286) [`ae1042b0dc0214dd9a5fbddb9d1b05194cb814c0`](https://github.com/wso2/identity-apps/commit/ae1042b0dc0214dd9a5fbddb9d1b05194cb814c0) Thanks [@hwupathum](https://github.com/hwupathum)! - Add consent management related features

- Updated dependencies [[`ae1042b0dc0214dd9a5fbddb9d1b05194cb814c0`](https://github.com/wso2/identity-apps/commit/ae1042b0dc0214dd9a5fbddb9d1b05194cb814c0)]:
  - @wso2is/common.consents.v1@1.0.0
  - @wso2is/admin.branding.v1@2.32.168
  - @wso2is/admin.core.v1@2.57.10
  - @wso2is/admin.registration-flow-builder.v1@0.10.172
  - @wso2is/common.branding.v1@2.28.4

## 0.10.213

### Patch Changes

- [#10165](https://github.com/wso2/identity-apps/pull/10165) [`35bba067316090595ee02b61d3f9d2c262e31909`](https://github.com/wso2/identity-apps/commit/35bba067316090595ee02b61d3f9d2c262e31909) Thanks [@github-actions](https://github.com/apps/github-actions)! - Add radio button support in flow composer

## 0.10.212

### Patch Changes

- [#10219](https://github.com/wso2/identity-apps/pull/10219) [`783edc1aa96f58facf455b05d204b3bb066ba65c`](https://github.com/wso2/identity-apps/commit/783edc1aa96f58facf455b05d204b3bb066ba65c) Thanks [@NotoriousTechWorker](https://github.com/NotoriousTechWorker)! - Remove duplicate exports

- Updated dependencies [[`783edc1aa96f58facf455b05d204b3bb066ba65c`](https://github.com/wso2/identity-apps/commit/783edc1aa96f58facf455b05d204b3bb066ba65c)]:
  - @wso2is/admin.registration-flow-builder.v1@0.10.171
  - @wso2is/admin.claims.v1@2.31.2
  - @wso2is/admin.core.v1@2.57.6

## 0.10.211

### Patch Changes

- [#10197](https://github.com/wso2/identity-apps/pull/10197) [`efdbe1f5d9b50bb492883db7f39c8b4c858c6423`](https://github.com/wso2/identity-apps/commit/efdbe1f5d9b50bb492883db7f39c8b4c858c6423) Thanks [@NotoriousTechWorker](https://github.com/NotoriousTechWorker)! - Remove unused dependencies

- Updated dependencies [[`efdbe1f5d9b50bb492883db7f39c8b4c858c6423`](https://github.com/wso2/identity-apps/commit/efdbe1f5d9b50bb492883db7f39c8b4c858c6423)]:
  - @wso2is/admin.organizations.v1@2.28.4
  - @wso2is/admin.branding.v1@2.32.167
  - @wso2is/admin.claims.v1@2.31.1
  - @wso2is/admin.flows.v1@1.0.180
  - @wso2is/admin.core.v1@2.57.3

## 0.10.210

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.166
  - @wso2is/admin.core.v1@2.57.1
  - @wso2is/admin.flows.v1@1.0.179
  - @wso2is/admin.registration-flow-builder.v1@0.10.170

## 0.10.209

### Patch Changes

- Updated dependencies [[`13a622370c3a3aaa07dadd0bec22ceb9ff486fea`](https://github.com/wso2/identity-apps/commit/13a622370c3a3aaa07dadd0bec22ceb9ff486fea)]:
  - @wso2is/admin.core.v1@2.57.0
  - @wso2is/common.ai.v1@2.28.0
  - @wso2is/core@2.13.0
  - @wso2is/admin.branding.v1@2.32.165
  - @wso2is/admin.flows.v1@1.0.178
  - @wso2is/admin.registration-flow-builder.v1@0.10.169

## 0.10.208

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.164
  - @wso2is/admin.core.v1@2.56.1
  - @wso2is/admin.flows.v1@1.0.177
  - @wso2is/admin.registration-flow-builder.v1@0.10.168

## 0.10.207

### Patch Changes

- Updated dependencies [[`793c5bde494bdde069a0fbc0b5311d279938ceb9`](https://github.com/wso2/identity-apps/commit/793c5bde494bdde069a0fbc0b5311d279938ceb9), [`3ab81080396569cab60e5e4b52d8715b54d9ef67`](https://github.com/wso2/identity-apps/commit/3ab81080396569cab60e5e4b52d8715b54d9ef67)]:
  - @wso2is/admin.core.v1@2.56.0
  - @wso2is/admin.organizations.v1@2.28.3
  - @wso2is/admin.branding.v1@2.32.163
  - @wso2is/admin.flows.v1@1.0.176
  - @wso2is/admin.registration-flow-builder.v1@0.10.167

## 0.10.206

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.flows.v1@1.0.175
  - @wso2is/admin.branding.v1@2.32.162
  - @wso2is/admin.core.v1@2.55.29
  - @wso2is/admin.registration-flow-builder.v1@0.10.166

## 0.10.205

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.55.28
  - @wso2is/admin.branding.v1@2.32.161
  - @wso2is/admin.flows.v1@1.0.174
  - @wso2is/admin.registration-flow-builder.v1@0.10.165

## 0.10.204

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.flows.v1@1.0.173
  - @wso2is/admin.branding.v1@2.32.160
  - @wso2is/admin.core.v1@2.55.27
  - @wso2is/admin.registration-flow-builder.v1@0.10.164

## 0.10.203

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.flows.v1@1.0.172
  - @wso2is/admin.branding.v1@2.32.159
  - @wso2is/admin.core.v1@2.55.26
  - @wso2is/admin.registration-flow-builder.v1@0.10.163

## 0.10.202

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.158
  - @wso2is/admin.core.v1@2.55.25
  - @wso2is/admin.flows.v1@1.0.171
  - @wso2is/admin.registration-flow-builder.v1@0.10.162

## 0.10.201

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.157
  - @wso2is/admin.core.v1@2.55.24
  - @wso2is/admin.flows.v1@1.0.170
  - @wso2is/admin.registration-flow-builder.v1@0.10.161

## 0.10.200

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.55.23
  - @wso2is/admin.branding.v1@2.32.156
  - @wso2is/admin.flows.v1@1.0.169
  - @wso2is/admin.registration-flow-builder.v1@0.10.160

## 0.10.199

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.55.22
  - @wso2is/admin.branding.v1@2.32.155
  - @wso2is/admin.flows.v1@1.0.168
  - @wso2is/admin.registration-flow-builder.v1@0.10.159

## 0.10.198

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.55.21
  - @wso2is/admin.branding.v1@2.32.154
  - @wso2is/admin.flows.v1@1.0.167
  - @wso2is/admin.registration-flow-builder.v1@0.10.158

## 0.10.197

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.153
  - @wso2is/admin.core.v1@2.55.20
  - @wso2is/admin.flows.v1@1.0.166
  - @wso2is/admin.registration-flow-builder.v1@0.10.157

## 0.10.196

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.55.19
  - @wso2is/admin.branding.v1@2.32.152
  - @wso2is/admin.flows.v1@1.0.165
  - @wso2is/admin.registration-flow-builder.v1@0.10.156

## 0.10.195

### Patch Changes

- Updated dependencies [[`bcb014a1f88998b61d27632549c6e1f7a2f69811`](https://github.com/wso2/identity-apps/commit/bcb014a1f88998b61d27632549c6e1f7a2f69811)]:
  - @wso2is/core@2.12.13
  - @wso2is/admin.branding.v1@2.32.151
  - @wso2is/admin.core.v1@2.55.18
  - @wso2is/admin.flows.v1@1.0.164
  - @wso2is/admin.registration-flow-builder.v1@0.10.155

## 0.10.194

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.150
  - @wso2is/admin.core.v1@2.55.17
  - @wso2is/admin.flows.v1@1.0.163
  - @wso2is/admin.registration-flow-builder.v1@0.10.154

## 0.10.193

### Patch Changes

- Updated dependencies [[`5066889ff2e1a7d789c05218c822d1df271148da`](https://github.com/wso2/identity-apps/commit/5066889ff2e1a7d789c05218c822d1df271148da)]:
  - @wso2is/admin.core.v1@2.55.16
  - @wso2is/admin.branding.v1@2.32.149
  - @wso2is/admin.flows.v1@1.0.162
  - @wso2is/admin.registration-flow-builder.v1@0.10.153

## 0.10.192

### Patch Changes

- Updated dependencies [[`61cd356ee61eaf81e40f4a7118c1af7a66438361`](https://github.com/wso2/identity-apps/commit/61cd356ee61eaf81e40f4a7118c1af7a66438361)]:
  - @wso2is/admin.claims.v1@2.31.0
  - @wso2is/core@2.12.11
  - @wso2is/admin.branding.v1@2.32.148
  - @wso2is/admin.core.v1@2.55.15
  - @wso2is/admin.flows.v1@1.0.161
  - @wso2is/admin.registration-flow-builder.v1@0.10.152

## 0.10.191

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.147
  - @wso2is/admin.core.v1@2.55.14
  - @wso2is/admin.flows.v1@1.0.160
  - @wso2is/admin.registration-flow-builder.v1@0.10.151

## 0.10.190

### Patch Changes

- Updated dependencies [[`6137b75af107167be60698614ceacb2bed1216df`](https://github.com/wso2/identity-apps/commit/6137b75af107167be60698614ceacb2bed1216df)]:
  - @wso2is/admin.core.v1@2.55.13
  - @wso2is/admin.branding.v1@2.32.146
  - @wso2is/admin.flows.v1@1.0.159
  - @wso2is/admin.registration-flow-builder.v1@0.10.150

## 0.10.189

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.145
  - @wso2is/admin.core.v1@2.55.12
  - @wso2is/admin.flows.v1@1.0.158
  - @wso2is/admin.registration-flow-builder.v1@0.10.149

## 0.10.188

### Patch Changes

- Updated dependencies [[`aa063b32848f472383119a186e27477258f45706`](https://github.com/wso2/identity-apps/commit/aa063b32848f472383119a186e27477258f45706)]:
  - @wso2is/admin.core.v1@2.55.11
  - @wso2is/admin.branding.v1@2.32.144
  - @wso2is/admin.flows.v1@1.0.157
  - @wso2is/admin.registration-flow-builder.v1@0.10.148

## 0.10.187

### Patch Changes

- Updated dependencies [[`cb2c85f94d7386f073e2bec84983ce4bda891a02`](https://github.com/wso2/identity-apps/commit/cb2c85f94d7386f073e2bec84983ce4bda891a02)]:
  - @wso2is/admin.branding.v1@2.32.143
  - @wso2is/admin.core.v1@2.55.10
  - @wso2is/admin.flows.v1@1.0.156
  - @wso2is/admin.registration-flow-builder.v1@0.10.147

## 0.10.186

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.55.9
  - @wso2is/admin.branding.v1@2.32.142
  - @wso2is/admin.flows.v1@1.0.155
  - @wso2is/admin.registration-flow-builder.v1@0.10.146

## 0.10.185

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.141
  - @wso2is/admin.core.v1@2.55.8
  - @wso2is/admin.flows.v1@1.0.154
  - @wso2is/admin.registration-flow-builder.v1@0.10.145

## 0.10.184

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.55.7
  - @wso2is/admin.branding.v1@2.32.140
  - @wso2is/admin.flows.v1@1.0.153
  - @wso2is/admin.registration-flow-builder.v1@0.10.144

## 0.10.183

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.55.6
  - @wso2is/admin.branding.v1@2.32.139
  - @wso2is/admin.flows.v1@1.0.152
  - @wso2is/admin.registration-flow-builder.v1@0.10.143

## 0.10.182

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.55.5
  - @wso2is/admin.branding.v1@2.32.138
  - @wso2is/admin.flows.v1@1.0.151
  - @wso2is/admin.registration-flow-builder.v1@0.10.142

## 0.10.181

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.55.4
  - @wso2is/admin.branding.v1@2.32.137
  - @wso2is/admin.flows.v1@1.0.150
  - @wso2is/admin.registration-flow-builder.v1@0.10.141

## 0.10.180

### Patch Changes

- [#9875](https://github.com/wso2/identity-apps/pull/9875) [`75dc24fe314a0c3e90fba9b52eb2974801bd464d`](https://github.com/wso2/identity-apps/commit/75dc24fe314a0c3e90fba9b52eb2974801bd464d) Thanks [@RavindiFernando](https://github.com/RavindiFernando)! - Revert Axios and SDK version bumps

- Updated dependencies [[`75dc24fe314a0c3e90fba9b52eb2974801bd464d`](https://github.com/wso2/identity-apps/commit/75dc24fe314a0c3e90fba9b52eb2974801bd464d)]:
  - @wso2is/admin.registration-flow-builder.v1@0.10.140
  - @wso2is/admin.organizations.v1@2.28.2
  - @wso2is/common.branding.v1@2.28.3
  - @wso2is/admin.branding.v1@2.32.136
  - @wso2is/admin.claims.v1@2.30.6
  - @wso2is/admin.flows.v1@1.0.149
  - @wso2is/admin.core.v1@2.55.3
  - @wso2is/core@2.12.10

## 0.10.179

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.55.2
  - @wso2is/admin.branding.v1@2.32.135
  - @wso2is/admin.flows.v1@1.0.148
  - @wso2is/admin.registration-flow-builder.v1@0.10.139

## 0.10.178

### Patch Changes

- Updated dependencies [[`410f5901427656fae17dd31db77efe138f111b9f`](https://github.com/wso2/identity-apps/commit/410f5901427656fae17dd31db77efe138f111b9f)]:
  - @wso2is/admin.core.v1@2.55.1
  - @wso2is/admin.branding.v1@2.32.134
  - @wso2is/admin.flows.v1@1.0.147
  - @wso2is/admin.registration-flow-builder.v1@0.10.138

## 0.10.177

### Patch Changes

- Updated dependencies [[`889ba146a770d03968eed6bd8ecdf9b2f41df5e4`](https://github.com/wso2/identity-apps/commit/889ba146a770d03968eed6bd8ecdf9b2f41df5e4)]:
  - @wso2is/admin.core.v1@2.55.0
  - @wso2is/admin.branding.v1@2.32.133
  - @wso2is/admin.flows.v1@1.0.146
  - @wso2is/admin.registration-flow-builder.v1@0.10.137

## 0.10.176

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.54.32
  - @wso2is/admin.branding.v1@2.32.132
  - @wso2is/admin.flows.v1@1.0.145
  - @wso2is/admin.registration-flow-builder.v1@0.10.136

## 0.10.175

### Patch Changes

- Updated dependencies [[`2cad6ed902817e50e522628726732802503f5893`](https://github.com/wso2/identity-apps/commit/2cad6ed902817e50e522628726732802503f5893)]:
  - @wso2is/admin.core.v1@2.54.31
  - @wso2is/core@2.12.9
  - @wso2is/admin.registration-flow-builder.v1@0.10.135
  - @wso2is/admin.branding.v1@2.32.131
  - @wso2is/admin.flows.v1@1.0.144

## 0.10.174

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.130
  - @wso2is/admin.core.v1@2.54.30
  - @wso2is/admin.flows.v1@1.0.143
  - @wso2is/admin.registration-flow-builder.v1@0.10.134

## 0.10.173

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.54.29
  - @wso2is/admin.branding.v1@2.32.129
  - @wso2is/admin.flows.v1@1.0.142
  - @wso2is/admin.registration-flow-builder.v1@0.10.133

## 0.10.172

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.128
  - @wso2is/admin.core.v1@2.54.28
  - @wso2is/admin.flows.v1@1.0.141
  - @wso2is/admin.registration-flow-builder.v1@0.10.132

## 0.10.171

### Patch Changes

- Updated dependencies [[`d017740b584334c955953a9a8c99608040decd9c`](https://github.com/wso2/identity-apps/commit/d017740b584334c955953a9a8c99608040decd9c)]:
  - @wso2is/admin.claims.v1@2.30.5
  - @wso2is/admin.core.v1@2.54.27
  - @wso2is/admin.branding.v1@2.32.127
  - @wso2is/admin.flows.v1@1.0.140
  - @wso2is/admin.registration-flow-builder.v1@0.10.131

## 0.10.170

### Patch Changes

- Updated dependencies [[`c1fabf4ef861da56adba0ed0fc10aa65638471fc`](https://github.com/wso2/identity-apps/commit/c1fabf4ef861da56adba0ed0fc10aa65638471fc)]:
  - @wso2is/admin.claims.v1@2.30.4
  - @wso2is/admin.branding.v1@2.32.126
  - @wso2is/admin.core.v1@2.54.26
  - @wso2is/admin.flows.v1@1.0.139
  - @wso2is/admin.registration-flow-builder.v1@0.10.130

## 0.10.169

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.54.25
  - @wso2is/admin.branding.v1@2.32.125
  - @wso2is/admin.flows.v1@1.0.138
  - @wso2is/admin.registration-flow-builder.v1@0.10.129

## 0.10.168

### Patch Changes

- Updated dependencies [[`6142c1c56cb418e81d34da5e937c9c37675f937c`](https://github.com/wso2/identity-apps/commit/6142c1c56cb418e81d34da5e937c9c37675f937c)]:
  - @wso2is/admin.core.v1@2.54.24
  - @wso2is/admin.branding.v1@2.32.124
  - @wso2is/admin.flows.v1@1.0.137
  - @wso2is/admin.registration-flow-builder.v1@0.10.128

## 0.10.167

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.123
  - @wso2is/admin.core.v1@2.54.23
  - @wso2is/admin.flows.v1@1.0.136
  - @wso2is/admin.registration-flow-builder.v1@0.10.127

## 0.10.166

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.122
  - @wso2is/admin.core.v1@2.54.22
  - @wso2is/admin.flows.v1@1.0.135
  - @wso2is/admin.registration-flow-builder.v1@0.10.126

## 0.10.165

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.registration-flow-builder.v1@0.10.125
  - @wso2is/admin.branding.v1@2.32.121
  - @wso2is/admin.core.v1@2.54.21
  - @wso2is/admin.flows.v1@1.0.134

## 0.10.164

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.54.20
  - @wso2is/admin.branding.v1@2.32.120
  - @wso2is/admin.flows.v1@1.0.133
  - @wso2is/admin.registration-flow-builder.v1@0.10.124

## 0.10.163

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.119
  - @wso2is/admin.core.v1@2.54.19
  - @wso2is/admin.flows.v1@1.0.132
  - @wso2is/admin.registration-flow-builder.v1@0.10.123

## 0.10.162

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.54.18
  - @wso2is/admin.branding.v1@2.32.118
  - @wso2is/admin.flows.v1@1.0.131
  - @wso2is/admin.registration-flow-builder.v1@0.10.122

## 0.10.161

### Patch Changes

- Updated dependencies [[`8f189290049855d403087514cbdc0b9ca2892ab8`](https://github.com/wso2/identity-apps/commit/8f189290049855d403087514cbdc0b9ca2892ab8)]:
  - @wso2is/admin.core.v1@2.54.17
  - @wso2is/admin.registration-flow-builder.v1@0.10.121
  - @wso2is/admin.branding.v1@2.32.117
  - @wso2is/admin.flows.v1@1.0.130

## 0.10.160

### Patch Changes

- Updated dependencies [[`37f1eae32f0b30c5a060432e41fe5e13285aef01`](https://github.com/wso2/identity-apps/commit/37f1eae32f0b30c5a060432e41fe5e13285aef01)]:
  - @wso2is/admin.core.v1@2.54.16
  - @wso2is/admin.branding.v1@2.32.116
  - @wso2is/admin.flows.v1@1.0.129
  - @wso2is/admin.registration-flow-builder.v1@0.10.120

## 0.10.159

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.54.15
  - @wso2is/admin.branding.v1@2.32.115
  - @wso2is/admin.flows.v1@1.0.128
  - @wso2is/admin.registration-flow-builder.v1@0.10.119

## 0.10.158

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.114
  - @wso2is/admin.flows.v1@1.0.127
  - @wso2is/admin.core.v1@2.54.14
  - @wso2is/admin.registration-flow-builder.v1@0.10.118

## 0.10.157

### Patch Changes

- Updated dependencies [[`b4a65c9ddb89a02095eab1fb66192a810437d3ab`](https://github.com/wso2/identity-apps/commit/b4a65c9ddb89a02095eab1fb66192a810437d3ab), [`07f6716b1fb74010d40790837f025f29195a1c0a`](https://github.com/wso2/identity-apps/commit/07f6716b1fb74010d40790837f025f29195a1c0a)]:
  - @wso2is/admin.core.v1@2.54.13
  - @wso2is/common.branding.v1@2.28.2
  - @wso2is/admin.registration-flow-builder.v1@0.10.117
  - @wso2is/admin.branding.v1@2.32.113
  - @wso2is/admin.flows.v1@1.0.126

## 0.10.156

### Patch Changes

- Updated dependencies [[`fbfab599240cdb46d3508c5817c3aba05157f860`](https://github.com/wso2/identity-apps/commit/fbfab599240cdb46d3508c5817c3aba05157f860)]:
  - @wso2is/admin.core.v1@2.54.12
  - @wso2is/admin.branding.v1@2.32.112
  - @wso2is/admin.flows.v1@1.0.125
  - @wso2is/admin.registration-flow-builder.v1@0.10.116

## 0.10.155

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.111
  - @wso2is/admin.core.v1@2.54.11
  - @wso2is/admin.flows.v1@1.0.124
  - @wso2is/admin.registration-flow-builder.v1@0.10.115

## 0.10.154

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.110
  - @wso2is/admin.core.v1@2.54.10
  - @wso2is/admin.flows.v1@1.0.123
  - @wso2is/admin.registration-flow-builder.v1@0.10.114

## 0.10.153

### Patch Changes

- Updated dependencies [[`6f37a9068f902c2020fdcd22d06caa0f76eecf90`](https://github.com/wso2/identity-apps/commit/6f37a9068f902c2020fdcd22d06caa0f76eecf90)]:
  - @wso2is/admin.core.v1@2.54.9
  - @wso2is/admin.branding.v1@2.32.109
  - @wso2is/admin.flows.v1@1.0.122
  - @wso2is/admin.registration-flow-builder.v1@0.10.113

## 0.10.152

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.54.8
  - @wso2is/admin.branding.v1@2.32.108
  - @wso2is/admin.flows.v1@1.0.121
  - @wso2is/admin.registration-flow-builder.v1@0.10.112

## 0.10.151

### Patch Changes

- Updated dependencies [[`89273a887431c2e7e2bf346bc166dea0667cfc45`](https://github.com/wso2/identity-apps/commit/89273a887431c2e7e2bf346bc166dea0667cfc45)]:
  - @wso2is/admin.core.v1@2.54.7
  - @wso2is/admin.branding.v1@2.32.107
  - @wso2is/admin.flows.v1@1.0.120
  - @wso2is/admin.registration-flow-builder.v1@0.10.111

## 0.10.150

### Patch Changes

- Updated dependencies [[`11f78e74d83aa13af412513cf1010ab92f9989ad`](https://github.com/wso2/identity-apps/commit/11f78e74d83aa13af412513cf1010ab92f9989ad)]:
  - @wso2is/admin.claims.v1@2.30.2
  - @wso2is/admin.core.v1@2.54.6
  - @wso2is/admin.branding.v1@2.32.106
  - @wso2is/admin.flows.v1@1.0.119
  - @wso2is/admin.registration-flow-builder.v1@0.10.110

## 0.10.149

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.105
  - @wso2is/admin.core.v1@2.54.5
  - @wso2is/admin.flows.v1@1.0.118
  - @wso2is/admin.registration-flow-builder.v1@0.10.109

## 0.10.148

### Patch Changes

- Updated dependencies [[`1d64e4c1973e5177906a6a15a0b85fd16d420e11`](https://github.com/wso2/identity-apps/commit/1d64e4c1973e5177906a6a15a0b85fd16d420e11)]:
  - @wso2is/core@2.12.8
  - @wso2is/admin.core.v1@2.54.4
  - @wso2is/admin.branding.v1@2.32.104
  - @wso2is/admin.flows.v1@1.0.117
  - @wso2is/admin.registration-flow-builder.v1@0.10.108

## 0.10.147

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.103
  - @wso2is/admin.core.v1@2.54.3
  - @wso2is/admin.flows.v1@1.0.116
  - @wso2is/admin.registration-flow-builder.v1@0.10.107

## 0.10.146

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.102
  - @wso2is/admin.core.v1@2.54.2
  - @wso2is/admin.flows.v1@1.0.115
  - @wso2is/admin.registration-flow-builder.v1@0.10.106

## 0.10.145

### Patch Changes

- Updated dependencies [[`a4db7d691345f8849a92e26e9fb904dfc7d7bcef`](https://github.com/wso2/identity-apps/commit/a4db7d691345f8849a92e26e9fb904dfc7d7bcef)]:
  - @wso2is/admin.core.v1@2.54.1
  - @wso2is/admin.branding.v1@2.32.101
  - @wso2is/admin.flows.v1@1.0.114
  - @wso2is/admin.registration-flow-builder.v1@0.10.105

## 0.10.144

### Patch Changes

- Updated dependencies [[`d034eb37fd3d1e9c16570d89bd01381303570be7`](https://github.com/wso2/identity-apps/commit/d034eb37fd3d1e9c16570d89bd01381303570be7), [`9c98499dd77a7ac7d4f30be22710342f4e000257`](https://github.com/wso2/identity-apps/commit/9c98499dd77a7ac7d4f30be22710342f4e000257)]:
  - @wso2is/admin.core.v1@2.54.0
  - @wso2is/admin.branding.v1@2.32.100
  - @wso2is/admin.flows.v1@1.0.113
  - @wso2is/admin.registration-flow-builder.v1@0.10.104

## 0.10.143

### Patch Changes

- Updated dependencies [[`d0761e466c899df3701b2f918c955e89f1dce1e3`](https://github.com/wso2/identity-apps/commit/d0761e466c899df3701b2f918c955e89f1dce1e3)]:
  - @wso2is/admin.organizations.v1@2.28.1
  - @wso2is/admin.branding.v1@2.32.99
  - @wso2is/admin.core.v1@2.53.8
  - @wso2is/admin.flows.v1@1.0.112
  - @wso2is/admin.registration-flow-builder.v1@0.10.103

## 0.10.142

### Patch Changes

- Updated dependencies [[`313e8a9542faae47dfa69ac007219b0e1aedafcb`](https://github.com/wso2/identity-apps/commit/313e8a9542faae47dfa69ac007219b0e1aedafcb)]:
  - @wso2is/admin.core.v1@2.53.7
  - @wso2is/admin.branding.v1@2.32.98
  - @wso2is/admin.flows.v1@1.0.111
  - @wso2is/admin.registration-flow-builder.v1@0.10.102

## 0.10.141

### Patch Changes

- Updated dependencies [[`bc78d8089c1354c55b8a1f1399c3352f0b1eccd2`](https://github.com/wso2/identity-apps/commit/bc78d8089c1354c55b8a1f1399c3352f0b1eccd2)]:
  - @wso2is/admin.core.v1@2.53.6
  - @wso2is/admin.branding.v1@2.32.97
  - @wso2is/admin.flows.v1@1.0.110
  - @wso2is/admin.registration-flow-builder.v1@0.10.101

## 0.10.140

### Patch Changes

- Updated dependencies [[`dc6b3662200e53d4fc4cfedf8f79922ebe4ac70f`](https://github.com/wso2/identity-apps/commit/dc6b3662200e53d4fc4cfedf8f79922ebe4ac70f)]:
  - @wso2is/admin.core.v1@2.53.5
  - @wso2is/admin.branding.v1@2.32.96
  - @wso2is/admin.flows.v1@1.0.109
  - @wso2is/admin.registration-flow-builder.v1@0.10.100

## 0.10.139

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.95
  - @wso2is/admin.core.v1@2.53.4
  - @wso2is/admin.flows.v1@1.0.108
  - @wso2is/admin.registration-flow-builder.v1@0.10.99

## 0.10.138

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.94
  - @wso2is/admin.core.v1@2.53.3
  - @wso2is/admin.flows.v1@1.0.107
  - @wso2is/admin.registration-flow-builder.v1@0.10.98

## 0.10.137

### Patch Changes

- Updated dependencies [[`26ebaef3394b43c7b8241c2914d0c09dcaf8cd91`](https://github.com/wso2/identity-apps/commit/26ebaef3394b43c7b8241c2914d0c09dcaf8cd91)]:
  - @wso2is/admin.core.v1@2.53.2
  - @wso2is/admin.branding.v1@2.32.93
  - @wso2is/admin.flows.v1@1.0.106
  - @wso2is/admin.registration-flow-builder.v1@0.10.97

## 0.10.136

### Patch Changes

- Updated dependencies [[`03a5f7c376174bfd6d6743606f4b7e70bbe6ad8e`](https://github.com/wso2/identity-apps/commit/03a5f7c376174bfd6d6743606f4b7e70bbe6ad8e)]:
  - @wso2is/admin.core.v1@2.53.1
  - @wso2is/admin.branding.v1@2.32.92
  - @wso2is/admin.flows.v1@1.0.105
  - @wso2is/admin.registration-flow-builder.v1@0.10.96

## 0.10.135

### Patch Changes

- Updated dependencies [[`e170e8b339e5d52b509c0ace9dafaf04a60bc41f`](https://github.com/wso2/identity-apps/commit/e170e8b339e5d52b509c0ace9dafaf04a60bc41f)]:
  - @wso2is/admin.core.v1@2.53.0
  - @wso2is/admin.flows.v1@1.0.104
  - @wso2is/admin.branding.v1@2.32.91
  - @wso2is/admin.registration-flow-builder.v1@0.10.95

## 0.10.134

### Patch Changes

- Updated dependencies [[`4ccde0b53f0d28c2645429562989d20f7958de55`](https://github.com/wso2/identity-apps/commit/4ccde0b53f0d28c2645429562989d20f7958de55)]:
  - @wso2is/admin.branding.v1@2.32.90
  - @wso2is/admin.core.v1@2.52.1
  - @wso2is/admin.flows.v1@1.0.103
  - @wso2is/admin.registration-flow-builder.v1@0.10.94

## 0.10.133

### Patch Changes

- Updated dependencies [[`b741e9f50c869949a986ef34fe6fde1539908d50`](https://github.com/wso2/identity-apps/commit/b741e9f50c869949a986ef34fe6fde1539908d50)]:
  - @wso2is/admin.core.v1@2.52.0
  - @wso2is/admin.flows.v1@1.0.102
  - @wso2is/admin.branding.v1@2.32.89
  - @wso2is/admin.registration-flow-builder.v1@0.10.93

## 0.10.132

### Patch Changes

- Updated dependencies [[`f9f713c5de2cb3e68c25ae09f7d09c7829a2df08`](https://github.com/wso2/identity-apps/commit/f9f713c5de2cb3e68c25ae09f7d09c7829a2df08)]:
  - @wso2is/admin.core.v1@2.51.1
  - @wso2is/admin.branding.v1@2.32.88
  - @wso2is/admin.flows.v1@1.0.101
  - @wso2is/admin.registration-flow-builder.v1@0.10.92

## 0.10.131

### Patch Changes

- Updated dependencies [[`90460f77442dd987d1564dfe8e40ddf9e6fd5060`](https://github.com/wso2/identity-apps/commit/90460f77442dd987d1564dfe8e40ddf9e6fd5060)]:
  - @wso2is/admin.core.v1@2.51.0
  - @wso2is/admin.branding.v1@2.32.87
  - @wso2is/admin.flows.v1@1.0.100
  - @wso2is/admin.registration-flow-builder.v1@0.10.91

## 0.10.130

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.86
  - @wso2is/admin.core.v1@2.50.5
  - @wso2is/admin.flows.v1@1.0.99
  - @wso2is/admin.registration-flow-builder.v1@0.10.90

## 0.10.129

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.85
  - @wso2is/admin.core.v1@2.50.4
  - @wso2is/admin.flows.v1@1.0.98
  - @wso2is/admin.registration-flow-builder.v1@0.10.89

## 0.10.128

### Patch Changes

- Updated dependencies [[`ae891252fdf29b6b33770daf657032eb9ff5cc8e`](https://github.com/wso2/identity-apps/commit/ae891252fdf29b6b33770daf657032eb9ff5cc8e)]:
  - @wso2is/admin.core.v1@2.50.3
  - @wso2is/admin.branding.v1@2.32.84
  - @wso2is/admin.flows.v1@1.0.97
  - @wso2is/admin.registration-flow-builder.v1@0.10.88

## 0.10.127

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.83
  - @wso2is/admin.core.v1@2.50.2
  - @wso2is/admin.flows.v1@1.0.96
  - @wso2is/admin.registration-flow-builder.v1@0.10.87

## 0.10.126

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.50.1
  - @wso2is/admin.branding.v1@2.32.82
  - @wso2is/admin.flows.v1@1.0.95
  - @wso2is/admin.registration-flow-builder.v1@0.10.86

## 0.10.125

### Patch Changes

- Updated dependencies [[`91b0b1df1fd63f08e507507e32fdb97f512e15ec`](https://github.com/wso2/identity-apps/commit/91b0b1df1fd63f08e507507e32fdb97f512e15ec)]:
  - @wso2is/admin.core.v1@2.50.0
  - @wso2is/admin.branding.v1@2.32.81
  - @wso2is/admin.flows.v1@1.0.94
  - @wso2is/admin.registration-flow-builder.v1@0.10.85

## 0.10.124

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.80
  - @wso2is/admin.core.v1@2.49.132
  - @wso2is/admin.flows.v1@1.0.93
  - @wso2is/admin.registration-flow-builder.v1@0.10.84

## 0.10.123

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.registration-flow-builder.v1@0.10.83
  - @wso2is/admin.core.v1@2.49.131
  - @wso2is/admin.branding.v1@2.32.79
  - @wso2is/admin.flows.v1@1.0.92

## 0.10.122

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.78
  - @wso2is/admin.core.v1@2.49.130
  - @wso2is/admin.flows.v1@1.0.91
  - @wso2is/admin.registration-flow-builder.v1@0.10.82

## 0.10.121

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.77
  - @wso2is/admin.core.v1@2.49.129
  - @wso2is/admin.flows.v1@1.0.90
  - @wso2is/admin.registration-flow-builder.v1@0.10.81

## 0.10.120

### Patch Changes

- Updated dependencies [[`e55860bfd704400196f590ad8153a8abe795a803`](https://github.com/wso2/identity-apps/commit/e55860bfd704400196f590ad8153a8abe795a803), [`69bd0fae1c4407b03856f4d2ff8607b3bf026940`](https://github.com/wso2/identity-apps/commit/69bd0fae1c4407b03856f4d2ff8607b3bf026940)]:
  - @wso2is/admin.claims.v1@2.30.1
  - @wso2is/admin.core.v1@2.49.128
  - @wso2is/admin.branding.v1@2.32.76
  - @wso2is/admin.flows.v1@1.0.89
  - @wso2is/admin.registration-flow-builder.v1@0.10.80

## 0.10.119

### Patch Changes

- Updated dependencies [[`d043b95d80f40064b94dacb723ca99d60a6f0362`](https://github.com/wso2/identity-apps/commit/d043b95d80f40064b94dacb723ca99d60a6f0362)]:
  - @wso2is/admin.core.v1@2.49.127
  - @wso2is/admin.branding.v1@2.32.75
  - @wso2is/admin.flows.v1@1.0.88
  - @wso2is/admin.registration-flow-builder.v1@0.10.79

## 0.10.118

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.74
  - @wso2is/admin.core.v1@2.49.126
  - @wso2is/admin.flows.v1@1.0.87
  - @wso2is/admin.registration-flow-builder.v1@0.10.78

## 0.10.117

### Patch Changes

- Updated dependencies [[`b41960bcdbf7454020a3466d745d80bcc0e4cc05`](https://github.com/wso2/identity-apps/commit/b41960bcdbf7454020a3466d745d80bcc0e4cc05)]:
  - @wso2is/admin.core.v1@2.49.125
  - @wso2is/admin.branding.v1@2.32.73
  - @wso2is/admin.flows.v1@1.0.86
  - @wso2is/admin.registration-flow-builder.v1@0.10.77

## 0.10.116

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.72
  - @wso2is/admin.core.v1@2.49.124
  - @wso2is/admin.flows.v1@1.0.85
  - @wso2is/admin.registration-flow-builder.v1@0.10.76

## 0.10.115

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.71
  - @wso2is/admin.core.v1@2.49.123
  - @wso2is/admin.flows.v1@1.0.84
  - @wso2is/admin.registration-flow-builder.v1@0.10.75

## 0.10.114

### Patch Changes

- Updated dependencies [[`2156200ab4df846653f0eb3b74d0ba9fd6f66858`](https://github.com/wso2/identity-apps/commit/2156200ab4df846653f0eb3b74d0ba9fd6f66858)]:
  - @wso2is/admin.branding.v1@2.32.70
  - @wso2is/admin.core.v1@2.49.122
  - @wso2is/admin.flows.v1@1.0.83
  - @wso2is/admin.registration-flow-builder.v1@0.10.74

## 0.10.113

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.121
  - @wso2is/admin.branding.v1@2.32.69
  - @wso2is/admin.flows.v1@1.0.82
  - @wso2is/admin.registration-flow-builder.v1@0.10.73

## 0.10.112

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.120
  - @wso2is/admin.branding.v1@2.32.68
  - @wso2is/admin.flows.v1@1.0.81
  - @wso2is/admin.registration-flow-builder.v1@0.10.72

## 0.10.111

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.119
  - @wso2is/admin.branding.v1@2.32.67
  - @wso2is/admin.flows.v1@1.0.80
  - @wso2is/admin.registration-flow-builder.v1@0.10.71

## 0.10.110

### Patch Changes

- Updated dependencies [[`79aed5f2d9eb20195308e20391c4793ed2bc3fdc`](https://github.com/wso2/identity-apps/commit/79aed5f2d9eb20195308e20391c4793ed2bc3fdc)]:
  - @wso2is/admin.registration-flow-builder.v1@0.10.70
  - @wso2is/admin.flows.v1@1.0.79
  - @wso2is/admin.core.v1@2.49.118
  - @wso2is/admin.branding.v1@2.32.66

## 0.10.109

### Patch Changes

- Updated dependencies [[`3f87a4388d00676d4f78206edce7f353cf63c0e8`](https://github.com/wso2/identity-apps/commit/3f87a4388d00676d4f78206edce7f353cf63c0e8)]:
  - @wso2is/admin.organizations.v1@2.28.0
  - @wso2is/admin.claims.v1@2.30.0
  - @wso2is/admin.branding.v1@2.32.65
  - @wso2is/admin.core.v1@2.49.117
  - @wso2is/admin.flows.v1@1.0.78
  - @wso2is/admin.registration-flow-builder.v1@0.10.69

## 0.10.108

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.116
  - @wso2is/admin.branding.v1@2.32.64
  - @wso2is/admin.flows.v1@1.0.77
  - @wso2is/admin.registration-flow-builder.v1@0.10.68

## 0.10.107

### Patch Changes

- Updated dependencies [[`2f8ade07e7c226c701496b6d3e56c6a75a303894`](https://github.com/wso2/identity-apps/commit/2f8ade07e7c226c701496b6d3e56c6a75a303894)]:
  - @wso2is/admin.core.v1@2.49.115
  - @wso2is/admin.branding.v1@2.32.63
  - @wso2is/admin.flows.v1@1.0.76
  - @wso2is/admin.registration-flow-builder.v1@0.10.67

## 0.10.106

### Patch Changes

- [#9503](https://github.com/wso2/identity-apps/pull/9503) [`c79ac826da3188d9b7d76699fbf74e007353a8f5`](https://github.com/wso2/identity-apps/commit/c79ac826da3188d9b7d76699fbf74e007353a8f5) Thanks [@ImalshaD](https://github.com/ImalshaD)! - Fix user choice decision on OTP steps.

- Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.62
  - @wso2is/admin.core.v1@2.49.114
  - @wso2is/admin.flows.v1@1.0.75
  - @wso2is/admin.registration-flow-builder.v1@0.10.66

## 0.10.105

### Patch Changes

- Updated dependencies [[`7fe27c3efe25ab647f2f3d12ff2aa93ba750fbec`](https://github.com/wso2/identity-apps/commit/7fe27c3efe25ab647f2f3d12ff2aa93ba750fbec)]:
  - @wso2is/admin.core.v1@2.49.113
  - @wso2is/admin.branding.v1@2.32.61
  - @wso2is/admin.flows.v1@1.0.74
  - @wso2is/admin.registration-flow-builder.v1@0.10.65

## 0.10.104

### Patch Changes

- Updated dependencies [[`813f04cfca89ab1cff0af29c54b1c944d17f40bf`](https://github.com/wso2/identity-apps/commit/813f04cfca89ab1cff0af29c54b1c944d17f40bf), [`587bfbbcbb2723c7d269e847528e37c79776cfd1`](https://github.com/wso2/identity-apps/commit/587bfbbcbb2723c7d269e847528e37c79776cfd1)]:
  - @wso2is/admin.registration-flow-builder.v1@0.10.64
  - @wso2is/admin.core.v1@2.49.112
  - @wso2is/admin.branding.v1@2.32.60
  - @wso2is/admin.flows.v1@1.0.73

## 0.10.103

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.111
  - @wso2is/admin.branding.v1@2.32.59
  - @wso2is/admin.flows.v1@1.0.72
  - @wso2is/admin.registration-flow-builder.v1@0.10.63

## 0.10.102

### Patch Changes

- Updated dependencies [[`cde3e581d475f5fc3fea5295c53fc1925b3eaeb4`](https://github.com/wso2/identity-apps/commit/cde3e581d475f5fc3fea5295c53fc1925b3eaeb4)]:
  - @wso2is/admin.core.v1@2.49.110
  - @wso2is/admin.flows.v1@1.0.71
  - @wso2is/admin.branding.v1@2.32.58
  - @wso2is/admin.registration-flow-builder.v1@0.10.62

## 0.10.101

### Patch Changes

- Updated dependencies [[`b3b3b61d8dd51d4fd0f081bc757de186c63c34df`](https://github.com/wso2/identity-apps/commit/b3b3b61d8dd51d4fd0f081bc757de186c63c34df)]:
  - @wso2is/admin.core.v1@2.49.109
  - @wso2is/admin.branding.v1@2.32.57
  - @wso2is/admin.flows.v1@1.0.70
  - @wso2is/admin.registration-flow-builder.v1@0.10.61

## 0.10.100

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.flows.v1@1.0.69
  - @wso2is/admin.core.v1@2.49.108
  - @wso2is/admin.branding.v1@2.32.56
  - @wso2is/admin.registration-flow-builder.v1@0.10.60

## 0.10.99

### Patch Changes

- Updated dependencies [[`158a7887057c55aba93a7e2b263447f85b6f7e46`](https://github.com/wso2/identity-apps/commit/158a7887057c55aba93a7e2b263447f85b6f7e46)]:
  - @wso2is/admin.core.v1@2.49.107
  - @wso2is/core@2.12.7
  - @wso2is/admin.branding.v1@2.32.55
  - @wso2is/admin.flows.v1@1.0.68
  - @wso2is/admin.registration-flow-builder.v1@0.10.59

## 0.10.98

### Patch Changes

- Updated dependencies [[`13becbc4d972e96e59ffffec7bf444811507c3db`](https://github.com/wso2/identity-apps/commit/13becbc4d972e96e59ffffec7bf444811507c3db)]:
  - @wso2is/admin.organizations.v1@2.27.14
  - @wso2is/admin.branding.v1@2.32.54
  - @wso2is/admin.core.v1@2.49.106
  - @wso2is/admin.flows.v1@1.0.67
  - @wso2is/admin.registration-flow-builder.v1@0.10.58

## 0.10.97

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.105
  - @wso2is/admin.branding.v1@2.32.53
  - @wso2is/admin.flows.v1@1.0.66
  - @wso2is/admin.registration-flow-builder.v1@0.10.57

## 0.10.96

### Patch Changes

- Updated dependencies [[`caaf2a112a77d03004170326307d8a706f8ea07e`](https://github.com/wso2/identity-apps/commit/caaf2a112a77d03004170326307d8a706f8ea07e), [`d8da0f3e69015ce94b4b2686408e30c6b56d8ae8`](https://github.com/wso2/identity-apps/commit/d8da0f3e69015ce94b4b2686408e30c6b56d8ae8)]:
  - @wso2is/admin.claims.v1@2.29.15
  - @wso2is/core@2.12.6
  - @wso2is/admin.core.v1@2.49.104
  - @wso2is/admin.branding.v1@2.32.52
  - @wso2is/admin.flows.v1@1.0.65
  - @wso2is/admin.registration-flow-builder.v1@0.10.56

## 0.10.95

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.103
  - @wso2is/admin.branding.v1@2.32.51
  - @wso2is/admin.flows.v1@1.0.64
  - @wso2is/admin.registration-flow-builder.v1@0.10.55

## 0.10.94

### Patch Changes

- Updated dependencies [[`e254727623263d9cd79e945836f5fb454df4a543`](https://github.com/wso2/identity-apps/commit/e254727623263d9cd79e945836f5fb454df4a543)]:
  - @wso2is/admin.core.v1@2.49.102
  - @wso2is/admin.branding.v1@2.32.50
  - @wso2is/admin.flows.v1@1.0.63
  - @wso2is/admin.registration-flow-builder.v1@0.10.54

## 0.10.93

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.101
  - @wso2is/admin.branding.v1@2.32.49
  - @wso2is/admin.flows.v1@1.0.62
  - @wso2is/admin.registration-flow-builder.v1@0.10.53

## 0.10.92

### Patch Changes

- Updated dependencies [[`b6be0d6eb32c04e1048aca9c0ca2f199f6df8f0c`](https://github.com/wso2/identity-apps/commit/b6be0d6eb32c04e1048aca9c0ca2f199f6df8f0c)]:
  - @wso2is/core@2.12.5
  - @wso2is/admin.core.v1@2.49.100
  - @wso2is/admin.branding.v1@2.32.48
  - @wso2is/admin.flows.v1@1.0.61
  - @wso2is/admin.registration-flow-builder.v1@0.10.52

## 0.10.91

### Patch Changes

- Updated dependencies [[`397c2f51b54805883a12e776f633ab40b9bfe2eb`](https://github.com/wso2/identity-apps/commit/397c2f51b54805883a12e776f633ab40b9bfe2eb), [`b97d714aa9bb358b77baed6446d6761aa99a7cb6`](https://github.com/wso2/identity-apps/commit/b97d714aa9bb358b77baed6446d6761aa99a7cb6), [`49a80a44fa3435ecacd5de2845f052630a134a74`](https://github.com/wso2/identity-apps/commit/49a80a44fa3435ecacd5de2845f052630a134a74)]:
  - @wso2is/core@2.12.4
  - @wso2is/admin.organizations.v1@2.27.13
  - @wso2is/admin.core.v1@2.49.99
  - @wso2is/admin.branding.v1@2.32.47
  - @wso2is/admin.flows.v1@1.0.60
  - @wso2is/admin.registration-flow-builder.v1@0.10.51

## 0.10.90

### Patch Changes

- Updated dependencies [[`61db6da35f741250319f38544ab73bad64d58cac`](https://github.com/wso2/identity-apps/commit/61db6da35f741250319f38544ab73bad64d58cac)]:
  - @wso2is/admin.core.v1@2.49.98
  - @wso2is/admin.branding.v1@2.32.46
  - @wso2is/admin.flows.v1@1.0.59
  - @wso2is/admin.registration-flow-builder.v1@0.10.50

## 0.10.89

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.97
  - @wso2is/admin.branding.v1@2.32.45
  - @wso2is/admin.flows.v1@1.0.58
  - @wso2is/admin.registration-flow-builder.v1@0.10.49

## 0.10.88

### Patch Changes

- Updated dependencies [[`25b7cfb31d3c004017e955c8fe1309532e3cc1ad`](https://github.com/wso2/identity-apps/commit/25b7cfb31d3c004017e955c8fe1309532e3cc1ad)]:
  - @wso2is/admin.organizations.v1@2.27.12
  - @wso2is/admin.branding.v1@2.32.44
  - @wso2is/admin.core.v1@2.49.96
  - @wso2is/admin.flows.v1@1.0.57
  - @wso2is/admin.registration-flow-builder.v1@0.10.48

## 0.10.87

### Patch Changes

- [#9366](https://github.com/wso2/identity-apps/pull/9366) [`d87ae1a2408120ed149b22f69851c3a79a579e29`](https://github.com/wso2/identity-apps/commit/d87ae1a2408120ed149b22f69851c3a79a579e29) Thanks [@s-vamshi](https://github.com/s-vamshi)! - Replaced **Moment.js** with **day.js** in `console` and `myaccount` apps to reduce bundle size and improve performance

- Updated dependencies [[`d87ae1a2408120ed149b22f69851c3a79a579e29`](https://github.com/wso2/identity-apps/commit/d87ae1a2408120ed149b22f69851c3a79a579e29)]:
  - @wso2is/admin.organizations.v1@2.27.11
  - @wso2is/admin.branding.v1@2.32.43
  - @wso2is/admin.claims.v1@2.29.14
  - @wso2is/admin.core.v1@2.49.95
  - @wso2is/common.ai.v1@2.27.6
  - @wso2is/admin.flows.v1@1.0.56
  - @wso2is/admin.registration-flow-builder.v1@0.10.47

## 0.10.86

### Patch Changes

- Updated dependencies [[`350ed5d20ff23de5c3703e1d07634ad8e485de05`](https://github.com/wso2/identity-apps/commit/350ed5d20ff23de5c3703e1d07634ad8e485de05), [`b402feff2cdbda8c4fed22c008da05020cc72caa`](https://github.com/wso2/identity-apps/commit/b402feff2cdbda8c4fed22c008da05020cc72caa)]:
  - @wso2is/admin.core.v1@2.49.94
  - @wso2is/admin.branding.v1@2.32.42
  - @wso2is/admin.flows.v1@1.0.55
  - @wso2is/admin.registration-flow-builder.v1@0.10.46

## 0.10.85

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.93
  - @wso2is/admin.branding.v1@2.32.41
  - @wso2is/admin.flows.v1@1.0.54
  - @wso2is/admin.registration-flow-builder.v1@0.10.45

## 0.10.84

### Patch Changes

- Updated dependencies [[`e15e2b8abf3680d4d89a6f93fe1fdca7a550e432`](https://github.com/wso2/identity-apps/commit/e15e2b8abf3680d4d89a6f93fe1fdca7a550e432)]:
  - @wso2is/admin.organizations.v1@2.27.10
  - @wso2is/admin.core.v1@2.49.92
  - @wso2is/admin.branding.v1@2.32.40
  - @wso2is/admin.flows.v1@1.0.53
  - @wso2is/admin.registration-flow-builder.v1@0.10.44

## 0.10.83

### Patch Changes

- Updated dependencies [[`954dc5cf50be6bc850b03a6fcb4ecddaa6521dd6`](https://github.com/wso2/identity-apps/commit/954dc5cf50be6bc850b03a6fcb4ecddaa6521dd6), [`25bd51d571bc2a321a8bb79d69a1b64ba63ec038`](https://github.com/wso2/identity-apps/commit/25bd51d571bc2a321a8bb79d69a1b64ba63ec038)]:
  - @wso2is/admin.core.v1@2.49.91
  - @wso2is/admin.organizations.v1@2.27.9
  - @wso2is/admin.branding.v1@2.32.39
  - @wso2is/admin.flows.v1@1.0.52
  - @wso2is/admin.registration-flow-builder.v1@0.10.43

## 0.10.82

### Patch Changes

- Updated dependencies [[`840275cc3311ec4dd4aadc7bc1eb3d4e6cc6ca7b`](https://github.com/wso2/identity-apps/commit/840275cc3311ec4dd4aadc7bc1eb3d4e6cc6ca7b)]:
  - @wso2is/admin.claims.v1@2.29.13
  - @wso2is/admin.core.v1@2.49.90
  - @wso2is/admin.registration-flow-builder.v1@0.10.42
  - @wso2is/admin.branding.v1@2.32.38
  - @wso2is/admin.flows.v1@1.0.51

## 0.10.81

### Patch Changes

- Updated dependencies [[`c06595150af8b9756f5d165c0b534dbef4341ce5`](https://github.com/wso2/identity-apps/commit/c06595150af8b9756f5d165c0b534dbef4341ce5)]:
  - @wso2is/admin.claims.v1@2.29.12
  - @wso2is/admin.core.v1@2.49.89
  - @wso2is/admin.branding.v1@2.32.37
  - @wso2is/admin.flows.v1@1.0.50
  - @wso2is/admin.registration-flow-builder.v1@0.10.41

## 0.10.80

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.88
  - @wso2is/admin.branding.v1@2.32.36
  - @wso2is/admin.flows.v1@1.0.49
  - @wso2is/admin.registration-flow-builder.v1@0.10.40

## 0.10.79

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.87
  - @wso2is/admin.branding.v1@2.32.35
  - @wso2is/admin.flows.v1@1.0.48
  - @wso2is/admin.registration-flow-builder.v1@0.10.39

## 0.10.78

### Patch Changes

- Updated dependencies [[`a272c6c8cce236986772d598e843769f683b327d`](https://github.com/wso2/identity-apps/commit/a272c6c8cce236986772d598e843769f683b327d)]:
  - @wso2is/admin.registration-flow-builder.v1@0.10.38
  - @wso2is/admin.core.v1@2.49.86
  - @wso2is/admin.branding.v1@2.32.34
  - @wso2is/admin.flows.v1@1.0.47

## 0.10.77

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.85
  - @wso2is/admin.branding.v1@2.32.33
  - @wso2is/admin.flows.v1@1.0.46
  - @wso2is/admin.registration-flow-builder.v1@0.10.37

## 0.10.76

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.84
  - @wso2is/admin.branding.v1@2.32.32
  - @wso2is/admin.flows.v1@1.0.45
  - @wso2is/admin.registration-flow-builder.v1@0.10.36

## 0.10.75

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.83
  - @wso2is/admin.branding.v1@2.32.31
  - @wso2is/admin.flows.v1@1.0.44
  - @wso2is/admin.registration-flow-builder.v1@0.10.35

## 0.10.74

### Patch Changes

- [#9316](https://github.com/wso2/identity-apps/pull/9316) [`327a46c175df2bd96cf4784e5ec82eecae024967`](https://github.com/wso2/identity-apps/commit/327a46c175df2bd96cf4784e5ec82eecae024967) Thanks [@savindi7](https://github.com/savindi7)! - Add disabled state to button creating a new organization.

* [#9314](https://github.com/wso2/identity-apps/pull/9314) [`939bb25524a0a248cc482bd1022942583547ebc0`](https://github.com/wso2/identity-apps/commit/939bb25524a0a248cc482bd1022942583547ebc0) Thanks [@brionmario](https://github.com/brionmario)! - Enhance flow completion properties with workflow engagement alerts

* Updated dependencies [[`eb9eea6dacb6bc1fab9a305387d75714e18e3309`](https://github.com/wso2/identity-apps/commit/eb9eea6dacb6bc1fab9a305387d75714e18e3309), [`939bb25524a0a248cc482bd1022942583547ebc0`](https://github.com/wso2/identity-apps/commit/939bb25524a0a248cc482bd1022942583547ebc0), [`b84d5d4cab5f0b2201cda15d30196df29af50c36`](https://github.com/wso2/identity-apps/commit/b84d5d4cab5f0b2201cda15d30196df29af50c36)]:
  - @wso2is/admin.organizations.v1@2.27.8
  - @wso2is/admin.registration-flow-builder.v1@0.10.34
  - @wso2is/core@2.12.3
  - @wso2is/admin.branding.v1@2.32.30
  - @wso2is/admin.core.v1@2.49.82
  - @wso2is/admin.flows.v1@1.0.43

## 0.10.73

### Patch Changes

- [#9297](https://github.com/wso2/identity-apps/pull/9297) [`ca5f81dda8c6de01493c5c3a2602843a131b4681`](https://github.com/wso2/identity-apps/commit/ca5f81dda8c6de01493c5c3a2602843a131b4681) Thanks [@savindi7](https://github.com/savindi7)! - Resolve social login icons from local assets in accounts portal.

- Updated dependencies [[`ca5f81dda8c6de01493c5c3a2602843a131b4681`](https://github.com/wso2/identity-apps/commit/ca5f81dda8c6de01493c5c3a2602843a131b4681)]:
  - @wso2is/admin.registration-flow-builder.v1@0.10.33
  - @wso2is/admin.branding.v1@2.32.29
  - @wso2is/admin.core.v1@2.49.81
  - @wso2is/admin.flows.v1@1.0.42

## 0.10.72

### Patch Changes

- [#9311](https://github.com/wso2/identity-apps/pull/9311) [`325a992bf6ac8f9da15c3bf0d5ad5e11421d315c`](https://github.com/wso2/identity-apps/commit/325a992bf6ac8f9da15c3bf0d5ad5e11421d315c) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Check the confirm password field before updating the properties

- Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.28
  - @wso2is/admin.core.v1@2.49.80
  - @wso2is/admin.flows.v1@1.0.41
  - @wso2is/admin.registration-flow-builder.v1@0.10.32

## 0.10.71

### Patch Changes

- [#9307](https://github.com/wso2/identity-apps/pull/9307) [`78a513f88f5132796929db563d97acee7475eb75`](https://github.com/wso2/identity-apps/commit/78a513f88f5132796929db563d97acee7475eb75) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Fix the branding state issue that occurs when branding is disabled after being enabled

- Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.27
  - @wso2is/admin.core.v1@2.49.79
  - @wso2is/admin.flows.v1@1.0.40
  - @wso2is/admin.registration-flow-builder.v1@0.10.31

## 0.10.70

### Patch Changes

- [#9305](https://github.com/wso2/identity-apps/pull/9305) [`a80c98397d5ad8dccce306eba62f7f91ccbf0aa9`](https://github.com/wso2/identity-apps/commit/a80c98397d5ad8dccce306eba62f7f91ccbf0aa9) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Add support for reverting flows in sub-organizations

- Updated dependencies [[`e88528f09538a6eddcb630e34595becd5c4b546e`](https://github.com/wso2/identity-apps/commit/e88528f09538a6eddcb630e34595becd5c4b546e), [`a80c98397d5ad8dccce306eba62f7f91ccbf0aa9`](https://github.com/wso2/identity-apps/commit/a80c98397d5ad8dccce306eba62f7f91ccbf0aa9)]:
  - @wso2is/admin.core.v1@2.49.78
  - @wso2is/admin.registration-flow-builder.v1@0.10.30
  - @wso2is/admin.branding.v1@2.32.26
  - @wso2is/admin.flows.v1@1.0.39

## 0.10.69

### Patch Changes

- [#9300](https://github.com/wso2/identity-apps/pull/9300) [`cc54379fb970c79b3e1310e50cf7ee2d01a3e1e1`](https://github.com/wso2/identity-apps/commit/cc54379fb970c79b3e1310e50cf7ee2d01a3e1e1) Thanks [@ThaminduR](https://github.com/ThaminduR)! - Add resend support

- Updated dependencies [[`cc54379fb970c79b3e1310e50cf7ee2d01a3e1e1`](https://github.com/wso2/identity-apps/commit/cc54379fb970c79b3e1310e50cf7ee2d01a3e1e1)]:
  - @wso2is/admin.registration-flow-builder.v1@0.10.29
  - @wso2is/admin.core.v1@2.49.77
  - @wso2is/admin.branding.v1@2.32.25
  - @wso2is/admin.flows.v1@1.0.38

## 0.10.68

### Patch Changes

- Updated dependencies [[`3b8fb556dd0314724bad7337ac804d1dcb94d936`](https://github.com/wso2/identity-apps/commit/3b8fb556dd0314724bad7337ac804d1dcb94d936), [`3f0c51e30a8e6565ffcbe5028de71a00fcdb95d8`](https://github.com/wso2/identity-apps/commit/3f0c51e30a8e6565ffcbe5028de71a00fcdb95d8)]:
  - @wso2is/admin.registration-flow-builder.v1@0.10.28
  - @wso2is/common.ai.v1@2.27.5
  - @wso2is/admin.core.v1@2.49.76
  - @wso2is/admin.branding.v1@2.32.24
  - @wso2is/admin.flows.v1@1.0.37

## 0.10.67

### Patch Changes

- Updated dependencies [[`4c0e8530931a622f1ba0650d1b8728d63b0fba13`](https://github.com/wso2/identity-apps/commit/4c0e8530931a622f1ba0650d1b8728d63b0fba13)]:
  - @wso2is/admin.core.v1@2.49.75
  - @wso2is/admin.registration-flow-builder.v1@0.10.27
  - @wso2is/admin.branding.v1@2.32.23
  - @wso2is/admin.flows.v1@1.0.36

## 0.10.66

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.74
  - @wso2is/admin.branding.v1@2.32.22
  - @wso2is/admin.flows.v1@1.0.35
  - @wso2is/admin.registration-flow-builder.v1@0.10.26

## 0.10.65

### Patch Changes

- [#9262](https://github.com/wso2/identity-apps/pull/9262) [`f4dbe3cbbe130789266190492eb274488e6a04ef`](https://github.com/wso2/identity-apps/commit/f4dbe3cbbe130789266190492eb274488e6a04ef) Thanks [@savindi7](https://github.com/savindi7)! - Fix null check issue in flow builder.

* [#9258](https://github.com/wso2/identity-apps/pull/9258) [`ade32a3834e2654a3450d311d32977eb06419654`](https://github.com/wso2/identity-apps/commit/ade32a3834e2654a3450d311d32977eb06419654) Thanks [@brionmario](https://github.com/brionmario)! - Remove `svgrepo.com` dependency

- [#9263](https://github.com/wso2/identity-apps/pull/9263) [`907bfbefeefd22d6266bb2ff871506665653baa4`](https://github.com/wso2/identity-apps/commit/907bfbefeefd22d6266bb2ff871506665653baa4) Thanks [@savindi7](https://github.com/savindi7)! - Add validation to check Password Provision Executor in flow builder.

- Updated dependencies [[`ade32a3834e2654a3450d311d32977eb06419654`](https://github.com/wso2/identity-apps/commit/ade32a3834e2654a3450d311d32977eb06419654), [`907bfbefeefd22d6266bb2ff871506665653baa4`](https://github.com/wso2/identity-apps/commit/907bfbefeefd22d6266bb2ff871506665653baa4)]:
  - @wso2is/admin.registration-flow-builder.v1@0.10.25
  - @wso2is/admin.core.v1@2.49.73
  - @wso2is/common.ai.v1@2.27.4
  - @wso2is/admin.branding.v1@2.32.21
  - @wso2is/admin.flows.v1@1.0.34

## 0.10.64

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.72
  - @wso2is/admin.branding.v1@2.32.20
  - @wso2is/admin.flows.v1@1.0.33
  - @wso2is/admin.registration-flow-builder.v1@0.10.24

## 0.10.63

### Patch Changes

- Updated dependencies [[`583aafd9a58dc15b196f88c22cce95a28c7b1e31`](https://github.com/wso2/identity-apps/commit/583aafd9a58dc15b196f88c22cce95a28c7b1e31)]:
  - @wso2is/admin.branding.v1@2.32.19
  - @wso2is/admin.core.v1@2.49.71
  - @wso2is/admin.flows.v1@1.0.32
  - @wso2is/admin.registration-flow-builder.v1@0.10.23

## 0.10.62

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.70
  - @wso2is/admin.branding.v1@2.32.18
  - @wso2is/admin.flows.v1@1.0.31
  - @wso2is/admin.registration-flow-builder.v1@0.10.22

## 0.10.61

### Patch Changes

- [#9215](https://github.com/wso2/identity-apps/pull/9215) [`e644fb080eb1d887bd9768544abfae2154c0e4d5`](https://github.com/wso2/identity-apps/commit/e644fb080eb1d887bd9768544abfae2154c0e4d5) Thanks [@NutharaNR](https://github.com/NutharaNR)! - Add configuration settings for Invite User Registration in the flow drawer panel.

* [#9249](https://github.com/wso2/identity-apps/pull/9249) [`db08e8d3d560d557a4159da6b6c51202f24fd7f2`](https://github.com/wso2/identity-apps/commit/db08e8d3d560d557a4159da6b6c51202f24fd7f2) Thanks [@savindi7](https://github.com/savindi7)! - Add validation to Password recovery flow in flow builder.

* Updated dependencies [[`e644fb080eb1d887bd9768544abfae2154c0e4d5`](https://github.com/wso2/identity-apps/commit/e644fb080eb1d887bd9768544abfae2154c0e4d5), [`db08e8d3d560d557a4159da6b6c51202f24fd7f2`](https://github.com/wso2/identity-apps/commit/db08e8d3d560d557a4159da6b6c51202f24fd7f2)]:
  - @wso2is/admin.registration-flow-builder.v1@0.10.21
  - @wso2is/admin.core.v1@2.49.69
  - @wso2is/admin.branding.v1@2.32.17
  - @wso2is/admin.flows.v1@1.0.30

## 0.10.60

### Patch Changes

- [#9244](https://github.com/wso2/identity-apps/pull/9244) [`a3f012f2844f0e4387a8f73037d3774507972596`](https://github.com/wso2/identity-apps/commit/a3f012f2844f0e4387a8f73037d3774507972596) Thanks [@savindi7](https://github.com/savindi7)! - Fix false error message being shown in Self Registration Flow Builder.

- Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.16
  - @wso2is/admin.core.v1@2.49.68
  - @wso2is/admin.flows.v1@1.0.29
  - @wso2is/admin.registration-flow-builder.v1@0.10.20

## 0.10.59

### Patch Changes

- [#9242](https://github.com/wso2/identity-apps/pull/9242) [`a0a0c8912605d8fc616411c45b46bd990f1b8ba6`](https://github.com/wso2/identity-apps/commit/a0a0c8912605d8fc616411c45b46bd990f1b8ba6) Thanks [@ImalshaD](https://github.com/ImalshaD)! - Fix Floating button hidden under side configuration panel

- Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.15
  - @wso2is/admin.core.v1@2.49.67
  - @wso2is/admin.flows.v1@1.0.28
  - @wso2is/admin.registration-flow-builder.v1@0.10.19

## 0.10.58

### Patch Changes

- Updated dependencies [[`228c95fc49c0af6c336fac509a7e061a14a92145`](https://github.com/wso2/identity-apps/commit/228c95fc49c0af6c336fac509a7e061a14a92145)]:
  - @wso2is/admin.claims.v1@2.29.11
  - @wso2is/admin.core.v1@2.49.66
  - @wso2is/admin.branding.v1@2.32.14
  - @wso2is/admin.flows.v1@1.0.27
  - @wso2is/admin.registration-flow-builder.v1@0.10.18

## 0.10.57

### Patch Changes

- Updated dependencies [[`75adf6e940842fdf91ef2cc29bcc575d2d0ed7c2`](https://github.com/wso2/identity-apps/commit/75adf6e940842fdf91ef2cc29bcc575d2d0ed7c2)]:
  - @wso2is/admin.core.v1@2.49.65
  - @wso2is/admin.branding.v1@2.32.13
  - @wso2is/admin.flows.v1@1.0.26
  - @wso2is/admin.registration-flow-builder.v1@0.10.17

## 0.10.56

### Patch Changes

- [#9227](https://github.com/wso2/identity-apps/pull/9227) [`d71db745de54710ca9be78ad6d6e8f1aa309f223`](https://github.com/wso2/identity-apps/commit/d71db745de54710ca9be78ad6d6e8f1aa309f223) Thanks [@brionmario](https://github.com/brionmario)! - Fix alignment issues in flows feature

* [#9216](https://github.com/wso2/identity-apps/pull/9216) [`1fbd36d055496f74baa6767ac89c4823d79712dc`](https://github.com/wso2/identity-apps/commit/1fbd36d055496f74baa6767ac89c4823d79712dc) Thanks [@JayaShakthi97](https://github.com/JayaShakthi97)! - Fix i18n issue in tooltip in flow builder

* Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.12
  - @wso2is/admin.core.v1@2.49.64
  - @wso2is/admin.flows.v1@1.0.25

## 0.10.55

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.63
  - @wso2is/admin.branding.v1@2.32.11
  - @wso2is/admin.flows.v1@1.0.24

## 0.10.54

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.62
  - @wso2is/admin.branding.v1@2.32.10
  - @wso2is/admin.flows.v1@1.0.23

## 0.10.53

### Patch Changes

- [#9203](https://github.com/wso2/identity-apps/pull/9203) [`ec53ce1d01f865fc1e05e140a51005122a8e9f12`](https://github.com/wso2/identity-apps/commit/ec53ce1d01f865fc1e05e140a51005122a8e9f12) Thanks [@brionmario](https://github.com/brionmario)! - Maintain `Local History` in browser temp storage when working on Flows

- Updated dependencies []:
  - @wso2is/admin.branding.v1@2.32.9
  - @wso2is/admin.core.v1@2.49.61
  - @wso2is/admin.flows.v1@1.0.22

## 0.10.52

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.60
  - @wso2is/admin.branding.v1@2.32.8
  - @wso2is/admin.flows.v1@1.0.21

## 0.10.51

### Patch Changes

- [#9081](https://github.com/wso2/identity-apps/pull/9081) [`a97a74480293e24fa031bb905cb70329282078ef`](https://github.com/wso2/identity-apps/commit/a97a74480293e24fa031bb905cb70329282078ef) Thanks [@brionmario](https://github.com/brionmario)! - Introduce `End` node to Flows

- Updated dependencies [[`a97a74480293e24fa031bb905cb70329282078ef`](https://github.com/wso2/identity-apps/commit/a97a74480293e24fa031bb905cb70329282078ef), [`a86ff9545d3adc08aaf69a3ccdd3c170eccaabaa`](https://github.com/wso2/identity-apps/commit/a86ff9545d3adc08aaf69a3ccdd3c170eccaabaa)]:
  - @wso2is/admin.branding.v1@2.32.7
  - @wso2is/admin.flows.v1@1.0.20
  - @wso2is/admin.core.v1@2.49.59
  - @wso2is/admin.organizations.v1@2.27.7

## 0.10.50

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.58

## 0.10.49

### Patch Changes

- Updated dependencies [[`077105aa97ef5b9a698f812b8e01456b262cadc4`](https://github.com/wso2/identity-apps/commit/077105aa97ef5b9a698f812b8e01456b262cadc4)]:
  - @wso2is/admin.branding.v1@2.32.6
  - @wso2is/admin.core.v1@2.49.57

## 0.10.48

### Patch Changes

- [#9164](https://github.com/wso2/identity-apps/pull/9164) [`a1e907e292d1940ca875f47a5882b547c96b4c2c`](https://github.com/wso2/identity-apps/commit/a1e907e292d1940ca875f47a5882b547c96b4c2c) Thanks [@NutharaNR](https://github.com/NutharaNR)! - Remove unnecessary info from basic registration flow and add email OTP as a default step.

- Updated dependencies [[`3b25ebbeb85d2ed9ed743b76377e59822f4aa510`](https://github.com/wso2/identity-apps/commit/3b25ebbeb85d2ed9ed743b76377e59822f4aa510), [`3e0fcab9bba602cd00e39a231c73dd57b290a037`](https://github.com/wso2/identity-apps/commit/3e0fcab9bba602cd00e39a231c73dd57b290a037)]:
  - @wso2is/admin.core.v1@2.49.56

## 0.10.47

### Patch Changes

- Updated dependencies [[`333242e5fa5c260d685f49a8f9c1bebfe06b41a8`](https://github.com/wso2/identity-apps/commit/333242e5fa5c260d685f49a8f9c1bebfe06b41a8)]:
  - @wso2is/admin.core.v1@2.49.55

## 0.10.46

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.54

## 0.10.45

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.53

## 0.10.44

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.52

## 0.10.43

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.51

## 0.10.42

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.50

## 0.10.41

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.49

## 0.10.40

### Patch Changes

- Updated dependencies [[`5b22807599c1f6876d41e9f2e985d52993911f90`](https://github.com/wso2/identity-apps/commit/5b22807599c1f6876d41e9f2e985d52993911f90)]:
  - @wso2is/admin.core.v1@2.49.48

## 0.10.39

### Patch Changes

- Updated dependencies [[`cb0253ec4039bb33a8843d4bd4587d3660742567`](https://github.com/wso2/identity-apps/commit/cb0253ec4039bb33a8843d4bd4587d3660742567)]:
  - @wso2is/admin.core.v1@2.49.47

## 0.10.38

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.flows.v1@1.0.19
  - @wso2is/admin.branding.v1@2.32.5
  - @wso2is/admin.core.v1@2.49.46

## 0.10.37

### Patch Changes

- Updated dependencies [[`1d9bd91e49741883089899102aab2c8ba143e935`](https://github.com/wso2/identity-apps/commit/1d9bd91e49741883089899102aab2c8ba143e935)]:
  - @wso2is/admin.core.v1@2.49.45
  - @wso2is/core@2.12.2

## 0.10.36

### Patch Changes

- [#9113](https://github.com/wso2/identity-apps/pull/9113) [`e48553420d4394a652d47e9e650f71fe2a9bea31`](https://github.com/wso2/identity-apps/commit/e48553420d4394a652d47e9e650f71fe2a9bea31) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Fix the auto-selection functionality of the connections and add validation

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.44

## 0.10.35

### Patch Changes

- Updated dependencies [[`a8411676d537cedabc4d306242f273446df8421b`](https://github.com/wso2/identity-apps/commit/a8411676d537cedabc4d306242f273446df8421b)]:
  - @wso2is/admin.core.v1@2.49.43

## 0.10.34

### Patch Changes

- Updated dependencies [[`f44b9a13a8d53b9dfeb01046b320e9e327ab2b51`](https://github.com/wso2/identity-apps/commit/f44b9a13a8d53b9dfeb01046b320e9e327ab2b51)]:
  - @wso2is/admin.core.v1@2.49.42

## 0.10.33

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.41

## 0.10.32

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.40

## 0.10.31

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.39

## 0.10.30

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.38

## 0.10.29

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.37

## 0.10.28

### Patch Changes

- Updated dependencies [[`103dc78848886bb10668320272116ad0c2a4e809`](https://github.com/wso2/identity-apps/commit/103dc78848886bb10668320272116ad0c2a4e809), [`680cb06832a8b37d2c4a5613faee079d4b9cce97`](https://github.com/wso2/identity-apps/commit/680cb06832a8b37d2c4a5613faee079d4b9cce97), [`4d6c2276f7044df95b7bc98f2ae22f4020e3a1bb`](https://github.com/wso2/identity-apps/commit/4d6c2276f7044df95b7bc98f2ae22f4020e3a1bb)]:
  - @wso2is/admin.organizations.v1@2.27.6
  - @wso2is/admin.core.v1@2.49.36

## 0.10.27

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.35

## 0.10.26

### Patch Changes

- [#8995](https://github.com/wso2/identity-apps/pull/8995) [`235a20ab055e6a2864af8f6d959513bfb086e25c`](https://github.com/wso2/identity-apps/commit/235a20ab055e6a2864af8f6d959513bfb086e25c) Thanks [@NutharaNR](https://github.com/NutharaNR)! - Resolve issue on edge creation after node deletion.

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.34

## 0.10.25

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.33

## 0.10.24

### Patch Changes

- [#8948](https://github.com/wso2/identity-apps/pull/8948) [`c9d4cf136ad0b0e1ec7e8ecf9519a5deb9216d55`](https://github.com/wso2/identity-apps/commit/c9d4cf136ad0b0e1ec7e8ecf9519a5deb9216d55) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Improve the validation UI

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.32

## 0.10.23

### Patch Changes

- [#8943](https://github.com/wso2/identity-apps/pull/8943) [`05b73972a94081df337b757f4832a3e1dd9c13c4`](https://github.com/wso2/identity-apps/commit/05b73972a94081df337b757f4832a3e1dd9c13c4) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Add support for removing notifications when elements are deleted

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.31

## 0.10.22

### Patch Changes

- Updated dependencies [[`f16f1d0eafc338a9ebee7f2e630019cfaeee7724`](https://github.com/wso2/identity-apps/commit/f16f1d0eafc338a9ebee7f2e630019cfaeee7724), [`0c714793f572a0e1566e9aae0d4ce767823e1a9d`](https://github.com/wso2/identity-apps/commit/0c714793f572a0e1566e9aae0d4ce767823e1a9d)]:
  - @wso2is/admin.core.v1@2.49.30
  - @wso2is/admin.organizations.v1@2.27.5

## 0.10.21

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.29

## 0.10.20

### Patch Changes

- [#8912](https://github.com/wso2/identity-apps/pull/8912) [`22b67690629449b96755d90fdc92760ccc8abb4f`](https://github.com/wso2/identity-apps/commit/22b67690629449b96755d90fdc92760ccc8abb4f) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Introduce a validation layer with basic validations for flow builders

- Updated dependencies [[`5590133b214246a0f6483628368e1169d6a56896`](https://github.com/wso2/identity-apps/commit/5590133b214246a0f6483628368e1169d6a56896)]:
  - @wso2is/admin.organizations.v1@2.27.4
  - @wso2is/admin.core.v1@2.49.28

## 0.10.19

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.27

## 0.10.18

### Patch Changes

- [#8877](https://github.com/wso2/identity-apps/pull/8877) [`b5f794ba71bc76d53b5d3af21b1bc8e9bbb7d544`](https://github.com/wso2/identity-apps/commit/b5f794ba71bc76d53b5d3af21b1bc8e9bbb7d544) Thanks [@KD23243](https://github.com/KD23243)! - Improve flow builder

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.26

## 0.10.17

### Patch Changes

- [#8885](https://github.com/wso2/identity-apps/pull/8885) [`1eab05a0ef55c85d355e4ce5ad3e2beda0fc439b`](https://github.com/wso2/identity-apps/commit/1eab05a0ef55c85d355e4ce5ad3e2beda0fc439b) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Enhance the UX for i18n configuration in the flow builder

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.25

## 0.10.16

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.24

## 0.10.15

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.23

## 0.10.14

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.22

## 0.10.13

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.21

## 0.10.12

### Patch Changes

- [#8815](https://github.com/wso2/identity-apps/pull/8815) [`c387179c4549b6a51e05cc2abbd1dd46cd7aa62a`](https://github.com/wso2/identity-apps/commit/c387179c4549b6a51e05cc2abbd1dd46cd7aa62a) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Enhance the i18n configuration editor UX

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.20

## 0.10.11

### Patch Changes

- Updated dependencies [[`4165b0b0cb3cb5c807eb87bba871e6d2ff773541`](https://github.com/wso2/identity-apps/commit/4165b0b0cb3cb5c807eb87bba871e6d2ff773541)]:
  - @wso2is/admin.core.v1@2.49.19

## 0.10.10

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.18

## 0.10.9

### Patch Changes

- Updated dependencies [[`6071ecb8f9c65a33e07d970a60182abf70cd00ee`](https://github.com/wso2/identity-apps/commit/6071ecb8f9c65a33e07d970a60182abf70cd00ee)]:
  - @wso2is/admin.core.v1@2.49.17

## 0.10.8

### Patch Changes

- [#8786](https://github.com/wso2/identity-apps/pull/8786) [`7b3155d7c10c37eb4bd8efef0176aaea35451f09`](https://github.com/wso2/identity-apps/commit/7b3155d7c10c37eb4bd8efef0176aaea35451f09) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Fix the rich text editor synchronization issue

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.16

## 0.10.7

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.15

## 0.10.6

### Patch Changes

- [#8770](https://github.com/wso2/identity-apps/pull/8770) [`d4114cf60516154173cf3de2b73e82d36a63d7f3`](https://github.com/wso2/identity-apps/commit/d4114cf60516154173cf3de2b73e82d36a63d7f3) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Fix the Google registration failure and composer property field typing lag issue.

- Updated dependencies [[`b679e7000c50875be56b6f95f79a125a8ed27a8a`](https://github.com/wso2/identity-apps/commit/b679e7000c50875be56b6f95f79a125a8ed27a8a)]:
  - @wso2is/admin.organizations.v1@2.27.3
  - @wso2is/admin.core.v1@2.49.14

## 0.10.5

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.13

## 0.10.4

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.12

## 0.10.3

### Patch Changes

- [#8745](https://github.com/wso2/identity-apps/pull/8745) [`4bf5e4e4ffd0cb942efd86f8f5c9faf8cd8fd071`](https://github.com/wso2/identity-apps/commit/4bf5e4e4ffd0cb942efd86f8f5c9faf8cd8fd071) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Silence the 404 error for the i18n meta JSON extension request

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.11

## 0.10.2

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.10

## 0.10.1

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.9

## 0.10.0

### Minor Changes

- [#8736](https://github.com/wso2/identity-apps/pull/8736) [`e2d53eaf3a8c4d6bda03af358535864ce5c198d6`](https://github.com/wso2/identity-apps/commit/e2d53eaf3a8c4d6bda03af358535864ce5c198d6) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Add i18n support for flow builder

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.8
  - @wso2is/admin.flows.v1@1.0.18
  - @wso2is/admin.branding.v1@2.32.4

## 0.9.13

### Patch Changes

- Updated dependencies [[`e50f90cf4e4904c4d257e4b9b04623097934f9fa`](https://github.com/wso2/identity-apps/commit/e50f90cf4e4904c4d257e4b9b04623097934f9fa)]:
  - @wso2is/admin.flows.v1@1.0.17
  - @wso2is/admin.core.v1@2.49.1

## 0.9.12

### Patch Changes

- Updated dependencies [[`3632b9dfe3fe2dbfd0a0d272b2bf1e1a43a6a523`](https://github.com/wso2/identity-apps/commit/3632b9dfe3fe2dbfd0a0d272b2bf1e1a43a6a523), [`6a5567d97fd49b6e1c1869f4509b631b41d6d9c6`](https://github.com/wso2/identity-apps/commit/6a5567d97fd49b6e1c1869f4509b631b41d6d9c6)]:
  - @wso2is/admin.core.v1@2.48.0
  - @wso2is/admin.flows.v1@1.0.16

## 0.9.11

### Patch Changes

- [#8664](https://github.com/wso2/identity-apps/pull/8664) [`c927fb9e513ddc042cde81251cde106ca0a09c32`](https://github.com/wso2/identity-apps/commit/c927fb9e513ddc042cde81251cde106ca0a09c32) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Add component and step metadata to support step views

- Updated dependencies [[`f53aa7eec0893f28795ccb6afb92082be934a44c`](https://github.com/wso2/identity-apps/commit/f53aa7eec0893f28795ccb6afb92082be934a44c)]:
  - @wso2is/admin.core.v1@2.46.42
  - @wso2is/core@2.10.2

## 0.9.10

### Patch Changes

- [#8656](https://github.com/wso2/identity-apps/pull/8656) [`6c3e55ec90a4c4ccd69c4e05ab8c1e4406fd3dd1`](https://github.com/wso2/identity-apps/commit/6c3e55ec90a4c4ccd69c4e05ab8c1e4406fd3dd1) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Add steps for SMS OTP, Email OTP, Username & Password, and Passkeys

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.46.40

## 0.9.9

### Patch Changes

- [#8650](https://github.com/wso2/identity-apps/pull/8650) [`2b8df70c9f8acfbe2eeeb9a9d0053b107beb232b`](https://github.com/wso2/identity-apps/commit/2b8df70c9f8acfbe2eeeb9a9d0053b107beb232b) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Fix the reported bugs in the Runtime Portal during the testing round

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.46.38

## 0.9.8

### Patch Changes

- [#8638](https://github.com/wso2/identity-apps/pull/8638) [`827bdf5a896acc202e411a9e8a6dfaaeaf0439fe`](https://github.com/wso2/identity-apps/commit/827bdf5a896acc202e411a9e8a6dfaaeaf0439fe) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Force release modules

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.46.35

## 0.9.7

### Patch Changes

- [#8620](https://github.com/wso2/identity-apps/pull/8620) [`c9834ab6efad973327ef6cfbbd558f5c88496f32`](https://github.com/wso2/identity-apps/commit/c9834ab6efad973327ef6cfbbd558f5c88496f32) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Add static content support for execution steps

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.46.34

## 0.9.6

### Patch Changes

- [#8618](https://github.com/wso2/identity-apps/pull/8618) [`2e0c31a4c3f39f409ed3aa4b630007b81dea5bea`](https://github.com/wso2/identity-apps/commit/2e0c31a4c3f39f409ed3aa4b630007b81dea5bea) Thanks [@KD23243](https://github.com/KD23243)! - Add magic link templates for password recovery

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.46.33

## 0.9.5

### Patch Changes

- Updated dependencies [[`e4bacc6f7fabba38a995428ea0b0bb785d2f1d35`](https://github.com/wso2/identity-apps/commit/e4bacc6f7fabba38a995428ea0b0bb785d2f1d35)]:
  - @wso2is/admin.flows.v1@1.0.15
  - @wso2is/admin.core.v1@2.46.26

## 0.9.4

### Patch Changes

- [#8576](https://github.com/wso2/identity-apps/pull/8576) [`32f809bf44aa79cd7c87144466915fc9c6438ca5`](https://github.com/wso2/identity-apps/commit/32f809bf44aa79cd7c87144466915fc9c6438ca5) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Add support for generating the legacy self-registration flow from the Flow Builder

- Updated dependencies [[`79d24deec910ce3f4628decedd65c2f3bcddddfe`](https://github.com/wso2/identity-apps/commit/79d24deec910ce3f4628decedd65c2f3bcddddfe)]:
  - @wso2is/admin.flows.v1@1.0.14
  - @wso2is/admin.core.v1@2.46.25

## 0.9.3

### Patch Changes

- [#8573](https://github.com/wso2/identity-apps/pull/8573) [`c95c6d9d0066555b78b0e851f1ca58dca67e0031`](https://github.com/wso2/identity-apps/commit/c95c6d9d0066555b78b0e851f1ca58dca67e0031) Thanks [@ThaminduR](https://github.com/ThaminduR)! - Add social connection widgets

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.46.23

## 0.9.2

### Patch Changes

- [#8563](https://github.com/wso2/identity-apps/pull/8563) [`518889fccc67f829a5e497df54cfc6e238a06097`](https://github.com/wso2/identity-apps/commit/518889fccc67f829a5e497df54cfc6e238a06097) Thanks [@KD23243](https://github.com/KD23243)! - Refactor actions.json

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.46.18

## 0.9.1

### Patch Changes

- [#8560](https://github.com/wso2/identity-apps/pull/8560) [`241192e2ac434969b87b22e22ff794e9b5844451`](https://github.com/wso2/identity-apps/commit/241192e2ac434969b87b22e22ff794e9b5844451) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Add support for generating the basic template using the self-registration connector configurations

- Updated dependencies [[`241192e2ac434969b87b22e22ff794e9b5844451`](https://github.com/wso2/identity-apps/commit/241192e2ac434969b87b22e22ff794e9b5844451)]:
  - @wso2is/admin.flows.v1@1.0.13
  - @wso2is/admin.core.v1@2.46.17
  - @wso2is/core@2.9.5

## 0.9.0

### Minor Changes

- [#8536](https://github.com/wso2/identity-apps/pull/8536) [`b7d5766dd3c195f36ca62b3785943e402a8d4536`](https://github.com/wso2/identity-apps/commit/b7d5766dd3c195f36ca62b3785943e402a8d4536) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Add rich text support to the registration flow composer

### Patch Changes

- Updated dependencies [[`b7d5766dd3c195f36ca62b3785943e402a8d4536`](https://github.com/wso2/identity-apps/commit/b7d5766dd3c195f36ca62b3785943e402a8d4536)]:
  - @wso2is/admin.core.v1@2.46.10

## 0.8.5

### Patch Changes

- [#8523](https://github.com/wso2/identity-apps/pull/8523) [`d6d767eebc955a94dc0a3b878edd410090d493cb`](https://github.com/wso2/identity-apps/commit/d6d767eebc955a94dc0a3b878edd410090d493cb) Thanks [@KD23243](https://github.com/KD23243)! - Add ask password composer

- Updated dependencies [[`9ba2b7eaf1cdb3bcf533d92b915fe686f8ebaa53`](https://github.com/wso2/identity-apps/commit/9ba2b7eaf1cdb3bcf533d92b915fe686f8ebaa53), [`d6d767eebc955a94dc0a3b878edd410090d493cb`](https://github.com/wso2/identity-apps/commit/d6d767eebc955a94dc0a3b878edd410090d493cb)]:
  - @wso2is/admin.core.v1@2.46.9

## 0.8.4

### Patch Changes

- [#8494](https://github.com/wso2/identity-apps/pull/8494) [`ff7f467277d15c7d9db98f4581e13df80c678ddb`](https://github.com/wso2/identity-apps/commit/ff7f467277d15c7d9db98f4581e13df80c678ddb) Thanks [@KD23243](https://github.com/KD23243)! - Add flow composer for the password recovery flow

- Updated dependencies [[`ff7f467277d15c7d9db98f4581e13df80c678ddb`](https://github.com/wso2/identity-apps/commit/ff7f467277d15c7d9db98f4581e13df80c678ddb), [`cea049e8be75e74950f7ebbba2c2750abe4c0e62`](https://github.com/wso2/identity-apps/commit/cea049e8be75e74950f7ebbba2c2750abe4c0e62)]:
  - @wso2is/admin.core.v1@2.46.8

## 0.8.3

### Patch Changes

- [#8519](https://github.com/wso2/identity-apps/pull/8519) [`3071c17162606a29a43c98bf8fae4ba526ab0f2f`](https://github.com/wso2/identity-apps/commit/3071c17162606a29a43c98bf8fae4ba526ab0f2f) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Add a new property to identify plugin functions

## 0.8.2

### Patch Changes

- [#8492](https://github.com/wso2/identity-apps/pull/8492) [`a91868a9a99658e89c2e2169e766ccae3cd7cd20`](https://github.com/wso2/identity-apps/commit/a91868a9a99658e89c2e2169e766ccae3cd7cd20) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Improve confirm password behaviour of the flow builder.

- Updated dependencies [[`24ed4949898ff12edd895c0d36d9098fa36b7e8c`](https://github.com/wso2/identity-apps/commit/24ed4949898ff12edd895c0d36d9098fa36b7e8c)]:
  - @wso2is/core@2.9.4

## 0.8.1

### Patch Changes

- [#8501](https://github.com/wso2/identity-apps/pull/8501) [`14a8747910ed801671508c60c5769781fa022674`](https://github.com/wso2/identity-apps/commit/14a8747910ed801671508c60c5769781fa022674) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Disable the AI-generation template of registration flow builder

## 0.8.0

### Minor Changes

- [#8416](https://github.com/wso2/identity-apps/pull/8416) [`90a17579bddde8c429932caf4a318d873ff3e7d5`](https://github.com/wso2/identity-apps/commit/90a17579bddde8c429932caf4a318d873ff3e7d5) Thanks [@NipuniBhagya](https://github.com/NipuniBhagya)! - Introduce Passkey signup in registration orchestration

### Patch Changes

- Updated dependencies [[`76f192a81a134a773cb0896bb6febefca442324d`](https://github.com/wso2/identity-apps/commit/76f192a81a134a773cb0896bb6febefca442324d)]:
  - @wso2is/admin.core.v1@2.46.5

## 0.7.6

### Patch Changes

- [#8475](https://github.com/wso2/identity-apps/pull/8475) [`fa8fc079c3e1ccf25384881eb988c233994eb0dd`](https://github.com/wso2/identity-apps/commit/fa8fc079c3e1ccf25384881eb988c233994eb0dd) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Rename the Google Signup Executor to Google Executor

## 0.7.5

### Patch Changes

- [#8453](https://github.com/wso2/identity-apps/pull/8453) [`3a38e2eec2e6aa0257e8157744a7555923e8bfc4`](https://github.com/wso2/identity-apps/commit/3a38e2eec2e6aa0257e8157744a7555923e8bfc4) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Add support for plugin extensions in the flow builder core

## 0.7.4

### Patch Changes

- [#8455](https://github.com/wso2/identity-apps/pull/8455) [`919027258d7cf1a151e7258e2236b842896984f5`](https://github.com/wso2/identity-apps/commit/919027258d7cf1a151e7258e2236b842896984f5) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - add SMS OTP executor to the action button’s resource panel

## 0.7.3

### Patch Changes

- [#8443](https://github.com/wso2/identity-apps/pull/8443) [`c53613c5563ff9755ed247f18a0bbad33cccdf9c`](https://github.com/wso2/identity-apps/commit/c53613c5563ff9755ed247f18a0bbad33cccdf9c) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Fix drag icon visibility issue in composer elements.

## 0.7.2

### Patch Changes

- [#8428](https://github.com/wso2/identity-apps/pull/8428) [`378ddf06da7ac5924c663a1b599679a1f6fdc6d7`](https://github.com/wso2/identity-apps/commit/378ddf06da7ac5924c663a1b599679a1f6fdc6d7) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Add support for opening the property panel on double-clicking an element

## 0.7.1

### Patch Changes

- [#8414](https://github.com/wso2/identity-apps/pull/8414) [`c53a0c23b5fc777e65040f93d6fec90b1e30efd2`](https://github.com/wso2/identity-apps/commit/c53a0c23b5fc777e65040f93d6fec90b1e30efd2) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Add support for displaying hints in input fields in Composer

## 0.7.0

### Minor Changes

- [#8372](https://github.com/wso2/identity-apps/pull/8372) [`f90bee4c68608e5e989756546535a53bb6980016`](https://github.com/wso2/identity-apps/commit/f90bee4c68608e5e989756546535a53bb6980016) Thanks [@NipuniBhagya](https://github.com/NipuniBhagya)! - Introduce reCaptcha option in registration flow

## 0.6.0

### Minor Changes

- [#8369](https://github.com/wso2/identity-apps/pull/8369) [`118a97a70ecdaa237f03a3c38a6ecf8409cf54f5`](https://github.com/wso2/identity-apps/commit/118a97a70ecdaa237f03a3c38a6ecf8409cf54f5) Thanks [@NipuniBhagya](https://github.com/NipuniBhagya)! - Bump React DnD kit version

## 0.5.3

### Patch Changes

- [#8303](https://github.com/wso2/identity-apps/pull/8303) [`b620bda0c39d43594a60b96579d54a645a877696`](https://github.com/wso2/identity-apps/commit/b620bda0c39d43594a60b96579d54a645a877696) Thanks [@NipuniBhagya](https://github.com/NipuniBhagya)! - Add fixes and improvements to registration orchestration flow

- Updated dependencies [[`6427079247040e4ca2fae0edf2f2e4c570487b79`](https://github.com/wso2/identity-apps/commit/6427079247040e4ca2fae0edf2f2e4c570487b79), [`b620bda0c39d43594a60b96579d54a645a877696`](https://github.com/wso2/identity-apps/commit/b620bda0c39d43594a60b96579d54a645a877696)]:
  - @wso2is/admin.core.v1@2.45.8

## 0.5.2

### Patch Changes

- [#8238](https://github.com/wso2/identity-apps/pull/8238) [`c051cd60349a962f1d9a4e988611a5b9cc63872f`](https://github.com/wso2/identity-apps/commit/c051cd60349a962f1d9a4e988611a5b9cc63872f) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Bump oxygen-ui version to 2.4.2

- Updated dependencies [[`89e33fb2f5ebc6ae39c965d616aa7d7841a6ad1f`](https://github.com/wso2/identity-apps/commit/89e33fb2f5ebc6ae39c965d616aa7d7841a6ad1f), [`c051cd60349a962f1d9a4e988611a5b9cc63872f`](https://github.com/wso2/identity-apps/commit/c051cd60349a962f1d9a4e988611a5b9cc63872f)]:
  - @wso2is/admin.core.v1@2.45.2
  - @wso2is/common.ai.v1@2.27.3

## 0.5.1

### Patch Changes

- [#8235](https://github.com/wso2/identity-apps/pull/8235) [`92916a5ee73558585380dfa6bf7405998b7506f2`](https://github.com/wso2/identity-apps/commit/92916a5ee73558585380dfa6bf7405998b7506f2) Thanks [@NipuniBhagya](https://github.com/NipuniBhagya)! - Temporarily disable reCaptcha in composer

## 0.5.0

### Minor Changes

- [#8216](https://github.com/wso2/identity-apps/pull/8216) [`19322a678f21fcc094ea10bbb276517f7fc5f3ce`](https://github.com/wso2/identity-apps/commit/19322a678f21fcc094ea10bbb276517f7fc5f3ce) Thanks [@NipuniBhagya](https://github.com/NipuniBhagya)! - Inrtoduce recaptcha support in registration flow builder

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.45.1

## 0.4.5

### Patch Changes

- [#8042](https://github.com/wso2/identity-apps/pull/8042) [`7a7541c1c12150815af396417c4318e402f15cb2`](https://github.com/wso2/identity-apps/commit/7a7541c1c12150815af396417c4318e402f15cb2) Thanks [@brionmario](https://github.com/brionmario)! - Fix dnd issues in the sortable

- Updated dependencies [[`f93070869e72ecdd12393fc3a46fd9a13eaf56f3`](https://github.com/wso2/identity-apps/commit/f93070869e72ecdd12393fc3a46fd9a13eaf56f3)]:
  - @wso2is/admin.core.v1@2.43.4

## 0.4.4

### Patch Changes

- [#8034](https://github.com/wso2/identity-apps/pull/8034) [`9bd84635ada11909ad1d285cb85e94b7a47cb112`](https://github.com/wso2/identity-apps/commit/9bd84635ada11909ad1d285cb85e94b7a47cb112) Thanks [@brionmario](https://github.com/brionmario)! - Fix the initial zoom issue in the registration flow builder

- Updated dependencies [[`913fa68968a319095b93afaa24e8f71a1a7642a6`](https://github.com/wso2/identity-apps/commit/913fa68968a319095b93afaa24e8f71a1a7642a6)]:
  - @wso2is/core@2.7.2

## 0.4.3

### Patch Changes

- [#8023](https://github.com/wso2/identity-apps/pull/8023) [`16be5ce6f85edd3e7b635b1256916f7d34ce17d7`](https://github.com/wso2/identity-apps/commit/16be5ce6f85edd3e7b635b1256916f7d34ce17d7) Thanks [@brionmario](https://github.com/brionmario)! - Add `fitViewOptions`

## 0.4.2

### Patch Changes

- [#7912](https://github.com/wso2/identity-apps/pull/7912) [`431e4c6310b8d3cc80eb21fe377bdecaf1cf5148`](https://github.com/wso2/identity-apps/commit/431e4c6310b8d3cc80eb21fe377bdecaf1cf5148) Thanks [@brionmario](https://github.com/brionmario)! - Fix action type selection issues

## 0.4.1

### Patch Changes

- [#7903](https://github.com/wso2/identity-apps/pull/7903) [`d6b9e16942e72fb36d6be9e4e8b0c06f20269848`](https://github.com/wso2/identity-apps/commit/d6b9e16942e72fb36d6be9e4e8b0c06f20269848) Thanks [@brionmario](https://github.com/brionmario)! - Fix minor issues

## 0.4.0

### Minor Changes

- [#7891](https://github.com/wso2/identity-apps/pull/7891) [`29edf4fd3d7425985db9bb4103caf9d549e3570c`](https://github.com/wso2/identity-apps/commit/29edf4fd3d7425985db9bb4103caf9d549e3570c) Thanks [@brionmario](https://github.com/brionmario)! - Add feature announcement banner

### Patch Changes

- Updated dependencies [[`29edf4fd3d7425985db9bb4103caf9d549e3570c`](https://github.com/wso2/identity-apps/commit/29edf4fd3d7425985db9bb4103caf9d549e3570c)]:
  - @wso2is/admin.core.v1@2.43.0

## 0.3.2

### Patch Changes

- [#7879](https://github.com/wso2/identity-apps/pull/7879) [`55b8f381f2a3dd54a619e2ed3da35eaf97fcd93f`](https://github.com/wso2/identity-apps/commit/55b8f381f2a3dd54a619e2ed3da35eaf97fcd93f) Thanks [@brionmario](https://github.com/brionmario)! - Update delete button styling

- Updated dependencies [[`52aa54394406ef270f18c50b160e5320445bcd13`](https://github.com/wso2/identity-apps/commit/52aa54394406ef270f18c50b160e5320445bcd13)]:
  - @wso2is/common.ai.v1@2.26.2

## 0.3.1

### Patch Changes

- [#7872](https://github.com/wso2/identity-apps/pull/7872) [`ec1c1590ef33eab0d1473b1dae6f16e9aadfb7a3`](https://github.com/wso2/identity-apps/commit/ec1c1590ef33eab0d1473b1dae6f16e9aadfb7a3) Thanks [@brionmario](https://github.com/brionmario)! - Fix minor issues in AI flows

- Updated dependencies [[`ec1c1590ef33eab0d1473b1dae6f16e9aadfb7a3`](https://github.com/wso2/identity-apps/commit/ec1c1590ef33eab0d1473b1dae6f16e9aadfb7a3)]:
  - @wso2is/common.ai.v1@2.26.1

## 0.3.0

### Minor Changes

- [#7866](https://github.com/wso2/identity-apps/pull/7866) [`4d5ea9c18e0cb1cfb48c38d03e69e5aab09b425c`](https://github.com/wso2/identity-apps/commit/4d5ea9c18e0cb1cfb48c38d03e69e5aab09b425c) Thanks [@NipuniBhagya](https://github.com/NipuniBhagya)! - Introduce AI assisted registration flow builder

### Patch Changes

- [#7869](https://github.com/wso2/identity-apps/pull/7869) [`6498f644b373793599f8fa8c08100bee885fcf2a`](https://github.com/wso2/identity-apps/commit/6498f644b373793599f8fa8c08100bee885fcf2a) Thanks [@brionmario](https://github.com/brionmario)! - Fix minor issues in registration flow builder

- Updated dependencies [[`4d5ea9c18e0cb1cfb48c38d03e69e5aab09b425c`](https://github.com/wso2/identity-apps/commit/4d5ea9c18e0cb1cfb48c38d03e69e5aab09b425c)]:
  - @wso2is/common.ai.v1@2.26.0
  - @wso2is/admin.core.v1@2.42.3

## 0.2.4

### Patch Changes

- [#7868](https://github.com/wso2/identity-apps/pull/7868) [`09203b80ad75f0bc1fa473d704544cac4c066558`](https://github.com/wso2/identity-apps/commit/09203b80ad75f0bc1fa473d704544cac4c066558) Thanks [@brionmario](https://github.com/brionmario)! - Fix ordering issues

- Updated dependencies [[`aaf3a62625563cbadda5cef23ca3eac8e599ba5d`](https://github.com/wso2/identity-apps/commit/aaf3a62625563cbadda5cef23ca3eac8e599ba5d)]:
  - @wso2is/admin.core.v1@2.42.2

## 0.2.3

### Patch Changes

- [#7859](https://github.com/wso2/identity-apps/pull/7859) [`c7ebf8dff43fc4b6bf76f6916bb56305216a223a`](https://github.com/wso2/identity-apps/commit/c7ebf8dff43fc4b6bf76f6916bb56305216a223a) Thanks [@brionmario](https://github.com/brionmario)! - - Update cursor in breadcrumb & panel items
  - Fix widget property panel issues
  - Fix navigation issues with widgets

## 0.2.2

### Patch Changes

- [#7845](https://github.com/wso2/identity-apps/pull/7845) [`79920a286e16780ba5f62b1e47a85535ee9f8c49`](https://github.com/wso2/identity-apps/commit/79920a286e16780ba5f62b1e47a85535ee9f8c49) Thanks [@brionmario](https://github.com/brionmario)! - Fix ordering issues inside views & set the selected connection in redirection properties

* [#7848](https://github.com/wso2/identity-apps/pull/7848) [`a2d2bea040654f5ca7e9e1670c0bb52f060c16f5`](https://github.com/wso2/identity-apps/commit/a2d2bea040654f5ca7e9e1670c0bb52f060c16f5) Thanks [@brionmario](https://github.com/brionmario)! - - Auto open property panel based on template config
  - Improve the black view

## 0.2.1

### Patch Changes

- [#7831](https://github.com/wso2/identity-apps/pull/7831) [`57c8937653626be3a8f1e6b19ead521e1e7a5528`](https://github.com/wso2/identity-apps/commit/57c8937653626be3a8f1e6b19ead521e1e7a5528) Thanks [@brionmario](https://github.com/brionmario)! - Improve the Sign Up Composer

## 0.2.0

### Minor Changes

- [#7653](https://github.com/wso2/identity-apps/pull/7653) [`a8ab43d1fb107db42ebcb9b4c894a6caa3368fe9`](https://github.com/wso2/identity-apps/commit/a8ab43d1fb107db42ebcb9b4c894a6caa3368fe9) Thanks [@brionmario](https://github.com/brionmario)! - - Refactor `UserPreferencesProvider` and move it to a new `common.ui.v1` package.
  - Refactor the existing usages.
  - Persist the side panel state in the local storage.
  - https://github.com/wso2/product-is/issues/19315
  - Close the Navbar when a fresh user tries out the new Self Sign Up composer.

### Patch Changes

- Updated dependencies [[`a8ab43d1fb107db42ebcb9b4c894a6caa3368fe9`](https://github.com/wso2/identity-apps/commit/a8ab43d1fb107db42ebcb9b4c894a6caa3368fe9)]:
  - @wso2is/admin.core.v1@2.41.0

## 0.1.0

### Minor Changes

- [#7803](https://github.com/wso2/identity-apps/pull/7803) [`4dc7fa24e95b337cc3372864c2b86c89e654a50b`](https://github.com/wso2/identity-apps/commit/4dc7fa24e95b337cc3372864c2b86c89e654a50b) Thanks [@brionmario](https://github.com/brionmario)! - 🎉 Introduce Self Registration Sign-up Composer - https://github.com/wso2/product-is/issues/21562

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.40.7
