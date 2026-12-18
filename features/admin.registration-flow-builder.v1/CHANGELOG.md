# @wso2is/admin.registration-flow-builder.v1

## 0.16.6

### Patch Changes

- [#10818](https://github.com/wso2/identity-apps/pull/10818) [`b5f9d1acd70d27da5610e741f612ef50cd3460d9`](https://github.com/wso2/identity-apps/commit/b5f9d1acd70d27da5610e741f612ef50cd3460d9) Thanks [@Mahima-Sanketh-Git](https://github.com/Mahima-Sanketh-Git)! - Include shared organization-audience roles in the registration flow role selector and show audience labels for available and selected roles.

## 0.16.5

### Patch Changes

- [#10939](https://github.com/wso2/identity-apps/pull/10939) [`5f51f2e777f7e9e6657d27d97bc4301cc74dccf3`](https://github.com/wso2/identity-apps/commit/5f51f2e777f7e9e6657d27d97bc4301cc74dccf3) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Use the email as the username in the registration flow templates when the username must be an email

## 0.16.4

### Patch Changes

- Updated dependencies [[`46fff723a942f682784140f5042679959d9c8c9e`](https://github.com/wso2/identity-apps/commit/46fff723a942f682784140f5042679959d9c8c9e)]:
  - @wso2is/admin.flows.v1@1.3.0
  - @wso2is/admin.flow-builder-core.v1@0.18.0
  - @wso2is/admin.core.v1@2.65.0

## 0.16.3

### Patch Changes

- Updated dependencies [[`89d2dc5c4f601e2bea343ff4c598ccf39061d97e`](https://github.com/wso2/identity-apps/commit/89d2dc5c4f601e2bea343ff4c598ccf39061d97e)]:
  - @wso2is/admin.flow-builder-core.v1@0.17.0
  - @wso2is/admin.flows.v1@1.1.0
  - @wso2is/admin.core.v1@2.63.7

## 0.16.2

### Patch Changes

- [#10900](https://github.com/wso2/identity-apps/pull/10900) [`ff600bfc0d7f31b9e3bfbc851612a61ebffe9f0a`](https://github.com/wso2/identity-apps/commit/ff600bfc0d7f31b9e3bfbc851612a61ebffe9f0a) Thanks [@ashanthamara](https://github.com/ashanthamara)! - Allow only the array of strings data type for flow headers

- Updated dependencies [[`ff600bfc0d7f31b9e3bfbc851612a61ebffe9f0a`](https://github.com/wso2/identity-apps/commit/ff600bfc0d7f31b9e3bfbc851612a61ebffe9f0a)]:
  - @wso2is/admin.flow-builder-core.v1@0.16.2

## 0.16.1

### Patch Changes

- [#10787](https://github.com/wso2/identity-apps/pull/10787) [`6f9d70514f7abb0bc92e0a31e02e6725927e5fff`](https://github.com/wso2/identity-apps/commit/6f9d70514f7abb0bc92e0a31e02e6725927e5fff) Thanks [@pamodaaw](https://github.com/pamodaaw)! - Add a properties panel to configure the Authsignal action code of an Authsignal executor step, shown only when the Authsignal connector is deployed

- Updated dependencies [[`6f9d70514f7abb0bc92e0a31e02e6725927e5fff`](https://github.com/wso2/identity-apps/commit/6f9d70514f7abb0bc92e0a31e02e6725927e5fff)]:
  - @wso2is/admin.flow-builder-core.v1@0.16.1

## 0.16.0

### Minor Changes

- [#10890](https://github.com/wso2/identity-apps/pull/10890) [`575de49e6d88789969d548c53cd8683d7186c749`](https://github.com/wso2/identity-apps/commit/575de49e6d88789969d548c53cd8683d7186c749) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Register another device by scanning a QR code and entering the pairing code shown on it. Add a QR code component, per-phase component rules and device registration widgets and templates to the flow builders.

### Patch Changes

- Updated dependencies [[`575de49e6d88789969d548c53cd8683d7186c749`](https://github.com/wso2/identity-apps/commit/575de49e6d88789969d548c53cd8683d7186c749)]:
  - @wso2is/admin.flow-builder-core.v1@0.16.0
  - @wso2is/admin.core.v1@2.63.6
  - @wso2is/admin.flows.v1@1.0.186

## 0.15.1

### Patch Changes

- [#10872](https://github.com/wso2/identity-apps/pull/10872) [`29083b8a4d09422b98a6386f313d25657a36d497`](https://github.com/wso2/identity-apps/commit/29083b8a4d09422b98a6386f313d25657a36d497) Thanks [@ThaminduR](https://github.com/ThaminduR)! - Fix the flow builder getting stuck on "Flow generation complete!" when a flow is generated with AI a second time without reloading the page

  Show "Generating your flow..." while the flow builder generates a flow with AI, and "Applying final touches..." once the generation has run for a while

## 0.15.0

### Minor Changes

- [#10838](https://github.com/wso2/identity-apps/pull/10838) [`c894cac48f1f9682f0718d71742986c10c0701b5`](https://github.com/wso2/identity-apps/commit/c894cac48f1f9682f0718d71742986c10c0701b5) Thanks [@ashanthamara](https://github.com/ashanthamara)! - Add flow variables for headers and runtime values, with an A/B testing key in the accounts portal

### Patch Changes

- Updated dependencies [[`c894cac48f1f9682f0718d71742986c10c0701b5`](https://github.com/wso2/identity-apps/commit/c894cac48f1f9682f0718d71742986c10c0701b5)]:
  - @wso2is/admin.core.v1@2.63.2
  - @wso2is/admin.flow-builder-core.v1@0.15.0
  - @wso2is/admin.flows.v1@1.0.185

## 0.14.0

### Minor Changes

- [#10835](https://github.com/wso2/identity-apps/pull/10835) [`eeacfebf1353235777742e170ea2f21b8e7e7471`](https://github.com/wso2/identity-apps/commit/eeacfebf1353235777742e170ea2f21b8e7e7471) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Add device policy selection, authentication validation and a starter template for the device registration step in the registration flow builders

### Patch Changes

- Updated dependencies [[`eeacfebf1353235777742e170ea2f21b8e7e7471`](https://github.com/wso2/identity-apps/commit/eeacfebf1353235777742e170ea2f21b8e7e7471)]:
  - @wso2is/admin.flow-builder-core.v1@0.14.0
  - @wso2is/admin.core.v1@2.63.1
  - @wso2is/admin.flows.v1@1.0.184

## 0.13.1

### Patch Changes

- [#10801](https://github.com/wso2/identity-apps/pull/10801) [`eab69a3987d89016248fab31b7df480ff6b5970b`](https://github.com/wso2/identity-apps/commit/eab69a3987d89016248fab31b7df480ff6b5970b) Thanks [@Mahima-Sanketh-Git](https://github.com/Mahima-Sanketh-Git)! - Improve the self-registration flow completion properties layout and wording with grouped account and organization settings, user placement radio options, and a locked default role chip.

## 0.13.0

### Minor Changes

- [#10784](https://github.com/wso2/identity-apps/pull/10784) [`82708b9dd3a1b64b899c0149b8f7d08b248bd62f`](https://github.com/wso2/identity-apps/commit/82708b9dd3a1b64b899c0149b8f7d08b248bd62f) Thanks [@ashanthamara](https://github.com/ashanthamara)! - Add decision steps to the flow builder, which route a flow to one of its branches by rules on the flow's data

### Patch Changes

- Updated dependencies [[`82708b9dd3a1b64b899c0149b8f7d08b248bd62f`](https://github.com/wso2/identity-apps/commit/82708b9dd3a1b64b899c0149b8f7d08b248bd62f)]:
  - @wso2is/admin.core.v1@2.61.2
  - @wso2is/admin.flow-builder-core.v1@0.13.0
  - @wso2is/admin.flows.v1@1.0.183

## 0.12.1

### Patch Changes

- [#10791](https://github.com/wso2/identity-apps/pull/10791) [`fe6151ffdc8ab350d6e4d63cde0b4d9ccf9398d9`](https://github.com/wso2/identity-apps/commit/fe6151ffdc8ab350d6e4d63cde0b4d9ccf9398d9) Thanks [@Mahima-Sanketh-Git](https://github.com/Mahima-Sanketh-Git)! - Show only roles shared with new organizations in the role picker and warn when previously selected roles are no longer shared.

- Updated dependencies [[`fe6151ffdc8ab350d6e4d63cde0b4d9ccf9398d9`](https://github.com/wso2/identity-apps/commit/fe6151ffdc8ab350d6e4d63cde0b4d9ccf9398d9)]:
  - @wso2is/admin.organizations.v1@2.29.1

## 0.12.0

### Minor Changes

- [#10746](https://github.com/wso2/identity-apps/pull/10746) [`15dfc4d39d846c90072e69d8759eeac0f216e5d4`](https://github.com/wso2/identity-apps/commit/15dfc4d39d846c90072e69d8759eeac0f216e5d4) Thanks [@Mahima-Sanketh-Git](https://github.com/Mahima-Sanketh-Git)! - Add organization onboarding fields, provisioning settings, role selection, and organization attribute selection in flow-extension access configuration.

### Patch Changes

- Updated dependencies [[`15dfc4d39d846c90072e69d8759eeac0f216e5d4`](https://github.com/wso2/identity-apps/commit/15dfc4d39d846c90072e69d8759eeac0f216e5d4)]:
  - @wso2is/admin.flow-builder-core.v1@0.12.0
  - @wso2is/admin.core.v1@2.61.1
  - @wso2is/admin.flows.v1@1.0.182

## 0.11.1

### Patch Changes

- [#10756](https://github.com/wso2/identity-apps/pull/10756) [`93ec239348a1f8e7acabe6ef55d3a846a1b59ac8`](https://github.com/wso2/identity-apps/commit/93ec239348a1f8e7acabe6ef55d3a846a1b59ac8) Thanks [@Mahima-Sanketh-Git](https://github.com/Mahima-Sanketh-Git)! - Remove the duplicate Flow Extension step from the registration flow builder resource panel.

## 0.11.0

### Minor Changes

- [#10615](https://github.com/wso2/identity-apps/pull/10615) [`48bc2416dfc2a2e40699f1fd8e95ddd4893e0a11`](https://github.com/wso2/identity-apps/commit/48bc2416dfc2a2e40699f1fd8e95ddd4893e0a11) Thanks [@Zeta201](https://github.com/Zeta201)! - Add UI implementation for OpenID4VP digital wallet authentication, including presentation definitions management, trusted issuer configuration, digital wallet connection wizard, and flow builder canvas support.

### Patch Changes

- Updated dependencies [[`48bc2416dfc2a2e40699f1fd8e95ddd4893e0a11`](https://github.com/wso2/identity-apps/commit/48bc2416dfc2a2e40699f1fd8e95ddd4893e0a11)]:
  - @wso2is/admin.core.v1@2.60.0
  - @wso2is/admin.feature-gate.v1@1.11.0
  - @wso2is/admin.flow-builder-core.v1@0.11.0
  - @wso2is/admin.flows.v1@1.0.181

## 0.10.178

### Patch Changes

- [#10607](https://github.com/wso2/identity-apps/pull/10607) [`92f04ea2aeb793dd159c54ef93c4c3fd1a33c2ed`](https://github.com/wso2/identity-apps/commit/92f04ea2aeb793dd159c54ef93c4c3fd1a33c2ed) Thanks [@VIHANGAGIT](https://github.com/VIHANGAGIT)! - Resolve steps in flow builder for dynamically registered executors from /dropins

- Updated dependencies [[`92f04ea2aeb793dd159c54ef93c4c3fd1a33c2ed`](https://github.com/wso2/identity-apps/commit/92f04ea2aeb793dd159c54ef93c4c3fd1a33c2ed)]:
  - @wso2is/admin.flow-builder-core.v1@0.10.224

## 0.10.177

### Patch Changes

- [#10430](https://github.com/wso2/identity-apps/pull/10430) [`4ebf145fc3bd1b76f5304ea1d374023fd2859a5a`](https://github.com/wso2/identity-apps/commit/4ebf145fc3bd1b76f5304ea1d374023fd2859a5a) Thanks [@Mahima-Sanketh-Git](https://github.com/Mahima-Sanketh-Git)! - Add support for configuring link target behavior in Rich Text Editor

- Updated dependencies [[`4ebf145fc3bd1b76f5304ea1d374023fd2859a5a`](https://github.com/wso2/identity-apps/commit/4ebf145fc3bd1b76f5304ea1d374023fd2859a5a)]:
  - @wso2is/admin.flow-builder-core.v1@0.10.222

## 0.10.176

### Patch Changes

- [#10375](https://github.com/wso2/identity-apps/pull/10375) [`3c89aa4a568dd851faffa49a5e0cfe53f8191dd5`](https://github.com/wso2/identity-apps/commit/3c89aa4a568dd851faffa49a5e0cfe53f8191dd5) Thanks [@hwupathum](https://github.com/hwupathum)! - Add default policies UI

- Updated dependencies [[`3c89aa4a568dd851faffa49a5e0cfe53f8191dd5`](https://github.com/wso2/identity-apps/commit/3c89aa4a568dd851faffa49a5e0cfe53f8191dd5)]:
  - @wso2is/admin.core.v1@2.57.18
  - @wso2is/admin.flow-builder-core.v1@0.10.219
  - @wso2is/common.consents.v1@1.0.3

## 0.10.175

### Patch Changes

- [#10350](https://github.com/wso2/identity-apps/pull/10350) [`2282759fcffa31ca2d3ec513f353aaed00700185`](https://github.com/wso2/identity-apps/commit/2282759fcffa31ca2d3ec513f353aaed00700185) Thanks [@ImalshaD](https://github.com/ImalshaD)! - Add user_identifier to flow builder.

- Updated dependencies [[`2282759fcffa31ca2d3ec513f353aaed00700185`](https://github.com/wso2/identity-apps/commit/2282759fcffa31ca2d3ec513f353aaed00700185), [`719f2bb79f04803d0fa0c74206f0d326bac10f55`](https://github.com/wso2/identity-apps/commit/719f2bb79f04803d0fa0c74206f0d326bac10f55)]:
  - @wso2is/admin.flow-builder-core.v1@0.10.218
  - @wso2is/common.branding.v1@2.28.5

## 0.10.174

### Patch Changes

- [#10329](https://github.com/wso2/identity-apps/pull/10329) [`3b9b7c925601820a0105f0c016bb288cfda2f5b0`](https://github.com/wso2/identity-apps/commit/3b9b7c925601820a0105f0c016bb288cfda2f5b0) Thanks [@hwupathum](https://github.com/hwupathum)! - Add preference management management UI

- Updated dependencies [[`3b9b7c925601820a0105f0c016bb288cfda2f5b0`](https://github.com/wso2/identity-apps/commit/3b9b7c925601820a0105f0c016bb288cfda2f5b0)]:
  - @wso2is/admin.flow-builder-core.v1@0.10.217
  - @wso2is/common.consents.v1@1.0.2

## 0.10.173

### Patch Changes

- [#10331](https://github.com/wso2/identity-apps/pull/10331) [`b0fbf72335c6dcb6790f62a6e7bcc3c8e2b7407a`](https://github.com/wso2/identity-apps/commit/b0fbf72335c6dcb6790f62a6e7bcc3c8e2b7407a) Thanks [@pavinduLakshan](https://github.com/pavinduLakshan)! - Introduce in flow extension configuration support to registration flow builder

- Updated dependencies [[`b0fbf72335c6dcb6790f62a6e7bcc3c8e2b7407a`](https://github.com/wso2/identity-apps/commit/b0fbf72335c6dcb6790f62a6e7bcc3c8e2b7407a)]:
  - @wso2is/admin.core.v1@2.57.14
  - @wso2is/admin.flow-builder-core.v1@0.10.215

## 0.10.172

### Patch Changes

- [#10286](https://github.com/wso2/identity-apps/pull/10286) [`ae1042b0dc0214dd9a5fbddb9d1b05194cb814c0`](https://github.com/wso2/identity-apps/commit/ae1042b0dc0214dd9a5fbddb9d1b05194cb814c0) Thanks [@hwupathum](https://github.com/hwupathum)! - Add consent management related features

- Updated dependencies [[`ae1042b0dc0214dd9a5fbddb9d1b05194cb814c0`](https://github.com/wso2/identity-apps/commit/ae1042b0dc0214dd9a5fbddb9d1b05194cb814c0)]:
  - @wso2is/common.consents.v1@1.0.0
  - @wso2is/admin.core.v1@2.57.10
  - @wso2is/admin.flow-builder-core.v1@0.10.214
  - @wso2is/common.branding.v1@2.28.4

## 0.10.171

### Patch Changes

- [#10219](https://github.com/wso2/identity-apps/pull/10219) [`783edc1aa96f58facf455b05d204b3bb066ba65c`](https://github.com/wso2/identity-apps/commit/783edc1aa96f58facf455b05d204b3bb066ba65c) Thanks [@NotoriousTechWorker](https://github.com/NotoriousTechWorker)! - Remove duplicate exports

- Updated dependencies [[`783edc1aa96f58facf455b05d204b3bb066ba65c`](https://github.com/wso2/identity-apps/commit/783edc1aa96f58facf455b05d204b3bb066ba65c)]:
  - @wso2is/admin.flow-builder-core.v1@0.10.212
  - @wso2is/admin.validation.v1@2.28.4
  - @wso2is/admin.claims.v1@2.31.2
  - @wso2is/admin.rules.v1@0.7.50
  - @wso2is/admin.core.v1@2.57.6

## 0.10.170

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.57.1
  - @wso2is/admin.flow-builder-core.v1@0.10.210
  - @wso2is/admin.rules.v1@0.7.49
  - @wso2is/admin.flows.v1@1.0.179

## 0.10.169

### Patch Changes

- Updated dependencies [[`13a622370c3a3aaa07dadd0bec22ceb9ff486fea`](https://github.com/wso2/identity-apps/commit/13a622370c3a3aaa07dadd0bec22ceb9ff486fea)]:
  - @wso2is/admin.core.v1@2.57.0
  - @wso2is/common.ai.v1@2.28.0
  - @wso2is/core@2.13.0
  - @wso2is/admin.rules.v1@0.7.48
  - @wso2is/admin.flow-builder-core.v1@0.10.209
  - @wso2is/admin.flows.v1@1.0.178

## 0.10.168

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.rules.v1@0.7.47
  - @wso2is/admin.core.v1@2.56.1
  - @wso2is/admin.flow-builder-core.v1@0.10.208
  - @wso2is/admin.flows.v1@1.0.177

## 0.10.167

### Patch Changes

- Updated dependencies [[`793c5bde494bdde069a0fbc0b5311d279938ceb9`](https://github.com/wso2/identity-apps/commit/793c5bde494bdde069a0fbc0b5311d279938ceb9)]:
  - @wso2is/admin.core.v1@2.56.0
  - @wso2is/admin.rules.v1@0.7.46
  - @wso2is/admin.flow-builder-core.v1@0.10.207
  - @wso2is/admin.flows.v1@1.0.176

## 0.10.166

### Patch Changes

- Updated dependencies [[`dd01f38682fd189b94802e06b3473a312c1bf7b1`](https://github.com/wso2/identity-apps/commit/dd01f38682fd189b94802e06b3473a312c1bf7b1)]:
  - @wso2is/admin.feature-gate.v1@1.9.5
  - @wso2is/access-control@3.5.6
  - @wso2is/admin.flows.v1@1.0.175
  - @wso2is/admin.rules.v1@0.7.45
  - @wso2is/admin.core.v1@2.55.29
  - @wso2is/admin.flow-builder-core.v1@0.10.206

## 0.10.165

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.55.28
  - @wso2is/admin.flow-builder-core.v1@0.10.205
  - @wso2is/admin.rules.v1@0.7.44
  - @wso2is/admin.flows.v1@1.0.174

## 0.10.164

### Patch Changes

- Updated dependencies [[`a27ac0c8a6d65ac6995b5a70db973a14b32fdcfe`](https://github.com/wso2/identity-apps/commit/a27ac0c8a6d65ac6995b5a70db973a14b32fdcfe)]:
  - @wso2is/admin.feature-gate.v1@1.9.4
  - @wso2is/access-control@3.5.5
  - @wso2is/admin.flows.v1@1.0.173
  - @wso2is/admin.rules.v1@0.7.43
  - @wso2is/admin.core.v1@2.55.27
  - @wso2is/admin.flow-builder-core.v1@0.10.204

## 0.10.163

### Patch Changes

- Updated dependencies [[`95c89b5e1111586c0cecd491f109d8aab83ad3ee`](https://github.com/wso2/identity-apps/commit/95c89b5e1111586c0cecd491f109d8aab83ad3ee)]:
  - @wso2is/admin.feature-gate.v1@1.9.3
  - @wso2is/access-control@3.5.4
  - @wso2is/admin.flows.v1@1.0.172
  - @wso2is/admin.rules.v1@0.7.42
  - @wso2is/admin.core.v1@2.55.26
  - @wso2is/admin.flow-builder-core.v1@0.10.203

## 0.10.162

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.55.25
  - @wso2is/admin.flow-builder-core.v1@0.10.202
  - @wso2is/admin.rules.v1@0.7.41
  - @wso2is/admin.flows.v1@1.0.171

## 0.10.161

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.rules.v1@0.7.40
  - @wso2is/admin.core.v1@2.55.24
  - @wso2is/admin.flow-builder-core.v1@0.10.201
  - @wso2is/admin.flows.v1@1.0.170

## 0.10.160

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.55.23
  - @wso2is/admin.flow-builder-core.v1@0.10.200
  - @wso2is/admin.rules.v1@0.7.39
  - @wso2is/admin.flows.v1@1.0.169

## 0.10.159

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.55.22
  - @wso2is/admin.flow-builder-core.v1@0.10.199
  - @wso2is/admin.rules.v1@0.7.38
  - @wso2is/admin.flows.v1@1.0.168

## 0.10.158

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.55.21
  - @wso2is/admin.flow-builder-core.v1@0.10.198
  - @wso2is/admin.rules.v1@0.7.37
  - @wso2is/admin.flows.v1@1.0.167

## 0.10.157

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.55.20
  - @wso2is/admin.flow-builder-core.v1@0.10.197
  - @wso2is/admin.rules.v1@0.7.36
  - @wso2is/admin.flows.v1@1.0.166

## 0.10.156

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.55.19
  - @wso2is/admin.flow-builder-core.v1@0.10.196
  - @wso2is/admin.rules.v1@0.7.35
  - @wso2is/admin.flows.v1@1.0.165

## 0.10.155

### Patch Changes

- Updated dependencies [[`bcb014a1f88998b61d27632549c6e1f7a2f69811`](https://github.com/wso2/identity-apps/commit/bcb014a1f88998b61d27632549c6e1f7a2f69811)]:
  - @wso2is/core@2.12.13
  - @wso2is/admin.core.v1@2.55.18
  - @wso2is/admin.flow-builder-core.v1@0.10.195
  - @wso2is/admin.rules.v1@0.7.34
  - @wso2is/admin.flows.v1@1.0.164

## 0.10.154

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.55.17
  - @wso2is/admin.flow-builder-core.v1@0.10.194
  - @wso2is/admin.rules.v1@0.7.33
  - @wso2is/admin.flows.v1@1.0.163

## 0.10.153

### Patch Changes

- Updated dependencies [[`5066889ff2e1a7d789c05218c822d1df271148da`](https://github.com/wso2/identity-apps/commit/5066889ff2e1a7d789c05218c822d1df271148da)]:
  - @wso2is/admin.core.v1@2.55.16
  - @wso2is/admin.flow-builder-core.v1@0.10.193
  - @wso2is/admin.flows.v1@1.0.162
  - @wso2is/admin.rules.v1@0.7.32

## 0.10.152

### Patch Changes

- Updated dependencies [[`61cd356ee61eaf81e40f4a7118c1af7a66438361`](https://github.com/wso2/identity-apps/commit/61cd356ee61eaf81e40f4a7118c1af7a66438361)]:
  - @wso2is/admin.claims.v1@2.31.0
  - @wso2is/core@2.12.11
  - @wso2is/admin.core.v1@2.55.15
  - @wso2is/admin.flow-builder-core.v1@0.10.192
  - @wso2is/admin.rules.v1@0.7.31
  - @wso2is/admin.flows.v1@1.0.161

## 0.10.151

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.55.14
  - @wso2is/admin.flow-builder-core.v1@0.10.191
  - @wso2is/admin.rules.v1@0.7.30
  - @wso2is/admin.flows.v1@1.0.160

## 0.10.150

### Patch Changes

- Updated dependencies [[`6137b75af107167be60698614ceacb2bed1216df`](https://github.com/wso2/identity-apps/commit/6137b75af107167be60698614ceacb2bed1216df)]:
  - @wso2is/admin.core.v1@2.55.13
  - @wso2is/admin.flow-builder-core.v1@0.10.190
  - @wso2is/admin.flows.v1@1.0.159
  - @wso2is/admin.rules.v1@0.7.29

## 0.10.149

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.55.12
  - @wso2is/admin.flow-builder-core.v1@0.10.189
  - @wso2is/admin.rules.v1@0.7.28
  - @wso2is/admin.flows.v1@1.0.158

## 0.10.148

### Patch Changes

- Updated dependencies [[`aa063b32848f472383119a186e27477258f45706`](https://github.com/wso2/identity-apps/commit/aa063b32848f472383119a186e27477258f45706)]:
  - @wso2is/admin.core.v1@2.55.11
  - @wso2is/admin.flow-builder-core.v1@0.10.188
  - @wso2is/admin.rules.v1@0.7.27
  - @wso2is/admin.flows.v1@1.0.157

## 0.10.147

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.rules.v1@0.7.26
  - @wso2is/admin.flow-builder-core.v1@0.10.187
  - @wso2is/admin.core.v1@2.55.10
  - @wso2is/admin.flows.v1@1.0.156

## 0.10.146

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.rules.v1@0.7.25
  - @wso2is/admin.core.v1@2.55.9
  - @wso2is/admin.flow-builder-core.v1@0.10.186
  - @wso2is/admin.flows.v1@1.0.155

## 0.10.145

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.55.8
  - @wso2is/admin.flow-builder-core.v1@0.10.185
  - @wso2is/admin.rules.v1@0.7.24
  - @wso2is/admin.flows.v1@1.0.154

## 0.10.144

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.55.7
  - @wso2is/admin.flow-builder-core.v1@0.10.184
  - @wso2is/admin.rules.v1@0.7.23
  - @wso2is/admin.flows.v1@1.0.153

## 0.10.143

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.55.6
  - @wso2is/admin.flow-builder-core.v1@0.10.183
  - @wso2is/admin.flows.v1@1.0.152
  - @wso2is/admin.rules.v1@0.7.22

## 0.10.142

### Patch Changes

- Updated dependencies [[`41126304808de0c2e09081771c18c77e2b3236a1`](https://github.com/wso2/identity-apps/commit/41126304808de0c2e09081771c18c77e2b3236a1)]:
  - @wso2is/admin.rules.v1@0.7.21
  - @wso2is/admin.core.v1@2.55.5
  - @wso2is/admin.flow-builder-core.v1@0.10.182
  - @wso2is/admin.flows.v1@1.0.151

## 0.10.141

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.55.4
  - @wso2is/admin.flow-builder-core.v1@0.10.181
  - @wso2is/admin.rules.v1@0.7.20
  - @wso2is/admin.flows.v1@1.0.150

## 0.10.140

### Patch Changes

- [#9875](https://github.com/wso2/identity-apps/pull/9875) [`75dc24fe314a0c3e90fba9b52eb2974801bd464d`](https://github.com/wso2/identity-apps/commit/75dc24fe314a0c3e90fba9b52eb2974801bd464d) Thanks [@RavindiFernando](https://github.com/RavindiFernando)! - Revert Axios and SDK version bumps

- Updated dependencies [[`75dc24fe314a0c3e90fba9b52eb2974801bd464d`](https://github.com/wso2/identity-apps/commit/75dc24fe314a0c3e90fba9b52eb2974801bd464d)]:
  - @wso2is/admin.flow-builder-core.v1@0.10.180
  - @wso2is/admin.feature-gate.v1@1.9.2
  - @wso2is/admin.validation.v1@2.28.3
  - @wso2is/common.branding.v1@2.28.3
  - @wso2is/admin.claims.v1@2.30.6
  - @wso2is/admin.flows.v1@1.0.149
  - @wso2is/admin.rules.v1@0.7.19
  - @wso2is/admin.core.v1@2.55.3
  - @wso2is/access-control@3.5.3
  - @wso2is/core@2.12.10

## 0.10.139

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.55.2
  - @wso2is/admin.flow-builder-core.v1@0.10.179
  - @wso2is/admin.rules.v1@0.7.18
  - @wso2is/admin.flows.v1@1.0.148

## 0.10.138

### Patch Changes

- Updated dependencies [[`410f5901427656fae17dd31db77efe138f111b9f`](https://github.com/wso2/identity-apps/commit/410f5901427656fae17dd31db77efe138f111b9f)]:
  - @wso2is/admin.core.v1@2.55.1
  - @wso2is/admin.flow-builder-core.v1@0.10.178
  - @wso2is/admin.flows.v1@1.0.147
  - @wso2is/admin.rules.v1@0.7.17

## 0.10.137

### Patch Changes

- Updated dependencies [[`889ba146a770d03968eed6bd8ecdf9b2f41df5e4`](https://github.com/wso2/identity-apps/commit/889ba146a770d03968eed6bd8ecdf9b2f41df5e4)]:
  - @wso2is/admin.core.v1@2.55.0
  - @wso2is/admin.flow-builder-core.v1@0.10.177
  - @wso2is/admin.flows.v1@1.0.146
  - @wso2is/admin.rules.v1@0.7.16

## 0.10.136

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.54.32
  - @wso2is/admin.flow-builder-core.v1@0.10.176
  - @wso2is/admin.rules.v1@0.7.15
  - @wso2is/admin.flows.v1@1.0.145

## 0.10.135

### Patch Changes

- Updated dependencies [[`2cad6ed902817e50e522628726732802503f5893`](https://github.com/wso2/identity-apps/commit/2cad6ed902817e50e522628726732802503f5893)]:
  - @wso2is/admin.validation.v1@2.28.2
  - @wso2is/admin.core.v1@2.54.31
  - @wso2is/core@2.12.9
  - @wso2is/admin.flow-builder-core.v1@0.10.175
  - @wso2is/admin.flows.v1@1.0.144
  - @wso2is/admin.rules.v1@0.7.14

## 0.10.134

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.54.30
  - @wso2is/admin.flow-builder-core.v1@0.10.174
  - @wso2is/admin.rules.v1@0.7.13
  - @wso2is/admin.flows.v1@1.0.143

## 0.10.133

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.54.29
  - @wso2is/admin.flow-builder-core.v1@0.10.173
  - @wso2is/admin.rules.v1@0.7.12
  - @wso2is/admin.flows.v1@1.0.142

## 0.10.132

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.rules.v1@0.7.11
  - @wso2is/admin.core.v1@2.54.28
  - @wso2is/admin.flow-builder-core.v1@0.10.172
  - @wso2is/admin.flows.v1@1.0.141

## 0.10.131

### Patch Changes

- Updated dependencies [[`d017740b584334c955953a9a8c99608040decd9c`](https://github.com/wso2/identity-apps/commit/d017740b584334c955953a9a8c99608040decd9c)]:
  - @wso2is/admin.claims.v1@2.30.5
  - @wso2is/admin.core.v1@2.54.27
  - @wso2is/admin.flow-builder-core.v1@0.10.171
  - @wso2is/admin.flows.v1@1.0.140
  - @wso2is/admin.rules.v1@0.7.10

## 0.10.130

### Patch Changes

- Updated dependencies [[`c1fabf4ef861da56adba0ed0fc10aa65638471fc`](https://github.com/wso2/identity-apps/commit/c1fabf4ef861da56adba0ed0fc10aa65638471fc)]:
  - @wso2is/admin.claims.v1@2.30.4
  - @wso2is/admin.core.v1@2.54.26
  - @wso2is/admin.flow-builder-core.v1@0.10.170
  - @wso2is/admin.rules.v1@0.7.9
  - @wso2is/admin.flows.v1@1.0.139

## 0.10.129

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.54.25
  - @wso2is/admin.flow-builder-core.v1@0.10.169
  - @wso2is/admin.rules.v1@0.7.8
  - @wso2is/admin.flows.v1@1.0.138

## 0.10.128

### Patch Changes

- Updated dependencies [[`6142c1c56cb418e81d34da5e937c9c37675f937c`](https://github.com/wso2/identity-apps/commit/6142c1c56cb418e81d34da5e937c9c37675f937c)]:
  - @wso2is/admin.core.v1@2.54.24
  - @wso2is/admin.flow-builder-core.v1@0.10.168
  - @wso2is/admin.flows.v1@1.0.137
  - @wso2is/admin.rules.v1@0.7.7

## 0.10.127

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.54.23
  - @wso2is/admin.flow-builder-core.v1@0.10.167
  - @wso2is/admin.rules.v1@0.7.6
  - @wso2is/admin.flows.v1@1.0.136

## 0.10.126

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.54.22
  - @wso2is/admin.flow-builder-core.v1@0.10.166
  - @wso2is/admin.rules.v1@0.7.5
  - @wso2is/admin.flows.v1@1.0.135

## 0.10.125

### Patch Changes

- Updated dependencies [[`c8422c3d21f61ab18de1240ec7bc3b3f6bfe5bfe`](https://github.com/wso2/identity-apps/commit/c8422c3d21f61ab18de1240ec7bc3b3f6bfe5bfe)]:
  - @wso2is/admin.validation.v1@2.28.1
  - @wso2is/admin.flow-builder-core.v1@0.10.165
  - @wso2is/admin.core.v1@2.54.21
  - @wso2is/admin.flows.v1@1.0.134
  - @wso2is/admin.rules.v1@0.7.4

## 0.10.124

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.54.20
  - @wso2is/admin.flow-builder-core.v1@0.10.164
  - @wso2is/admin.rules.v1@0.7.3
  - @wso2is/admin.flows.v1@1.0.133

## 0.10.123

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.54.19
  - @wso2is/admin.flow-builder-core.v1@0.10.163
  - @wso2is/admin.rules.v1@0.7.2
  - @wso2is/admin.flows.v1@1.0.132

## 0.10.122

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.54.18
  - @wso2is/admin.flow-builder-core.v1@0.10.162
  - @wso2is/admin.rules.v1@0.7.1
  - @wso2is/admin.flows.v1@1.0.131

## 0.10.121

### Patch Changes

- Updated dependencies [[`98be11798211c36636778c925819b578d4fbeabd`](https://github.com/wso2/identity-apps/commit/98be11798211c36636778c925819b578d4fbeabd), [`8f189290049855d403087514cbdc0b9ca2892ab8`](https://github.com/wso2/identity-apps/commit/8f189290049855d403087514cbdc0b9ca2892ab8)]:
  - @wso2is/admin.validation.v1@2.28.0
  - @wso2is/admin.rules.v1@0.7.0
  - @wso2is/admin.core.v1@2.54.17
  - @wso2is/admin.flow-builder-core.v1@0.10.161
  - @wso2is/admin.flows.v1@1.0.130

## 0.10.120

### Patch Changes

- Updated dependencies [[`37f1eae32f0b30c5a060432e41fe5e13285aef01`](https://github.com/wso2/identity-apps/commit/37f1eae32f0b30c5a060432e41fe5e13285aef01)]:
  - @wso2is/admin.core.v1@2.54.16
  - @wso2is/admin.flow-builder-core.v1@0.10.160
  - @wso2is/admin.flows.v1@1.0.129

## 0.10.119

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.54.15
  - @wso2is/admin.flow-builder-core.v1@0.10.159
  - @wso2is/admin.flows.v1@1.0.128

## 0.10.118

### Patch Changes

- Updated dependencies [[`413d08d82b88fb248b45e6a6e6e668a84d7f6a19`](https://github.com/wso2/identity-apps/commit/413d08d82b88fb248b45e6a6e6e668a84d7f6a19)]:
  - @wso2is/admin.feature-gate.v1@1.9.1
  - @wso2is/access-control@3.5.2
  - @wso2is/admin.flows.v1@1.0.127
  - @wso2is/admin.core.v1@2.54.14
  - @wso2is/admin.flow-builder-core.v1@0.10.158

## 0.10.117

### Patch Changes

- Updated dependencies [[`b4a65c9ddb89a02095eab1fb66192a810437d3ab`](https://github.com/wso2/identity-apps/commit/b4a65c9ddb89a02095eab1fb66192a810437d3ab), [`07f6716b1fb74010d40790837f025f29195a1c0a`](https://github.com/wso2/identity-apps/commit/07f6716b1fb74010d40790837f025f29195a1c0a)]:
  - @wso2is/admin.core.v1@2.54.13
  - @wso2is/common.branding.v1@2.28.2
  - @wso2is/admin.flow-builder-core.v1@0.10.157
  - @wso2is/admin.flows.v1@1.0.126

## 0.10.116

### Patch Changes

- Updated dependencies [[`fbfab599240cdb46d3508c5817c3aba05157f860`](https://github.com/wso2/identity-apps/commit/fbfab599240cdb46d3508c5817c3aba05157f860)]:
  - @wso2is/admin.core.v1@2.54.12
  - @wso2is/admin.flow-builder-core.v1@0.10.156
  - @wso2is/admin.flows.v1@1.0.125

## 0.10.115

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.54.11
  - @wso2is/admin.flow-builder-core.v1@0.10.155
  - @wso2is/admin.flows.v1@1.0.124

## 0.10.114

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.54.10
  - @wso2is/admin.flow-builder-core.v1@0.10.154
  - @wso2is/admin.flows.v1@1.0.123

## 0.10.113

### Patch Changes

- Updated dependencies [[`6f37a9068f902c2020fdcd22d06caa0f76eecf90`](https://github.com/wso2/identity-apps/commit/6f37a9068f902c2020fdcd22d06caa0f76eecf90)]:
  - @wso2is/admin.core.v1@2.54.9
  - @wso2is/admin.flow-builder-core.v1@0.10.153
  - @wso2is/admin.flows.v1@1.0.122

## 0.10.112

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.54.8
  - @wso2is/admin.flow-builder-core.v1@0.10.152
  - @wso2is/admin.flows.v1@1.0.121

## 0.10.111

### Patch Changes

- Updated dependencies [[`89273a887431c2e7e2bf346bc166dea0667cfc45`](https://github.com/wso2/identity-apps/commit/89273a887431c2e7e2bf346bc166dea0667cfc45)]:
  - @wso2is/admin.core.v1@2.54.7
  - @wso2is/admin.flow-builder-core.v1@0.10.151
  - @wso2is/admin.flows.v1@1.0.120

## 0.10.110

### Patch Changes

- Updated dependencies [[`11f78e74d83aa13af412513cf1010ab92f9989ad`](https://github.com/wso2/identity-apps/commit/11f78e74d83aa13af412513cf1010ab92f9989ad)]:
  - @wso2is/admin.claims.v1@2.30.2
  - @wso2is/admin.core.v1@2.54.6
  - @wso2is/admin.flow-builder-core.v1@0.10.150
  - @wso2is/admin.flows.v1@1.0.119

## 0.10.109

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.54.5
  - @wso2is/admin.flow-builder-core.v1@0.10.149
  - @wso2is/admin.flows.v1@1.0.118

## 0.10.108

### Patch Changes

- Updated dependencies [[`1d64e4c1973e5177906a6a15a0b85fd16d420e11`](https://github.com/wso2/identity-apps/commit/1d64e4c1973e5177906a6a15a0b85fd16d420e11)]:
  - @wso2is/core@2.12.8
  - @wso2is/admin.core.v1@2.54.4
  - @wso2is/admin.flow-builder-core.v1@0.10.148
  - @wso2is/admin.flows.v1@1.0.117

## 0.10.107

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.54.3
  - @wso2is/admin.flow-builder-core.v1@0.10.147
  - @wso2is/admin.flows.v1@1.0.116

## 0.10.106

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.54.2
  - @wso2is/admin.flow-builder-core.v1@0.10.146
  - @wso2is/admin.flows.v1@1.0.115

## 0.10.105

### Patch Changes

- Updated dependencies [[`a4db7d691345f8849a92e26e9fb904dfc7d7bcef`](https://github.com/wso2/identity-apps/commit/a4db7d691345f8849a92e26e9fb904dfc7d7bcef)]:
  - @wso2is/admin.core.v1@2.54.1
  - @wso2is/admin.flow-builder-core.v1@0.10.145
  - @wso2is/admin.flows.v1@1.0.114

## 0.10.104

### Patch Changes

- Updated dependencies [[`d034eb37fd3d1e9c16570d89bd01381303570be7`](https://github.com/wso2/identity-apps/commit/d034eb37fd3d1e9c16570d89bd01381303570be7), [`9c98499dd77a7ac7d4f30be22710342f4e000257`](https://github.com/wso2/identity-apps/commit/9c98499dd77a7ac7d4f30be22710342f4e000257)]:
  - @wso2is/admin.core.v1@2.54.0
  - @wso2is/admin.flow-builder-core.v1@0.10.144
  - @wso2is/admin.flows.v1@1.0.113

## 0.10.103

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.flow-builder-core.v1@0.10.143
  - @wso2is/admin.core.v1@2.53.8
  - @wso2is/admin.flows.v1@1.0.112

## 0.10.102

### Patch Changes

- Updated dependencies [[`313e8a9542faae47dfa69ac007219b0e1aedafcb`](https://github.com/wso2/identity-apps/commit/313e8a9542faae47dfa69ac007219b0e1aedafcb)]:
  - @wso2is/admin.core.v1@2.53.7
  - @wso2is/admin.flow-builder-core.v1@0.10.142
  - @wso2is/admin.flows.v1@1.0.111

## 0.10.101

### Patch Changes

- Updated dependencies [[`bc78d8089c1354c55b8a1f1399c3352f0b1eccd2`](https://github.com/wso2/identity-apps/commit/bc78d8089c1354c55b8a1f1399c3352f0b1eccd2)]:
  - @wso2is/admin.core.v1@2.53.6
  - @wso2is/admin.flow-builder-core.v1@0.10.141
  - @wso2is/admin.flows.v1@1.0.110

## 0.10.100

### Patch Changes

- Updated dependencies [[`dc6b3662200e53d4fc4cfedf8f79922ebe4ac70f`](https://github.com/wso2/identity-apps/commit/dc6b3662200e53d4fc4cfedf8f79922ebe4ac70f)]:
  - @wso2is/admin.core.v1@2.53.5
  - @wso2is/admin.flow-builder-core.v1@0.10.140
  - @wso2is/admin.flows.v1@1.0.109

## 0.10.99

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.53.4
  - @wso2is/admin.flow-builder-core.v1@0.10.139
  - @wso2is/admin.flows.v1@1.0.108

## 0.10.98

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.53.3
  - @wso2is/admin.flow-builder-core.v1@0.10.138
  - @wso2is/admin.flows.v1@1.0.107

## 0.10.97

### Patch Changes

- Updated dependencies [[`26ebaef3394b43c7b8241c2914d0c09dcaf8cd91`](https://github.com/wso2/identity-apps/commit/26ebaef3394b43c7b8241c2914d0c09dcaf8cd91)]:
  - @wso2is/admin.core.v1@2.53.2
  - @wso2is/admin.flow-builder-core.v1@0.10.137
  - @wso2is/admin.flows.v1@1.0.106

## 0.10.96

### Patch Changes

- Updated dependencies [[`03a5f7c376174bfd6d6743606f4b7e70bbe6ad8e`](https://github.com/wso2/identity-apps/commit/03a5f7c376174bfd6d6743606f4b7e70bbe6ad8e)]:
  - @wso2is/admin.core.v1@2.53.1
  - @wso2is/admin.flow-builder-core.v1@0.10.136
  - @wso2is/admin.flows.v1@1.0.105

## 0.10.95

### Patch Changes

- Updated dependencies [[`e170e8b339e5d52b509c0ace9dafaf04a60bc41f`](https://github.com/wso2/identity-apps/commit/e170e8b339e5d52b509c0ace9dafaf04a60bc41f)]:
  - @wso2is/admin.feature-gate.v1@1.9.0
  - @wso2is/admin.core.v1@2.53.0
  - @wso2is/admin.flows.v1@1.0.104
  - @wso2is/admin.flow-builder-core.v1@0.10.135

## 0.10.94

### Patch Changes

- Updated dependencies [[`d375e3117837c9109d51fc85950df4d7cd40b4e1`](https://github.com/wso2/identity-apps/commit/d375e3117837c9109d51fc85950df4d7cd40b4e1), [`4ccde0b53f0d28c2645429562989d20f7958de55`](https://github.com/wso2/identity-apps/commit/4ccde0b53f0d28c2645429562989d20f7958de55)]:
  - @wso2is/admin.feature-gate.v1@1.8.1
  - @wso2is/access-control@3.5.1
  - @wso2is/admin.core.v1@2.52.1
  - @wso2is/admin.flows.v1@1.0.103
  - @wso2is/admin.flow-builder-core.v1@0.10.134

## 0.10.93

### Patch Changes

- Updated dependencies [[`b741e9f50c869949a986ef34fe6fde1539908d50`](https://github.com/wso2/identity-apps/commit/b741e9f50c869949a986ef34fe6fde1539908d50)]:
  - @wso2is/admin.feature-gate.v1@1.8.0
  - @wso2is/admin.core.v1@2.52.0
  - @wso2is/admin.flows.v1@1.0.102
  - @wso2is/admin.flow-builder-core.v1@0.10.133

## 0.10.92

### Patch Changes

- Updated dependencies [[`f9f713c5de2cb3e68c25ae09f7d09c7829a2df08`](https://github.com/wso2/identity-apps/commit/f9f713c5de2cb3e68c25ae09f7d09c7829a2df08)]:
  - @wso2is/admin.core.v1@2.51.1
  - @wso2is/admin.flow-builder-core.v1@0.10.132
  - @wso2is/admin.flows.v1@1.0.101

## 0.10.91

### Patch Changes

- Updated dependencies [[`90460f77442dd987d1564dfe8e40ddf9e6fd5060`](https://github.com/wso2/identity-apps/commit/90460f77442dd987d1564dfe8e40ddf9e6fd5060)]:
  - @wso2is/admin.core.v1@2.51.0
  - @wso2is/admin.flow-builder-core.v1@0.10.131
  - @wso2is/admin.flows.v1@1.0.100

## 0.10.90

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.50.5
  - @wso2is/admin.flow-builder-core.v1@0.10.130
  - @wso2is/admin.flows.v1@1.0.99

## 0.10.89

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.50.4
  - @wso2is/admin.flow-builder-core.v1@0.10.129
  - @wso2is/admin.flows.v1@1.0.98

## 0.10.88

### Patch Changes

- Updated dependencies [[`ae891252fdf29b6b33770daf657032eb9ff5cc8e`](https://github.com/wso2/identity-apps/commit/ae891252fdf29b6b33770daf657032eb9ff5cc8e)]:
  - @wso2is/admin.core.v1@2.50.3
  - @wso2is/admin.flow-builder-core.v1@0.10.128
  - @wso2is/admin.flows.v1@1.0.97

## 0.10.87

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.50.2
  - @wso2is/admin.flow-builder-core.v1@0.10.127
  - @wso2is/admin.flows.v1@1.0.96

## 0.10.86

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.50.1
  - @wso2is/admin.flow-builder-core.v1@0.10.126
  - @wso2is/admin.flows.v1@1.0.95

## 0.10.85

### Patch Changes

- Updated dependencies [[`91b0b1df1fd63f08e507507e32fdb97f512e15ec`](https://github.com/wso2/identity-apps/commit/91b0b1df1fd63f08e507507e32fdb97f512e15ec)]:
  - @wso2is/admin.core.v1@2.50.0
  - @wso2is/admin.flow-builder-core.v1@0.10.125
  - @wso2is/admin.flows.v1@1.0.94

## 0.10.84

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.132
  - @wso2is/admin.flow-builder-core.v1@0.10.124
  - @wso2is/admin.flows.v1@1.0.93

## 0.10.83

### Patch Changes

- Updated dependencies [[`df09dcff4d995f39ecf1f83ef1647e5294f0807c`](https://github.com/wso2/identity-apps/commit/df09dcff4d995f39ecf1f83ef1647e5294f0807c)]:
  - @wso2is/admin.validation.v1@2.27.149
  - @wso2is/admin.flow-builder-core.v1@0.10.123
  - @wso2is/admin.core.v1@2.49.131
  - @wso2is/admin.flows.v1@1.0.92

## 0.10.82

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.130
  - @wso2is/admin.flow-builder-core.v1@0.10.122
  - @wso2is/admin.flows.v1@1.0.91

## 0.10.81

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.129
  - @wso2is/admin.flow-builder-core.v1@0.10.121
  - @wso2is/admin.flows.v1@1.0.90

## 0.10.80

### Patch Changes

- Updated dependencies [[`e55860bfd704400196f590ad8153a8abe795a803`](https://github.com/wso2/identity-apps/commit/e55860bfd704400196f590ad8153a8abe795a803), [`69bd0fae1c4407b03856f4d2ff8607b3bf026940`](https://github.com/wso2/identity-apps/commit/69bd0fae1c4407b03856f4d2ff8607b3bf026940)]:
  - @wso2is/admin.claims.v1@2.30.1
  - @wso2is/admin.core.v1@2.49.128
  - @wso2is/admin.flow-builder-core.v1@0.10.120
  - @wso2is/admin.flows.v1@1.0.89

## 0.10.79

### Patch Changes

- Updated dependencies [[`d043b95d80f40064b94dacb723ca99d60a6f0362`](https://github.com/wso2/identity-apps/commit/d043b95d80f40064b94dacb723ca99d60a6f0362)]:
  - @wso2is/admin.core.v1@2.49.127
  - @wso2is/admin.flow-builder-core.v1@0.10.119
  - @wso2is/admin.flows.v1@1.0.88

## 0.10.78

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.126
  - @wso2is/admin.flow-builder-core.v1@0.10.118
  - @wso2is/admin.flows.v1@1.0.87

## 0.10.77

### Patch Changes

- Updated dependencies [[`b41960bcdbf7454020a3466d745d80bcc0e4cc05`](https://github.com/wso2/identity-apps/commit/b41960bcdbf7454020a3466d745d80bcc0e4cc05)]:
  - @wso2is/admin.feature-gate.v1@1.7.10
  - @wso2is/admin.core.v1@2.49.125
  - @wso2is/admin.flows.v1@1.0.86
  - @wso2is/admin.flow-builder-core.v1@0.10.117

## 0.10.76

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.124
  - @wso2is/admin.flow-builder-core.v1@0.10.116
  - @wso2is/admin.flows.v1@1.0.85

## 0.10.75

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.123
  - @wso2is/admin.flow-builder-core.v1@0.10.115
  - @wso2is/admin.flows.v1@1.0.84

## 0.10.74

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.flow-builder-core.v1@0.10.114
  - @wso2is/admin.core.v1@2.49.122
  - @wso2is/admin.flows.v1@1.0.83

## 0.10.73

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.121
  - @wso2is/admin.flow-builder-core.v1@0.10.113
  - @wso2is/admin.flows.v1@1.0.82

## 0.10.72

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.120
  - @wso2is/admin.flow-builder-core.v1@0.10.112
  - @wso2is/admin.flows.v1@1.0.81

## 0.10.71

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.119
  - @wso2is/admin.flow-builder-core.v1@0.10.111
  - @wso2is/admin.flows.v1@1.0.80

## 0.10.70

### Patch Changes

- [#9523](https://github.com/wso2/identity-apps/pull/9523) [`79aed5f2d9eb20195308e20391c4793ed2bc3fdc`](https://github.com/wso2/identity-apps/commit/79aed5f2d9eb20195308e20391c4793ed2bc3fdc) Thanks [@ImalshaD](https://github.com/ImalshaD)! - Allow All the User claims for inbox mapping in flow builder.

- Updated dependencies [[`79aed5f2d9eb20195308e20391c4793ed2bc3fdc`](https://github.com/wso2/identity-apps/commit/79aed5f2d9eb20195308e20391c4793ed2bc3fdc)]:
  - @wso2is/admin.flows.v1@1.0.79
  - @wso2is/admin.core.v1@2.49.118
  - @wso2is/admin.flow-builder-core.v1@0.10.110

## 0.10.69

### Patch Changes

- Updated dependencies [[`3f87a4388d00676d4f78206edce7f353cf63c0e8`](https://github.com/wso2/identity-apps/commit/3f87a4388d00676d4f78206edce7f353cf63c0e8)]:
  - @wso2is/admin.claims.v1@2.30.0
  - @wso2is/admin.flow-builder-core.v1@0.10.109
  - @wso2is/admin.core.v1@2.49.117
  - @wso2is/admin.flows.v1@1.0.78

## 0.10.68

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.116
  - @wso2is/admin.flow-builder-core.v1@0.10.108
  - @wso2is/admin.flows.v1@1.0.77

## 0.10.67

### Patch Changes

- Updated dependencies [[`2f8ade07e7c226c701496b6d3e56c6a75a303894`](https://github.com/wso2/identity-apps/commit/2f8ade07e7c226c701496b6d3e56c6a75a303894)]:
  - @wso2is/admin.core.v1@2.49.115
  - @wso2is/admin.flow-builder-core.v1@0.10.107
  - @wso2is/admin.flows.v1@1.0.76

## 0.10.66

### Patch Changes

- Updated dependencies [[`c79ac826da3188d9b7d76699fbf74e007353a8f5`](https://github.com/wso2/identity-apps/commit/c79ac826da3188d9b7d76699fbf74e007353a8f5)]:
  - @wso2is/admin.flow-builder-core.v1@0.10.106
  - @wso2is/admin.core.v1@2.49.114
  - @wso2is/admin.flows.v1@1.0.75

## 0.10.65

### Patch Changes

- Updated dependencies [[`7fe27c3efe25ab647f2f3d12ff2aa93ba750fbec`](https://github.com/wso2/identity-apps/commit/7fe27c3efe25ab647f2f3d12ff2aa93ba750fbec)]:
  - @wso2is/admin.core.v1@2.49.113
  - @wso2is/admin.flow-builder-core.v1@0.10.105
  - @wso2is/admin.flows.v1@1.0.74

## 0.10.64

### Patch Changes

- [#9481](https://github.com/wso2/identity-apps/pull/9481) [`813f04cfca89ab1cff0af29c54b1c944d17f40bf`](https://github.com/wso2/identity-apps/commit/813f04cfca89ab1cff0af29c54b1c944d17f40bf) Thanks [@ImalshaD](https://github.com/ImalshaD)! - Fix AutoLogin button disabled issue in self registration flow builder.

- Updated dependencies [[`587bfbbcbb2723c7d269e847528e37c79776cfd1`](https://github.com/wso2/identity-apps/commit/587bfbbcbb2723c7d269e847528e37c79776cfd1)]:
  - @wso2is/admin.core.v1@2.49.112
  - @wso2is/admin.flow-builder-core.v1@0.10.104
  - @wso2is/admin.flows.v1@1.0.73

## 0.10.63

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.111
  - @wso2is/admin.flow-builder-core.v1@0.10.103
  - @wso2is/admin.flows.v1@1.0.72

## 0.10.62

### Patch Changes

- Updated dependencies [[`cde3e581d475f5fc3fea5295c53fc1925b3eaeb4`](https://github.com/wso2/identity-apps/commit/cde3e581d475f5fc3fea5295c53fc1925b3eaeb4)]:
  - @wso2is/admin.feature-gate.v1@1.7.9
  - @wso2is/admin.core.v1@2.49.110
  - @wso2is/admin.flows.v1@1.0.71
  - @wso2is/admin.flow-builder-core.v1@0.10.102

## 0.10.61

### Patch Changes

- Updated dependencies [[`b3b3b61d8dd51d4fd0f081bc757de186c63c34df`](https://github.com/wso2/identity-apps/commit/b3b3b61d8dd51d4fd0f081bc757de186c63c34df)]:
  - @wso2is/admin.core.v1@2.49.109
  - @wso2is/admin.flow-builder-core.v1@0.10.101
  - @wso2is/admin.flows.v1@1.0.70

## 0.10.60

### Patch Changes

- Updated dependencies [[`6b4e8896dee1319f2abfbf6ea618f3bb48073a17`](https://github.com/wso2/identity-apps/commit/6b4e8896dee1319f2abfbf6ea618f3bb48073a17)]:
  - @wso2is/admin.feature-gate.v1@1.7.8
  - @wso2is/admin.flows.v1@1.0.69
  - @wso2is/admin.core.v1@2.49.108
  - @wso2is/admin.flow-builder-core.v1@0.10.100

## 0.10.59

### Patch Changes

- Updated dependencies [[`158a7887057c55aba93a7e2b263447f85b6f7e46`](https://github.com/wso2/identity-apps/commit/158a7887057c55aba93a7e2b263447f85b6f7e46)]:
  - @wso2is/admin.core.v1@2.49.107
  - @wso2is/core@2.12.7
  - @wso2is/admin.flow-builder-core.v1@0.10.99
  - @wso2is/admin.flows.v1@1.0.68

## 0.10.58

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.flow-builder-core.v1@0.10.98
  - @wso2is/admin.core.v1@2.49.106
  - @wso2is/admin.flows.v1@1.0.67

## 0.10.57

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.105
  - @wso2is/admin.flow-builder-core.v1@0.10.97
  - @wso2is/admin.flows.v1@1.0.66

## 0.10.56

### Patch Changes

- Updated dependencies [[`caaf2a112a77d03004170326307d8a706f8ea07e`](https://github.com/wso2/identity-apps/commit/caaf2a112a77d03004170326307d8a706f8ea07e), [`d8da0f3e69015ce94b4b2686408e30c6b56d8ae8`](https://github.com/wso2/identity-apps/commit/d8da0f3e69015ce94b4b2686408e30c6b56d8ae8)]:
  - @wso2is/admin.claims.v1@2.29.15
  - @wso2is/core@2.12.6
  - @wso2is/admin.core.v1@2.49.104
  - @wso2is/admin.flow-builder-core.v1@0.10.96
  - @wso2is/admin.flows.v1@1.0.65

## 0.10.55

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.103
  - @wso2is/admin.flow-builder-core.v1@0.10.95
  - @wso2is/admin.flows.v1@1.0.64

## 0.10.54

### Patch Changes

- Updated dependencies [[`e254727623263d9cd79e945836f5fb454df4a543`](https://github.com/wso2/identity-apps/commit/e254727623263d9cd79e945836f5fb454df4a543)]:
  - @wso2is/admin.core.v1@2.49.102
  - @wso2is/admin.flow-builder-core.v1@0.10.94
  - @wso2is/admin.flows.v1@1.0.63

## 0.10.53

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.101
  - @wso2is/admin.flow-builder-core.v1@0.10.93
  - @wso2is/admin.flows.v1@1.0.62

## 0.10.52

### Patch Changes

- Updated dependencies [[`b6be0d6eb32c04e1048aca9c0ca2f199f6df8f0c`](https://github.com/wso2/identity-apps/commit/b6be0d6eb32c04e1048aca9c0ca2f199f6df8f0c)]:
  - @wso2is/core@2.12.5
  - @wso2is/admin.core.v1@2.49.100
  - @wso2is/admin.flow-builder-core.v1@0.10.92
  - @wso2is/admin.flows.v1@1.0.61

## 0.10.51

### Patch Changes

- Updated dependencies [[`397c2f51b54805883a12e776f633ab40b9bfe2eb`](https://github.com/wso2/identity-apps/commit/397c2f51b54805883a12e776f633ab40b9bfe2eb), [`b97d714aa9bb358b77baed6446d6761aa99a7cb6`](https://github.com/wso2/identity-apps/commit/b97d714aa9bb358b77baed6446d6761aa99a7cb6), [`49a80a44fa3435ecacd5de2845f052630a134a74`](https://github.com/wso2/identity-apps/commit/49a80a44fa3435ecacd5de2845f052630a134a74)]:
  - @wso2is/core@2.12.4
  - @wso2is/admin.core.v1@2.49.99
  - @wso2is/admin.flow-builder-core.v1@0.10.91
  - @wso2is/admin.flows.v1@1.0.60

## 0.10.50

### Patch Changes

- Updated dependencies [[`61db6da35f741250319f38544ab73bad64d58cac`](https://github.com/wso2/identity-apps/commit/61db6da35f741250319f38544ab73bad64d58cac)]:
  - @wso2is/admin.core.v1@2.49.98
  - @wso2is/admin.flow-builder-core.v1@0.10.90
  - @wso2is/admin.flows.v1@1.0.59

## 0.10.49

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.97
  - @wso2is/admin.flow-builder-core.v1@0.10.89
  - @wso2is/admin.flows.v1@1.0.58

## 0.10.48

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.flow-builder-core.v1@0.10.88
  - @wso2is/admin.core.v1@2.49.96
  - @wso2is/admin.flows.v1@1.0.57

## 0.10.47

### Patch Changes

- Updated dependencies [[`d87ae1a2408120ed149b22f69851c3a79a579e29`](https://github.com/wso2/identity-apps/commit/d87ae1a2408120ed149b22f69851c3a79a579e29)]:
  - @wso2is/admin.flow-builder-core.v1@0.10.87
  - @wso2is/admin.validation.v1@2.27.148
  - @wso2is/admin.claims.v1@2.29.14
  - @wso2is/admin.core.v1@2.49.95
  - @wso2is/common.ai.v1@2.27.6
  - @wso2is/admin.flows.v1@1.0.56

## 0.10.46

### Patch Changes

- Updated dependencies [[`350ed5d20ff23de5c3703e1d07634ad8e485de05`](https://github.com/wso2/identity-apps/commit/350ed5d20ff23de5c3703e1d07634ad8e485de05), [`b402feff2cdbda8c4fed22c008da05020cc72caa`](https://github.com/wso2/identity-apps/commit/b402feff2cdbda8c4fed22c008da05020cc72caa)]:
  - @wso2is/admin.core.v1@2.49.94
  - @wso2is/admin.flow-builder-core.v1@0.10.86
  - @wso2is/admin.flows.v1@1.0.55

## 0.10.45

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.93
  - @wso2is/admin.flow-builder-core.v1@0.10.85
  - @wso2is/admin.flows.v1@1.0.54

## 0.10.44

### Patch Changes

- Updated dependencies [[`e15e2b8abf3680d4d89a6f93fe1fdca7a550e432`](https://github.com/wso2/identity-apps/commit/e15e2b8abf3680d4d89a6f93fe1fdca7a550e432)]:
  - @wso2is/admin.core.v1@2.49.92
  - @wso2is/admin.flow-builder-core.v1@0.10.84
  - @wso2is/admin.flows.v1@1.0.53

## 0.10.43

### Patch Changes

- Updated dependencies [[`954dc5cf50be6bc850b03a6fcb4ecddaa6521dd6`](https://github.com/wso2/identity-apps/commit/954dc5cf50be6bc850b03a6fcb4ecddaa6521dd6)]:
  - @wso2is/admin.core.v1@2.49.91
  - @wso2is/admin.flow-builder-core.v1@0.10.83
  - @wso2is/admin.flows.v1@1.0.52

## 0.10.42

### Patch Changes

- Updated dependencies [[`840275cc3311ec4dd4aadc7bc1eb3d4e6cc6ca7b`](https://github.com/wso2/identity-apps/commit/840275cc3311ec4dd4aadc7bc1eb3d4e6cc6ca7b)]:
  - @wso2is/admin.validation.v1@2.27.147
  - @wso2is/admin.claims.v1@2.29.13
  - @wso2is/admin.core.v1@2.49.90
  - @wso2is/admin.flow-builder-core.v1@0.10.82
  - @wso2is/admin.flows.v1@1.0.51

## 0.10.41

### Patch Changes

- Updated dependencies [[`c06595150af8b9756f5d165c0b534dbef4341ce5`](https://github.com/wso2/identity-apps/commit/c06595150af8b9756f5d165c0b534dbef4341ce5)]:
  - @wso2is/admin.claims.v1@2.29.12
  - @wso2is/admin.core.v1@2.49.89
  - @wso2is/admin.flow-builder-core.v1@0.10.81
  - @wso2is/admin.flows.v1@1.0.50

## 0.10.40

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.88
  - @wso2is/admin.flow-builder-core.v1@0.10.80
  - @wso2is/admin.flows.v1@1.0.49

## 0.10.39

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.87
  - @wso2is/admin.flow-builder-core.v1@0.10.79
  - @wso2is/admin.flows.v1@1.0.48

## 0.10.38

### Patch Changes

- [#9347](https://github.com/wso2/identity-apps/pull/9347) [`a272c6c8cce236986772d598e843769f683b327d`](https://github.com/wso2/identity-apps/commit/a272c6c8cce236986772d598e843769f683b327d) Thanks [@ImalshaD](https://github.com/ImalshaD)! - Fix redundant enable buttons and other issues.

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.86
  - @wso2is/admin.flow-builder-core.v1@0.10.78
  - @wso2is/admin.flows.v1@1.0.47

## 0.10.37

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.85
  - @wso2is/admin.flow-builder-core.v1@0.10.77
  - @wso2is/admin.flows.v1@1.0.46

## 0.10.36

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.84
  - @wso2is/admin.flow-builder-core.v1@0.10.76
  - @wso2is/admin.flows.v1@1.0.45

## 0.10.35

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.83
  - @wso2is/admin.flow-builder-core.v1@0.10.75
  - @wso2is/admin.flows.v1@1.0.44

## 0.10.34

### Patch Changes

- [#9314](https://github.com/wso2/identity-apps/pull/9314) [`939bb25524a0a248cc482bd1022942583547ebc0`](https://github.com/wso2/identity-apps/commit/939bb25524a0a248cc482bd1022942583547ebc0) Thanks [@brionmario](https://github.com/brionmario)! - Enhance flow completion properties with workflow engagement alerts

- Updated dependencies [[`327a46c175df2bd96cf4784e5ec82eecae024967`](https://github.com/wso2/identity-apps/commit/327a46c175df2bd96cf4784e5ec82eecae024967), [`939bb25524a0a248cc482bd1022942583547ebc0`](https://github.com/wso2/identity-apps/commit/939bb25524a0a248cc482bd1022942583547ebc0), [`b84d5d4cab5f0b2201cda15d30196df29af50c36`](https://github.com/wso2/identity-apps/commit/b84d5d4cab5f0b2201cda15d30196df29af50c36), [`02a07ae75d678f36dafc6eb9dc73f2dd5a48fc78`](https://github.com/wso2/identity-apps/commit/02a07ae75d678f36dafc6eb9dc73f2dd5a48fc78)]:
  - @wso2is/admin.flow-builder-core.v1@0.10.74
  - @wso2is/core@2.12.3
  - @wso2is/admin.rules.v1@0.6.1
  - @wso2is/admin.core.v1@2.49.82
  - @wso2is/admin.flows.v1@1.0.43

## 0.10.33

### Patch Changes

- [#9297](https://github.com/wso2/identity-apps/pull/9297) [`ca5f81dda8c6de01493c5c3a2602843a131b4681`](https://github.com/wso2/identity-apps/commit/ca5f81dda8c6de01493c5c3a2602843a131b4681) Thanks [@savindi7](https://github.com/savindi7)! - Resolve social login icons from local assets in accounts portal.

- Updated dependencies [[`ca5f81dda8c6de01493c5c3a2602843a131b4681`](https://github.com/wso2/identity-apps/commit/ca5f81dda8c6de01493c5c3a2602843a131b4681)]:
  - @wso2is/admin.flow-builder-core.v1@0.10.73
  - @wso2is/admin.core.v1@2.49.81
  - @wso2is/admin.flows.v1@1.0.42

## 0.10.32

### Patch Changes

- Updated dependencies [[`325a992bf6ac8f9da15c3bf0d5ad5e11421d315c`](https://github.com/wso2/identity-apps/commit/325a992bf6ac8f9da15c3bf0d5ad5e11421d315c)]:
  - @wso2is/admin.flow-builder-core.v1@0.10.72
  - @wso2is/admin.core.v1@2.49.80
  - @wso2is/admin.flows.v1@1.0.41

## 0.10.31

### Patch Changes

- Updated dependencies [[`78a513f88f5132796929db563d97acee7475eb75`](https://github.com/wso2/identity-apps/commit/78a513f88f5132796929db563d97acee7475eb75)]:
  - @wso2is/admin.flow-builder-core.v1@0.10.71
  - @wso2is/admin.core.v1@2.49.79
  - @wso2is/admin.flows.v1@1.0.40

## 0.10.30

### Patch Changes

- [#9305](https://github.com/wso2/identity-apps/pull/9305) [`a80c98397d5ad8dccce306eba62f7f91ccbf0aa9`](https://github.com/wso2/identity-apps/commit/a80c98397d5ad8dccce306eba62f7f91ccbf0aa9) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Add support for reverting flows in sub-organizations

- Updated dependencies [[`e88528f09538a6eddcb630e34595becd5c4b546e`](https://github.com/wso2/identity-apps/commit/e88528f09538a6eddcb630e34595becd5c4b546e), [`a80c98397d5ad8dccce306eba62f7f91ccbf0aa9`](https://github.com/wso2/identity-apps/commit/a80c98397d5ad8dccce306eba62f7f91ccbf0aa9)]:
  - @wso2is/admin.core.v1@2.49.78
  - @wso2is/admin.flow-builder-core.v1@0.10.70
  - @wso2is/admin.flows.v1@1.0.39

## 0.10.29

### Patch Changes

- [#9300](https://github.com/wso2/identity-apps/pull/9300) [`cc54379fb970c79b3e1310e50cf7ee2d01a3e1e1`](https://github.com/wso2/identity-apps/commit/cc54379fb970c79b3e1310e50cf7ee2d01a3e1e1) Thanks [@ThaminduR](https://github.com/ThaminduR)! - Add resend support

- Updated dependencies [[`cc54379fb970c79b3e1310e50cf7ee2d01a3e1e1`](https://github.com/wso2/identity-apps/commit/cc54379fb970c79b3e1310e50cf7ee2d01a3e1e1)]:
  - @wso2is/admin.flow-builder-core.v1@0.10.69
  - @wso2is/admin.core.v1@2.49.77
  - @wso2is/admin.flows.v1@1.0.38

## 0.10.28

### Patch Changes

- [#9277](https://github.com/wso2/identity-apps/pull/9277) [`3b8fb556dd0314724bad7337ac804d1dcb94d936`](https://github.com/wso2/identity-apps/commit/3b8fb556dd0314724bad7337ac804d1dcb94d936) Thanks [@ImalshaD](https://github.com/ImalshaD)! - Fix ability to continue with the warn logs in flow execution.

* [#9261](https://github.com/wso2/identity-apps/pull/9261) [`3f0c51e30a8e6565ffcbe5028de71a00fcdb95d8`](https://github.com/wso2/identity-apps/commit/3f0c51e30a8e6565ffcbe5028de71a00fcdb95d8) Thanks [@ThaminduR](https://github.com/ThaminduR)! - Update console to consume flow AI

* Updated dependencies [[`3f0c51e30a8e6565ffcbe5028de71a00fcdb95d8`](https://github.com/wso2/identity-apps/commit/3f0c51e30a8e6565ffcbe5028de71a00fcdb95d8)]:
  - @wso2is/common.ai.v1@2.27.5
  - @wso2is/admin.flow-builder-core.v1@0.10.68
  - @wso2is/admin.core.v1@2.49.76
  - @wso2is/admin.flows.v1@1.0.37

## 0.10.27

### Patch Changes

- Updated dependencies [[`4c0e8530931a622f1ba0650d1b8728d63b0fba13`](https://github.com/wso2/identity-apps/commit/4c0e8530931a622f1ba0650d1b8728d63b0fba13)]:
  - @wso2is/admin.validation.v1@2.27.146
  - @wso2is/admin.core.v1@2.49.75
  - @wso2is/admin.flow-builder-core.v1@0.10.67
  - @wso2is/admin.flows.v1@1.0.36

## 0.10.26

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.74
  - @wso2is/admin.flow-builder-core.v1@0.10.66
  - @wso2is/admin.flows.v1@1.0.35

## 0.10.25

### Patch Changes

- [#9258](https://github.com/wso2/identity-apps/pull/9258) [`ade32a3834e2654a3450d311d32977eb06419654`](https://github.com/wso2/identity-apps/commit/ade32a3834e2654a3450d311d32977eb06419654) Thanks [@brionmario](https://github.com/brionmario)! - Remove `svgrepo.com` dependency

* [#9263](https://github.com/wso2/identity-apps/pull/9263) [`907bfbefeefd22d6266bb2ff871506665653baa4`](https://github.com/wso2/identity-apps/commit/907bfbefeefd22d6266bb2ff871506665653baa4) Thanks [@savindi7](https://github.com/savindi7)! - Add validation to check Password Provision Executor in flow builder.

* Updated dependencies [[`f4dbe3cbbe130789266190492eb274488e6a04ef`](https://github.com/wso2/identity-apps/commit/f4dbe3cbbe130789266190492eb274488e6a04ef), [`ade32a3834e2654a3450d311d32977eb06419654`](https://github.com/wso2/identity-apps/commit/ade32a3834e2654a3450d311d32977eb06419654), [`907bfbefeefd22d6266bb2ff871506665653baa4`](https://github.com/wso2/identity-apps/commit/907bfbefeefd22d6266bb2ff871506665653baa4)]:
  - @wso2is/admin.flow-builder-core.v1@0.10.65
  - @wso2is/admin.core.v1@2.49.73
  - @wso2is/common.ai.v1@2.27.4
  - @wso2is/admin.flows.v1@1.0.34

## 0.10.24

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.72
  - @wso2is/admin.flow-builder-core.v1@0.10.64
  - @wso2is/admin.flows.v1@1.0.33

## 0.10.23

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.71
  - @wso2is/admin.flow-builder-core.v1@0.10.63
  - @wso2is/admin.flows.v1@1.0.32

## 0.10.22

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.70
  - @wso2is/admin.flow-builder-core.v1@0.10.62
  - @wso2is/admin.flows.v1@1.0.31

## 0.10.21

### Patch Changes

- [#9215](https://github.com/wso2/identity-apps/pull/9215) [`e644fb080eb1d887bd9768544abfae2154c0e4d5`](https://github.com/wso2/identity-apps/commit/e644fb080eb1d887bd9768544abfae2154c0e4d5) Thanks [@NutharaNR](https://github.com/NutharaNR)! - Add configuration settings for Invite User Registration in the flow drawer panel.

* [#9249](https://github.com/wso2/identity-apps/pull/9249) [`db08e8d3d560d557a4159da6b6c51202f24fd7f2`](https://github.com/wso2/identity-apps/commit/db08e8d3d560d557a4159da6b6c51202f24fd7f2) Thanks [@savindi7](https://github.com/savindi7)! - Add validation to Password recovery flow in flow builder.

* Updated dependencies [[`e644fb080eb1d887bd9768544abfae2154c0e4d5`](https://github.com/wso2/identity-apps/commit/e644fb080eb1d887bd9768544abfae2154c0e4d5), [`db08e8d3d560d557a4159da6b6c51202f24fd7f2`](https://github.com/wso2/identity-apps/commit/db08e8d3d560d557a4159da6b6c51202f24fd7f2)]:
  - @wso2is/admin.flow-builder-core.v1@0.10.61
  - @wso2is/admin.core.v1@2.49.69
  - @wso2is/admin.flows.v1@1.0.30

## 0.10.20

### Patch Changes

- Updated dependencies [[`a3f012f2844f0e4387a8f73037d3774507972596`](https://github.com/wso2/identity-apps/commit/a3f012f2844f0e4387a8f73037d3774507972596)]:
  - @wso2is/admin.flow-builder-core.v1@0.10.60
  - @wso2is/admin.core.v1@2.49.68
  - @wso2is/admin.flows.v1@1.0.29

## 0.10.19

### Patch Changes

- Updated dependencies [[`a0a0c8912605d8fc616411c45b46bd990f1b8ba6`](https://github.com/wso2/identity-apps/commit/a0a0c8912605d8fc616411c45b46bd990f1b8ba6)]:
  - @wso2is/admin.flow-builder-core.v1@0.10.59
  - @wso2is/admin.core.v1@2.49.67
  - @wso2is/admin.flows.v1@1.0.28

## 0.10.18

### Patch Changes

- Updated dependencies [[`228c95fc49c0af6c336fac509a7e061a14a92145`](https://github.com/wso2/identity-apps/commit/228c95fc49c0af6c336fac509a7e061a14a92145)]:
  - @wso2is/admin.claims.v1@2.29.11
  - @wso2is/admin.core.v1@2.49.66
  - @wso2is/admin.flow-builder-core.v1@0.10.58
  - @wso2is/admin.flows.v1@1.0.27

## 0.10.17

### Patch Changes

- Updated dependencies [[`75adf6e940842fdf91ef2cc29bcc575d2d0ed7c2`](https://github.com/wso2/identity-apps/commit/75adf6e940842fdf91ef2cc29bcc575d2d0ed7c2)]:
  - @wso2is/admin.core.v1@2.49.65
  - @wso2is/admin.flow-builder-core.v1@0.10.57
  - @wso2is/admin.flows.v1@1.0.26

## 0.10.16

### Patch Changes

- Updated dependencies [[`d71db745de54710ca9be78ad6d6e8f1aa309f223`](https://github.com/wso2/identity-apps/commit/d71db745de54710ca9be78ad6d6e8f1aa309f223), [`1fbd36d055496f74baa6767ac89c4823d79712dc`](https://github.com/wso2/identity-apps/commit/1fbd36d055496f74baa6767ac89c4823d79712dc)]:
  - @wso2is/admin.flow-builder-core.v1@0.10.56
  - @wso2is/admin.core.v1@2.49.64
  - @wso2is/admin.flows.v1@1.0.25

## 0.10.15

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.63
  - @wso2is/admin.flow-builder-core.v1@0.10.55
  - @wso2is/admin.flows.v1@1.0.24

## 0.10.14

### Patch Changes

- [#9209](https://github.com/wso2/identity-apps/pull/9209) [`d6fa52d23e778d2a17b232544d2bbd3cc14895b3`](https://github.com/wso2/identity-apps/commit/d6fa52d23e778d2a17b232544d2bbd3cc14895b3) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - add support render end node for default flow

## 0.10.13

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.62
  - @wso2is/admin.flow-builder-core.v1@0.10.54
  - @wso2is/admin.flows.v1@1.0.23

## 0.10.12

### Patch Changes

- [#9203](https://github.com/wso2/identity-apps/pull/9203) [`ec53ce1d01f865fc1e05e140a51005122a8e9f12`](https://github.com/wso2/identity-apps/commit/ec53ce1d01f865fc1e05e140a51005122a8e9f12) Thanks [@brionmario](https://github.com/brionmario)! - Maintain `Local History` in browser temp storage when working on Flows

- Updated dependencies [[`ec53ce1d01f865fc1e05e140a51005122a8e9f12`](https://github.com/wso2/identity-apps/commit/ec53ce1d01f865fc1e05e140a51005122a8e9f12)]:
  - @wso2is/admin.flow-builder-core.v1@0.10.53
  - @wso2is/admin.core.v1@2.49.61
  - @wso2is/admin.flows.v1@1.0.22

## 0.10.11

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.60
  - @wso2is/admin.flow-builder-core.v1@0.10.52
  - @wso2is/admin.flows.v1@1.0.21

## 0.10.10

### Patch Changes

- [#9081](https://github.com/wso2/identity-apps/pull/9081) [`a97a74480293e24fa031bb905cb70329282078ef`](https://github.com/wso2/identity-apps/commit/a97a74480293e24fa031bb905cb70329282078ef) Thanks [@brionmario](https://github.com/brionmario)! - Introduce `End` node to Flows

- Updated dependencies [[`a97a74480293e24fa031bb905cb70329282078ef`](https://github.com/wso2/identity-apps/commit/a97a74480293e24fa031bb905cb70329282078ef)]:
  - @wso2is/admin.flows.v1@1.0.20
  - @wso2is/admin.core.v1@2.49.59
  - @wso2is/admin.flow-builder-core.v1@0.10.51

## 0.10.9

### Patch Changes

- [#9185](https://github.com/wso2/identity-apps/pull/9185) [`752303be661de3f1a6fa5200e8f48d52cf836826`](https://github.com/wso2/identity-apps/commit/752303be661de3f1a6fa5200e8f48d52cf836826) Thanks [@NutharaNR](https://github.com/NutharaNR)! - Fix initial template rendering issue in self-registration flow.

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.49.58
  - @wso2is/admin.flow-builder-core.v1@0.10.50

## 0.10.8

### Patch Changes

- [#9164](https://github.com/wso2/identity-apps/pull/9164) [`a1e907e292d1940ca875f47a5882b547c96b4c2c`](https://github.com/wso2/identity-apps/commit/a1e907e292d1940ca875f47a5882b547c96b4c2c) Thanks [@NutharaNR](https://github.com/NutharaNR)! - Remove unnecessary info from basic registration flow and add email OTP as a default step.

- Updated dependencies [[`3b25ebbeb85d2ed9ed743b76377e59822f4aa510`](https://github.com/wso2/identity-apps/commit/3b25ebbeb85d2ed9ed743b76377e59822f4aa510), [`3e0fcab9bba602cd00e39a231c73dd57b290a037`](https://github.com/wso2/identity-apps/commit/3e0fcab9bba602cd00e39a231c73dd57b290a037), [`a1e907e292d1940ca875f47a5882b547c96b4c2c`](https://github.com/wso2/identity-apps/commit/a1e907e292d1940ca875f47a5882b547c96b4c2c)]:
  - @wso2is/admin.core.v1@2.49.56
  - @wso2is/admin.flow-builder-core.v1@0.10.48

## 0.10.7

### Patch Changes

- Updated dependencies [[`c54e1c5fa53794bb4347eb29711fb6d14da2c056`](https://github.com/wso2/identity-apps/commit/c54e1c5fa53794bb4347eb29711fb6d14da2c056)]:
  - @wso2is/admin.feature-gate.v1@1.7.7
  - @wso2is/admin.flows.v1@1.0.19
  - @wso2is/admin.core.v1@2.49.46
  - @wso2is/admin.flow-builder-core.v1@0.10.38

## 0.10.6

### Patch Changes

- [#9113](https://github.com/wso2/identity-apps/pull/9113) [`e48553420d4394a652d47e9e650f71fe2a9bea31`](https://github.com/wso2/identity-apps/commit/e48553420d4394a652d47e9e650f71fe2a9bea31) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Fix the auto-selection functionality of the connections and add validation

- Updated dependencies [[`e48553420d4394a652d47e9e650f71fe2a9bea31`](https://github.com/wso2/identity-apps/commit/e48553420d4394a652d47e9e650f71fe2a9bea31)]:
  - @wso2is/admin.flow-builder-core.v1@0.10.36
  - @wso2is/admin.core.v1@2.49.44

## 0.10.5

### Patch Changes

- [#8943](https://github.com/wso2/identity-apps/pull/8943) [`05b73972a94081df337b757f4832a3e1dd9c13c4`](https://github.com/wso2/identity-apps/commit/05b73972a94081df337b757f4832a3e1dd9c13c4) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Add support for removing notifications when elements are deleted

- Updated dependencies [[`05b73972a94081df337b757f4832a3e1dd9c13c4`](https://github.com/wso2/identity-apps/commit/05b73972a94081df337b757f4832a3e1dd9c13c4)]:
  - @wso2is/admin.flow-builder-core.v1@0.10.23
  - @wso2is/admin.core.v1@2.49.31

## 0.10.4

### Patch Changes

- [#8927](https://github.com/wso2/identity-apps/pull/8927) [`e5f908600ad89f3b78477ad4e5752f2e17e3ca20`](https://github.com/wso2/identity-apps/commit/e5f908600ad89f3b78477ad4e5752f2e17e3ca20) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Fix the issue with the password provisioning executor name

- Updated dependencies [[`f16f1d0eafc338a9ebee7f2e630019cfaeee7724`](https://github.com/wso2/identity-apps/commit/f16f1d0eafc338a9ebee7f2e630019cfaeee7724), [`0c714793f572a0e1566e9aae0d4ce767823e1a9d`](https://github.com/wso2/identity-apps/commit/0c714793f572a0e1566e9aae0d4ce767823e1a9d)]:
  - @wso2is/admin.core.v1@2.49.30
  - @wso2is/admin.flow-builder-core.v1@0.10.22

## 0.10.3

### Patch Changes

- [#8912](https://github.com/wso2/identity-apps/pull/8912) [`22b67690629449b96755d90fdc92760ccc8abb4f`](https://github.com/wso2/identity-apps/commit/22b67690629449b96755d90fdc92760ccc8abb4f) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Introduce a validation layer with basic validations for flow builders

- Updated dependencies [[`22b67690629449b96755d90fdc92760ccc8abb4f`](https://github.com/wso2/identity-apps/commit/22b67690629449b96755d90fdc92760ccc8abb4f)]:
  - @wso2is/admin.flow-builder-core.v1@0.10.20
  - @wso2is/admin.core.v1@2.49.28

## 0.10.2

### Patch Changes

- [#8877](https://github.com/wso2/identity-apps/pull/8877) [`b5f794ba71bc76d53b5d3af21b1bc8e9bbb7d544`](https://github.com/wso2/identity-apps/commit/b5f794ba71bc76d53b5d3af21b1bc8e9bbb7d544) Thanks [@KD23243](https://github.com/KD23243)! - Improve flow builder

- Updated dependencies [[`b5f794ba71bc76d53b5d3af21b1bc8e9bbb7d544`](https://github.com/wso2/identity-apps/commit/b5f794ba71bc76d53b5d3af21b1bc8e9bbb7d544)]:
  - @wso2is/admin.flow-builder-core.v1@0.10.18
  - @wso2is/admin.core.v1@2.49.26

## 0.10.1

### Patch Changes

- [#8815](https://github.com/wso2/identity-apps/pull/8815) [`c387179c4549b6a51e05cc2abbd1dd46cd7aa62a`](https://github.com/wso2/identity-apps/commit/c387179c4549b6a51e05cc2abbd1dd46cd7aa62a) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Enhance the i18n configuration editor UX

- Updated dependencies [[`c387179c4549b6a51e05cc2abbd1dd46cd7aa62a`](https://github.com/wso2/identity-apps/commit/c387179c4549b6a51e05cc2abbd1dd46cd7aa62a)]:
  - @wso2is/admin.flow-builder-core.v1@0.10.12
  - @wso2is/admin.core.v1@2.49.20

## 0.10.0

### Minor Changes

- [#8736](https://github.com/wso2/identity-apps/pull/8736) [`e2d53eaf3a8c4d6bda03af358535864ce5c198d6`](https://github.com/wso2/identity-apps/commit/e2d53eaf3a8c4d6bda03af358535864ce5c198d6) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Add i18n support for flow builder

### Patch Changes

- Updated dependencies [[`e2d53eaf3a8c4d6bda03af358535864ce5c198d6`](https://github.com/wso2/identity-apps/commit/e2d53eaf3a8c4d6bda03af358535864ce5c198d6)]:
  - @wso2is/admin.flow-builder-core.v1@0.10.0
  - @wso2is/admin.core.v1@2.49.8
  - @wso2is/admin.flows.v1@1.0.18

## 0.9.18

### Patch Changes

- Updated dependencies [[`e50f90cf4e4904c4d257e4b9b04623097934f9fa`](https://github.com/wso2/identity-apps/commit/e50f90cf4e4904c4d257e4b9b04623097934f9fa)]:
  - @wso2is/admin.flows.v1@1.0.17
  - @wso2is/admin.core.v1@2.49.1
  - @wso2is/admin.flow-builder-core.v1@0.9.13

## 0.9.17

### Patch Changes

- Updated dependencies [[`3632b9dfe3fe2dbfd0a0d272b2bf1e1a43a6a523`](https://github.com/wso2/identity-apps/commit/3632b9dfe3fe2dbfd0a0d272b2bf1e1a43a6a523), [`6a5567d97fd49b6e1c1869f4509b631b41d6d9c6`](https://github.com/wso2/identity-apps/commit/6a5567d97fd49b6e1c1869f4509b631b41d6d9c6)]:
  - @wso2is/admin.core.v1@2.48.0
  - @wso2is/admin.flows.v1@1.0.16
  - @wso2is/admin.flow-builder-core.v1@0.9.12

## 0.9.16

### Patch Changes

- [#8664](https://github.com/wso2/identity-apps/pull/8664) [`c927fb9e513ddc042cde81251cde106ca0a09c32`](https://github.com/wso2/identity-apps/commit/c927fb9e513ddc042cde81251cde106ca0a09c32) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Add component and step metadata to support step views

- Updated dependencies [[`f53aa7eec0893f28795ccb6afb92082be934a44c`](https://github.com/wso2/identity-apps/commit/f53aa7eec0893f28795ccb6afb92082be934a44c), [`c927fb9e513ddc042cde81251cde106ca0a09c32`](https://github.com/wso2/identity-apps/commit/c927fb9e513ddc042cde81251cde106ca0a09c32)]:
  - @wso2is/admin.core.v1@2.46.42
  - @wso2is/core@2.10.2
  - @wso2is/admin.flow-builder-core.v1@0.9.11

## 0.9.15

### Patch Changes

- [#8660](https://github.com/wso2/identity-apps/pull/8660) [`6f7d5c7bca8480cf679b6dd8500d4d9f907ed71b`](https://github.com/wso2/identity-apps/commit/6f7d5c7bca8480cf679b6dd8500d4d9f907ed71b) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Add the missing Google icon to the Google federated template

## 0.9.14

### Patch Changes

- [#8656](https://github.com/wso2/identity-apps/pull/8656) [`6c3e55ec90a4c4ccd69c4e05ab8c1e4406fd3dd1`](https://github.com/wso2/identity-apps/commit/6c3e55ec90a4c4ccd69c4e05ab8c1e4406fd3dd1) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Add steps for SMS OTP, Email OTP, Username & Password, and Passkeys

- Updated dependencies [[`6c3e55ec90a4c4ccd69c4e05ab8c1e4406fd3dd1`](https://github.com/wso2/identity-apps/commit/6c3e55ec90a4c4ccd69c4e05ab8c1e4406fd3dd1)]:
  - @wso2is/admin.flow-builder-core.v1@0.9.10
  - @wso2is/admin.core.v1@2.46.40

## 0.9.13

### Patch Changes

- [#8644](https://github.com/wso2/identity-apps/pull/8644) [`71dc19d893aa238adaa5c6da0dabfb41a5941a75`](https://github.com/wso2/identity-apps/commit/71dc19d893aa238adaa5c6da0dabfb41a5941a75) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Fix the state issue in resource property panel

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.46.37

## 0.9.12

### Patch Changes

- [#8638](https://github.com/wso2/identity-apps/pull/8638) [`827bdf5a896acc202e411a9e8a6dfaaeaf0439fe`](https://github.com/wso2/identity-apps/commit/827bdf5a896acc202e411a9e8a6dfaaeaf0439fe) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Force release modules

- Updated dependencies [[`827bdf5a896acc202e411a9e8a6dfaaeaf0439fe`](https://github.com/wso2/identity-apps/commit/827bdf5a896acc202e411a9e8a6dfaaeaf0439fe)]:
  - @wso2is/admin.flow-builder-core.v1@0.9.8
  - @wso2is/admin.core.v1@2.46.35

## 0.9.11

### Patch Changes

- [#8620](https://github.com/wso2/identity-apps/pull/8620) [`c9834ab6efad973327ef6cfbbd558f5c88496f32`](https://github.com/wso2/identity-apps/commit/c9834ab6efad973327ef6cfbbd558f5c88496f32) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Add static content support for execution steps

- Updated dependencies [[`c9834ab6efad973327ef6cfbbd558f5c88496f32`](https://github.com/wso2/identity-apps/commit/c9834ab6efad973327ef6cfbbd558f5c88496f32)]:
  - @wso2is/admin.flow-builder-core.v1@0.9.7
  - @wso2is/admin.core.v1@2.46.34
  - @wso2is/admin.server-configurations.v1@2.35.12

## 0.9.10

### Patch Changes

- Updated dependencies [[`e4bacc6f7fabba38a995428ea0b0bb785d2f1d35`](https://github.com/wso2/identity-apps/commit/e4bacc6f7fabba38a995428ea0b0bb785d2f1d35)]:
  - @wso2is/admin.flows.v1@1.0.15
  - @wso2is/admin.core.v1@2.46.26
  - @wso2is/admin.flow-builder-core.v1@0.9.5
  - @wso2is/admin.server-configurations.v1@2.35.9

## 0.9.9

### Patch Changes

- [#8576](https://github.com/wso2/identity-apps/pull/8576) [`32f809bf44aa79cd7c87144466915fc9c6438ca5`](https://github.com/wso2/identity-apps/commit/32f809bf44aa79cd7c87144466915fc9c6438ca5) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Add support for generating the legacy self-registration flow from the Flow Builder

- Updated dependencies [[`32f809bf44aa79cd7c87144466915fc9c6438ca5`](https://github.com/wso2/identity-apps/commit/32f809bf44aa79cd7c87144466915fc9c6438ca5), [`79d24deec910ce3f4628decedd65c2f3bcddddfe`](https://github.com/wso2/identity-apps/commit/79d24deec910ce3f4628decedd65c2f3bcddddfe)]:
  - @wso2is/admin.flow-builder-core.v1@0.9.4
  - @wso2is/admin.flows.v1@1.0.14
  - @wso2is/admin.core.v1@2.46.25
  - @wso2is/admin.server-configurations.v1@2.35.8

## 0.9.8

### Patch Changes

- [#8579](https://github.com/wso2/identity-apps/pull/8579) [`7b50f9a554ba1672a0f5b94f918c3fd03ecac48e`](https://github.com/wso2/identity-apps/commit/7b50f9a554ba1672a0f5b94f918c3fd03ecac48e) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Replace dynamic portal configuration with flow configuration API

- Updated dependencies [[`7b50f9a554ba1672a0f5b94f918c3fd03ecac48e`](https://github.com/wso2/identity-apps/commit/7b50f9a554ba1672a0f5b94f918c3fd03ecac48e)]:
  - @wso2is/admin.server-configurations.v1@2.35.7
  - @wso2is/admin.core.v1@2.46.24

## 0.9.7

### Patch Changes

- [#8573](https://github.com/wso2/identity-apps/pull/8573) [`c95c6d9d0066555b78b0e851f1ca58dca67e0031`](https://github.com/wso2/identity-apps/commit/c95c6d9d0066555b78b0e851f1ca58dca67e0031) Thanks [@ThaminduR](https://github.com/ThaminduR)! - Add social connection widgets

- Updated dependencies [[`c95c6d9d0066555b78b0e851f1ca58dca67e0031`](https://github.com/wso2/identity-apps/commit/c95c6d9d0066555b78b0e851f1ca58dca67e0031)]:
  - @wso2is/admin.flow-builder-core.v1@0.9.3
  - @wso2is/admin.core.v1@2.46.23
  - @wso2is/admin.server-configurations.v1@2.35.6

## 0.9.6

### Patch Changes

- [#8563](https://github.com/wso2/identity-apps/pull/8563) [`518889fccc67f829a5e497df54cfc6e238a06097`](https://github.com/wso2/identity-apps/commit/518889fccc67f829a5e497df54cfc6e238a06097) Thanks [@KD23243](https://github.com/KD23243)! - Refactor actions.json

- Updated dependencies [[`518889fccc67f829a5e497df54cfc6e238a06097`](https://github.com/wso2/identity-apps/commit/518889fccc67f829a5e497df54cfc6e238a06097)]:
  - @wso2is/admin.flow-builder-core.v1@0.9.2
  - @wso2is/admin.core.v1@2.46.18
  - @wso2is/admin.server-configurations.v1@2.35.5

## 0.9.5

### Patch Changes

- [#8560](https://github.com/wso2/identity-apps/pull/8560) [`241192e2ac434969b87b22e22ff794e9b5844451`](https://github.com/wso2/identity-apps/commit/241192e2ac434969b87b22e22ff794e9b5844451) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Add support for generating the basic template using the self-registration connector configurations

- Updated dependencies [[`241192e2ac434969b87b22e22ff794e9b5844451`](https://github.com/wso2/identity-apps/commit/241192e2ac434969b87b22e22ff794e9b5844451)]:
  - @wso2is/admin.server-configurations.v1@2.35.4
  - @wso2is/admin.flow-builder-core.v1@0.9.1
  - @wso2is/admin.flows.v1@1.0.13
  - @wso2is/admin.core.v1@2.46.17
  - @wso2is/core@2.9.5

## 0.9.4

### Patch Changes

- Updated dependencies [[`b7d5766dd3c195f36ca62b3785943e402a8d4536`](https://github.com/wso2/identity-apps/commit/b7d5766dd3c195f36ca62b3785943e402a8d4536)]:
  - @wso2is/admin.core.v1@2.46.10
  - @wso2is/admin.flow-builder-core.v1@0.9.0

## 0.9.3

### Patch Changes

- [#8494](https://github.com/wso2/identity-apps/pull/8494) [`ff7f467277d15c7d9db98f4581e13df80c678ddb`](https://github.com/wso2/identity-apps/commit/ff7f467277d15c7d9db98f4581e13df80c678ddb) Thanks [@KD23243](https://github.com/KD23243)! - Add flow composer for the password recovery flow

- Updated dependencies [[`ff7f467277d15c7d9db98f4581e13df80c678ddb`](https://github.com/wso2/identity-apps/commit/ff7f467277d15c7d9db98f4581e13df80c678ddb), [`cea049e8be75e74950f7ebbba2c2750abe4c0e62`](https://github.com/wso2/identity-apps/commit/cea049e8be75e74950f7ebbba2c2750abe4c0e62)]:
  - @wso2is/admin.flow-builder-core.v1@0.8.4
  - @wso2is/admin.core.v1@2.46.8

## 0.9.2

### Patch Changes

- [#8492](https://github.com/wso2/identity-apps/pull/8492) [`a91868a9a99658e89c2e2169e766ccae3cd7cd20`](https://github.com/wso2/identity-apps/commit/a91868a9a99658e89c2e2169e766ccae3cd7cd20) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Improve confirm password behaviour of the flow builder.

- Updated dependencies [[`24ed4949898ff12edd895c0d36d9098fa36b7e8c`](https://github.com/wso2/identity-apps/commit/24ed4949898ff12edd895c0d36d9098fa36b7e8c), [`a91868a9a99658e89c2e2169e766ccae3cd7cd20`](https://github.com/wso2/identity-apps/commit/a91868a9a99658e89c2e2169e766ccae3cd7cd20)]:
  - @wso2is/core@2.9.4
  - @wso2is/admin.flow-builder-core.v1@0.8.2

## 0.9.1

### Patch Changes

- [#8501](https://github.com/wso2/identity-apps/pull/8501) [`14a8747910ed801671508c60c5769781fa022674`](https://github.com/wso2/identity-apps/commit/14a8747910ed801671508c60c5769781fa022674) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Disable the AI-generation template of registration flow builder

- Updated dependencies [[`14a8747910ed801671508c60c5769781fa022674`](https://github.com/wso2/identity-apps/commit/14a8747910ed801671508c60c5769781fa022674)]:
  - @wso2is/admin.flow-builder-core.v1@0.8.1
  - @wso2is/admin.feature-gate.v1@1.7.5

## 0.9.0

### Minor Changes

- [#8416](https://github.com/wso2/identity-apps/pull/8416) [`90a17579bddde8c429932caf4a318d873ff3e7d5`](https://github.com/wso2/identity-apps/commit/90a17579bddde8c429932caf4a318d873ff3e7d5) Thanks [@NipuniBhagya](https://github.com/NipuniBhagya)! - Introduce Passkey signup in registration orchestration

### Patch Changes

- Updated dependencies [[`76f192a81a134a773cb0896bb6febefca442324d`](https://github.com/wso2/identity-apps/commit/76f192a81a134a773cb0896bb6febefca442324d), [`90a17579bddde8c429932caf4a318d873ff3e7d5`](https://github.com/wso2/identity-apps/commit/90a17579bddde8c429932caf4a318d873ff3e7d5)]:
  - @wso2is/admin.core.v1@2.46.5
  - @wso2is/admin.flow-builder-core.v1@0.8.0

## 0.8.1

### Patch Changes

- [#8475](https://github.com/wso2/identity-apps/pull/8475) [`fa8fc079c3e1ccf25384881eb988c233994eb0dd`](https://github.com/wso2/identity-apps/commit/fa8fc079c3e1ccf25384881eb988c233994eb0dd) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Rename the Google Signup Executor to Google Executor

- Updated dependencies [[`fa8fc079c3e1ccf25384881eb988c233994eb0dd`](https://github.com/wso2/identity-apps/commit/fa8fc079c3e1ccf25384881eb988c233994eb0dd)]:
  - @wso2is/admin.flow-builder-core.v1@0.7.6

## 0.8.0

### Minor Changes

- [#8384](https://github.com/wso2/identity-apps/pull/8384) [`2981081634e150d84bb16833410fd99001f35162`](https://github.com/wso2/identity-apps/commit/2981081634e150d84bb16833410fd99001f35162) Thanks [@NipuniBhagya](https://github.com/NipuniBhagya)! - Introduce flows feature

### Patch Changes

- Updated dependencies [[`90d6c0be05e8b957cc1fa0c239ec3fb9b5a3fa72`](https://github.com/wso2/identity-apps/commit/90d6c0be05e8b957cc1fa0c239ec3fb9b5a3fa72), [`2981081634e150d84bb16833410fd99001f35162`](https://github.com/wso2/identity-apps/commit/2981081634e150d84bb16833410fd99001f35162)]:
  - @wso2is/admin.feature-gate.v1@1.7.2
  - @wso2is/admin.core.v1@2.46.3

## 0.7.4

### Patch Changes

- Updated dependencies [[`f90bee4c68608e5e989756546535a53bb6980016`](https://github.com/wso2/identity-apps/commit/f90bee4c68608e5e989756546535a53bb6980016)]:
  - @wso2is/admin.flow-builder-core.v1@0.7.0

## 0.7.3

### Patch Changes

- Updated dependencies [[`118a97a70ecdaa237f03a3c38a6ecf8409cf54f5`](https://github.com/wso2/identity-apps/commit/118a97a70ecdaa237f03a3c38a6ecf8409cf54f5)]:
  - @wso2is/admin.flow-builder-core.v1@0.6.0

## 0.7.2

### Patch Changes

- [#8367](https://github.com/wso2/identity-apps/pull/8367) [`dc3301d821fbe0e0775864696099c06edb5d6871`](https://github.com/wso2/identity-apps/commit/dc3301d821fbe0e0775864696099c06edb5d6871) Thanks [@KD23243](https://github.com/KD23243)! - Update registration ai endpoint url

## 0.7.1

### Patch Changes

- [#8305](https://github.com/wso2/identity-apps/pull/8305) [`c0497876a952c41514ddfae3c4088e04df67bb11`](https://github.com/wso2/identity-apps/commit/c0497876a952c41514ddfae3c4088e04df67bb11) Thanks [@NipuniBhagya](https://github.com/NipuniBhagya)! - Fix issue with deleting edges in Registration flow composer

## 0.7.0

### Minor Changes

- [#8282](https://github.com/wso2/identity-apps/pull/8282) [`6852d804057d84ff63397a305b085bce761143b6`](https://github.com/wso2/identity-apps/commit/6852d804057d84ff63397a305b085bce761143b6) Thanks [@KD23243](https://github.com/KD23243)! - Update flow composer to support configurable flow types

### Patch Changes

- Updated dependencies []:
  - @wso2is/admin.core.v1@2.45.10

## 0.6.3

### Patch Changes

- [#8303](https://github.com/wso2/identity-apps/pull/8303) [`b620bda0c39d43594a60b96579d54a645a877696`](https://github.com/wso2/identity-apps/commit/b620bda0c39d43594a60b96579d54a645a877696) Thanks [@NipuniBhagya](https://github.com/NipuniBhagya)! - Add fixes and improvements to registration orchestration flow

- Updated dependencies [[`6427079247040e4ca2fae0edf2f2e4c570487b79`](https://github.com/wso2/identity-apps/commit/6427079247040e4ca2fae0edf2f2e4c570487b79), [`b620bda0c39d43594a60b96579d54a645a877696`](https://github.com/wso2/identity-apps/commit/b620bda0c39d43594a60b96579d54a645a877696)]:
  - @wso2is/admin.feature-gate.v1@1.6.3
  - @wso2is/admin.core.v1@2.45.8
  - @wso2is/admin.server-configurations.v1@2.35.2
  - @wso2is/admin.flow-builder-core.v1@0.5.3

## 0.6.2

### Patch Changes

- Updated dependencies [[`6cf542b1d28fd5a1c2d52bf5642328d99c592182`](https://github.com/wso2/identity-apps/commit/6cf542b1d28fd5a1c2d52bf5642328d99c592182), [`8330b84a7033ee46c1fd13f2e6de58a6ecab93e7`](https://github.com/wso2/identity-apps/commit/8330b84a7033ee46c1fd13f2e6de58a6ecab93e7)]:
  - @wso2is/admin.rules.v1@0.6.0
  - @wso2is/admin.claims.v1@2.27.125
  - @wso2is/admin.core.v1@2.45.5

## 0.6.1

### Patch Changes

- [#8238](https://github.com/wso2/identity-apps/pull/8238) [`c051cd60349a962f1d9a4e988611a5b9cc63872f`](https://github.com/wso2/identity-apps/commit/c051cd60349a962f1d9a4e988611a5b9cc63872f) Thanks [@DonOmalVindula](https://github.com/DonOmalVindula)! - Bump oxygen-ui version to 2.4.2

- Updated dependencies [[`7c471b913de0fc2cb974ec4fc2dec2fed1da757e`](https://github.com/wso2/identity-apps/commit/7c471b913de0fc2cb974ec4fc2dec2fed1da757e), [`89e33fb2f5ebc6ae39c965d616aa7d7841a6ad1f`](https://github.com/wso2/identity-apps/commit/89e33fb2f5ebc6ae39c965d616aa7d7841a6ad1f), [`c051cd60349a962f1d9a4e988611a5b9cc63872f`](https://github.com/wso2/identity-apps/commit/c051cd60349a962f1d9a4e988611a5b9cc63872f)]:
  - @wso2is/admin.rules.v1@0.5.0
  - @wso2is/admin.core.v1@2.45.2
  - @wso2is/admin.server-configurations.v1@2.35.1
  - @wso2is/admin.flow-builder-core.v1@0.5.2
  - @wso2is/admin.feature-gate.v1@1.6.2
  - @wso2is/admin.connections.v1@2.33.96
  - @wso2is/admin.claims.v1@2.27.123
  - @wso2is/common.ai.v1@2.27.3

## 0.6.0

### Minor Changes

- [#8220](https://github.com/wso2/identity-apps/pull/8220) [`c85ddafae25af01e6230b2583b30f0c6a741c837`](https://github.com/wso2/identity-apps/commit/c85ddafae25af01e6230b2583b30f0c6a741c837) Thanks [@NipuniBhagya](https://github.com/NipuniBhagya)! - Introduce SMS OTP widget in registration flow composer

* [#8216](https://github.com/wso2/identity-apps/pull/8216) [`19322a678f21fcc094ea10bbb276517f7fc5f3ce`](https://github.com/wso2/identity-apps/commit/19322a678f21fcc094ea10bbb276517f7fc5f3ce) Thanks [@NipuniBhagya](https://github.com/NipuniBhagya)! - Inrtoduce recaptcha support in registration flow builder

### Patch Changes

- Updated dependencies [[`19322a678f21fcc094ea10bbb276517f7fc5f3ce`](https://github.com/wso2/identity-apps/commit/19322a678f21fcc094ea10bbb276517f7fc5f3ce)]:
  - @wso2is/admin.flow-builder-core.v1@0.5.0
  - @wso2is/admin.core.v1@2.45.1

## 0.5.8

### Patch Changes

- [#8118](https://github.com/wso2/identity-apps/pull/8118) [`c4aee527f3dad357cd7a62293d67ef6e884d927a`](https://github.com/wso2/identity-apps/commit/c4aee527f3dad357cd7a62293d67ef6e884d927a) Thanks [@amanda-ariyaratne](https://github.com/amanda-ariyaratne)! - Fix identity claims display based on config

- Updated dependencies [[`c4aee527f3dad357cd7a62293d67ef6e884d927a`](https://github.com/wso2/identity-apps/commit/c4aee527f3dad357cd7a62293d67ef6e884d927a)]:
  - @wso2is/admin.claims.v1@2.27.121
  - @wso2is/core@2.7.6

## 0.5.7

### Patch Changes

- [#8086](https://github.com/wso2/identity-apps/pull/8086) [`055774218bd6ee3ff33056d4dc45df7d2a3d2403`](https://github.com/wso2/identity-apps/commit/055774218bd6ee3ff33056d4dc45df7d2a3d2403) Thanks [@brionmario](https://github.com/brionmario)! - Set all the `PRIMARY` buttons inside the form type to `submit`.

## 0.5.6

### Patch Changes

- [#8042](https://github.com/wso2/identity-apps/pull/8042) [`7a7541c1c12150815af396417c4318e402f15cb2`](https://github.com/wso2/identity-apps/commit/7a7541c1c12150815af396417c4318e402f15cb2) Thanks [@brionmario](https://github.com/brionmario)! - Fix dnd issues in the sortable

- Updated dependencies [[`f93070869e72ecdd12393fc3a46fd9a13eaf56f3`](https://github.com/wso2/identity-apps/commit/f93070869e72ecdd12393fc3a46fd9a13eaf56f3), [`7a7541c1c12150815af396417c4318e402f15cb2`](https://github.com/wso2/identity-apps/commit/7a7541c1c12150815af396417c4318e402f15cb2)]:
  - @wso2is/admin.core.v1@2.43.4
  - @wso2is/admin.flow-builder-core.v1@0.4.5

## 0.5.5

### Patch Changes

- [#8003](https://github.com/wso2/identity-apps/pull/8003) [`beb66226b10a981b51dcd1494219fe5c223185df`](https://github.com/wso2/identity-apps/commit/beb66226b10a981b51dcd1494219fe5c223185df) Thanks [@NipuniBhagya](https://github.com/NipuniBhagya)! - Improve registration AI loading screen

- Updated dependencies [[`beb66226b10a981b51dcd1494219fe5c223185df`](https://github.com/wso2/identity-apps/commit/beb66226b10a981b51dcd1494219fe5c223185df)]:
  - @wso2is/common.ai.v1@2.27.2

## 0.5.4

### Patch Changes

- [#7937](https://github.com/wso2/identity-apps/pull/7937) [`89d7a7a45270f553eed7a1cd48559d9e67a80915`](https://github.com/wso2/identity-apps/commit/89d7a7a45270f553eed7a1cd48559d9e67a80915) Thanks [@brionmario](https://github.com/brionmario)! - Fix edge generation issues in AI flows on refresh

## 0.5.3

### Patch Changes

- [#7912](https://github.com/wso2/identity-apps/pull/7912) [`431e4c6310b8d3cc80eb21fe377bdecaf1cf5148`](https://github.com/wso2/identity-apps/commit/431e4c6310b8d3cc80eb21fe377bdecaf1cf5148) Thanks [@brionmario](https://github.com/brionmario)! - Fix action type selection issues

- Updated dependencies [[`431e4c6310b8d3cc80eb21fe377bdecaf1cf5148`](https://github.com/wso2/identity-apps/commit/431e4c6310b8d3cc80eb21fe377bdecaf1cf5148)]:
  - @wso2is/admin.flow-builder-core.v1@0.4.2

## 0.5.2

### Patch Changes

- [#7903](https://github.com/wso2/identity-apps/pull/7903) [`d6b9e16942e72fb36d6be9e4e8b0c06f20269848`](https://github.com/wso2/identity-apps/commit/d6b9e16942e72fb36d6be9e4e8b0c06f20269848) Thanks [@brionmario](https://github.com/brionmario)! - Fix minor issues

- Updated dependencies [[`d6b9e16942e72fb36d6be9e4e8b0c06f20269848`](https://github.com/wso2/identity-apps/commit/d6b9e16942e72fb36d6be9e4e8b0c06f20269848)]:
  - @wso2is/admin.flow-builder-core.v1@0.4.1

## 0.5.1

### Patch Changes

- [#7899](https://github.com/wso2/identity-apps/pull/7899) [`36682cd84a4b0d65931511b8435beea3ae1ecb43`](https://github.com/wso2/identity-apps/commit/36682cd84a4b0d65931511b8435beea3ae1ecb43) Thanks [@brionmario](https://github.com/brionmario)! - Fix node moving issues

## 0.5.0

### Minor Changes

- [#7891](https://github.com/wso2/identity-apps/pull/7891) [`29edf4fd3d7425985db9bb4103caf9d549e3570c`](https://github.com/wso2/identity-apps/commit/29edf4fd3d7425985db9bb4103caf9d549e3570c) Thanks [@brionmario](https://github.com/brionmario)! - Add feature announcement banner

### Patch Changes

- Updated dependencies [[`29edf4fd3d7425985db9bb4103caf9d549e3570c`](https://github.com/wso2/identity-apps/commit/29edf4fd3d7425985db9bb4103caf9d549e3570c)]:
  - @wso2is/admin.server-configurations.v1@2.34.0
  - @wso2is/admin.flow-builder-core.v1@0.4.0
  - @wso2is/admin.feature-gate.v1@1.6.0
  - @wso2is/admin.core.v1@2.43.0

## 0.4.1

### Patch Changes

- [#7889](https://github.com/wso2/identity-apps/pull/7889) [`86827234464171b26c32b0abb7f4b9116b7c94fb`](https://github.com/wso2/identity-apps/commit/86827234464171b26c32b0abb7f4b9116b7c94fb) Thanks [@brionmario](https://github.com/brionmario)! - Fix edge generation issues in Email OTP widget

## 0.4.0

### Minor Changes

- [#7881](https://github.com/wso2/identity-apps/pull/7881) [`6f6564046f57869ddac09d6238fb4101bc1f9f86`](https://github.com/wso2/identity-apps/commit/6f6564046f57869ddac09d6238fb4101bc1f9f86) Thanks [@NipuniBhagya](https://github.com/NipuniBhagya)! - Introduce prompt history option in registration flow AI

### Patch Changes

- Updated dependencies [[`6f6564046f57869ddac09d6238fb4101bc1f9f86`](https://github.com/wso2/identity-apps/commit/6f6564046f57869ddac09d6238fb4101bc1f9f86)]:
  - @wso2is/common.ai.v1@2.27.0
  - @wso2is/admin.core.v1@2.42.4
  - @wso2is/admin.server-configurations.v1@2.33.4

## 0.3.2

### Patch Changes

- [#7877](https://github.com/wso2/identity-apps/pull/7877) [`7ab069a0f77e33e380144bef2d957780abfd37b8`](https://github.com/wso2/identity-apps/commit/7ab069a0f77e33e380144bef2d957780abfd37b8) Thanks [@brionmario](https://github.com/brionmario)! - Exclude identity claims

* [#7878](https://github.com/wso2/identity-apps/pull/7878) [`52aa54394406ef270f18c50b160e5320445bcd13`](https://github.com/wso2/identity-apps/commit/52aa54394406ef270f18c50b160e5320445bcd13) Thanks [@NipuniBhagya](https://github.com/NipuniBhagya)! - Fix minor issues in dynamic portl and registration flow composer

* Updated dependencies [[`52aa54394406ef270f18c50b160e5320445bcd13`](https://github.com/wso2/identity-apps/commit/52aa54394406ef270f18c50b160e5320445bcd13), [`55b8f381f2a3dd54a619e2ed3da35eaf97fcd93f`](https://github.com/wso2/identity-apps/commit/55b8f381f2a3dd54a619e2ed3da35eaf97fcd93f)]:
  - @wso2is/common.ai.v1@2.26.2
  - @wso2is/admin.flow-builder-core.v1@0.3.2

## 0.3.1

### Patch Changes

- [#7872](https://github.com/wso2/identity-apps/pull/7872) [`ec1c1590ef33eab0d1473b1dae6f16e9aadfb7a3`](https://github.com/wso2/identity-apps/commit/ec1c1590ef33eab0d1473b1dae6f16e9aadfb7a3) Thanks [@brionmario](https://github.com/brionmario)! - Fix minor issues in AI flows

- Updated dependencies [[`ec1c1590ef33eab0d1473b1dae6f16e9aadfb7a3`](https://github.com/wso2/identity-apps/commit/ec1c1590ef33eab0d1473b1dae6f16e9aadfb7a3)]:
  - @wso2is/admin.flow-builder-core.v1@0.3.1
  - @wso2is/common.ai.v1@2.26.1

## 0.3.0

### Minor Changes

- [#7866](https://github.com/wso2/identity-apps/pull/7866) [`4d5ea9c18e0cb1cfb48c38d03e69e5aab09b425c`](https://github.com/wso2/identity-apps/commit/4d5ea9c18e0cb1cfb48c38d03e69e5aab09b425c) Thanks [@NipuniBhagya](https://github.com/NipuniBhagya)! - Introduce AI assisted registration flow builder

### Patch Changes

- [#7869](https://github.com/wso2/identity-apps/pull/7869) [`6498f644b373793599f8fa8c08100bee885fcf2a`](https://github.com/wso2/identity-apps/commit/6498f644b373793599f8fa8c08100bee885fcf2a) Thanks [@brionmario](https://github.com/brionmario)! - Fix minor issues in registration flow builder

- Updated dependencies [[`6498f644b373793599f8fa8c08100bee885fcf2a`](https://github.com/wso2/identity-apps/commit/6498f644b373793599f8fa8c08100bee885fcf2a), [`4d5ea9c18e0cb1cfb48c38d03e69e5aab09b425c`](https://github.com/wso2/identity-apps/commit/4d5ea9c18e0cb1cfb48c38d03e69e5aab09b425c)]:
  - @wso2is/admin.flow-builder-core.v1@0.3.0
  - @wso2is/common.ai.v1@2.26.0
  - @wso2is/admin.core.v1@2.42.3

## 0.2.5

### Patch Changes

- [#7859](https://github.com/wso2/identity-apps/pull/7859) [`c7ebf8dff43fc4b6bf76f6916bb56305216a223a`](https://github.com/wso2/identity-apps/commit/c7ebf8dff43fc4b6bf76f6916bb56305216a223a) Thanks [@brionmario](https://github.com/brionmario)! - - Update cursor in breadcrumb & panel items
  - Fix widget property panel issues
  - Fix navigation issues with widgets
- Updated dependencies [[`c7ebf8dff43fc4b6bf76f6916bb56305216a223a`](https://github.com/wso2/identity-apps/commit/c7ebf8dff43fc4b6bf76f6916bb56305216a223a)]:
  - @wso2is/admin.server-configurations.v1@2.33.3
  - @wso2is/admin.flow-builder-core.v1@0.2.3

## 0.2.4

### Patch Changes

- [#7852](https://github.com/wso2/identity-apps/pull/7852) [`4908d061593ba0a0a25c67719b86877b0a66853d`](https://github.com/wso2/identity-apps/commit/4908d061593ba0a0a25c67719b86877b0a66853d) Thanks [@brionmario](https://github.com/brionmario)! - Add support to add `Templates` on click

## 0.2.3

### Patch Changes

- [#7849](https://github.com/wso2/identity-apps/pull/7849) [`e0e4356f8fb7eae97613d21c65ba976d2c032d63`](https://github.com/wso2/identity-apps/commit/e0e4356f8fb7eae97613d21c65ba976d2c032d63) Thanks [@DilshanSenarath](https://github.com/DilshanSenarath)! - Add the registration flow builder card to the login and registration section

- Updated dependencies [[`e0e4356f8fb7eae97613d21c65ba976d2c032d63`](https://github.com/wso2/identity-apps/commit/e0e4356f8fb7eae97613d21c65ba976d2c032d63)]:
  - @wso2is/admin.server-configurations.v1@2.33.2
  - @wso2is/admin.feature-gate.v1@1.4.204

## 0.2.2

### Patch Changes

- [#7845](https://github.com/wso2/identity-apps/pull/7845) [`79920a286e16780ba5f62b1e47a85535ee9f8c49`](https://github.com/wso2/identity-apps/commit/79920a286e16780ba5f62b1e47a85535ee9f8c49) Thanks [@brionmario](https://github.com/brionmario)! - Fix ordering issues inside views & set the selected connection in redirection properties

* [#7848](https://github.com/wso2/identity-apps/pull/7848) [`a2d2bea040654f5ca7e9e1670c0bb52f060c16f5`](https://github.com/wso2/identity-apps/commit/a2d2bea040654f5ca7e9e1670c0bb52f060c16f5) Thanks [@brionmario](https://github.com/brionmario)! - - Auto open property panel based on template config
  - Improve the black view
* Updated dependencies [[`79920a286e16780ba5f62b1e47a85535ee9f8c49`](https://github.com/wso2/identity-apps/commit/79920a286e16780ba5f62b1e47a85535ee9f8c49), [`a2d2bea040654f5ca7e9e1670c0bb52f060c16f5`](https://github.com/wso2/identity-apps/commit/a2d2bea040654f5ca7e9e1670c0bb52f060c16f5)]:
  - @wso2is/admin.flow-builder-core.v1@0.2.2

## 0.2.1

### Patch Changes

- [#7831](https://github.com/wso2/identity-apps/pull/7831) [`57c8937653626be3a8f1e6b19ead521e1e7a5528`](https://github.com/wso2/identity-apps/commit/57c8937653626be3a8f1e6b19ead521e1e7a5528) Thanks [@brionmario](https://github.com/brionmario)! - Improve the Sign Up Composer

- Updated dependencies [[`57c8937653626be3a8f1e6b19ead521e1e7a5528`](https://github.com/wso2/identity-apps/commit/57c8937653626be3a8f1e6b19ead521e1e7a5528)]:
  - @wso2is/admin.server-configurations.v1@2.33.1
  - @wso2is/admin.flow-builder-core.v1@0.2.1

## 0.2.0

### Minor Changes

- [#7653](https://github.com/wso2/identity-apps/pull/7653) [`a8ab43d1fb107db42ebcb9b4c894a6caa3368fe9`](https://github.com/wso2/identity-apps/commit/a8ab43d1fb107db42ebcb9b4c894a6caa3368fe9) Thanks [@brionmario](https://github.com/brionmario)! - - Refactor `UserPreferencesProvider` and move it to a new `common.ui.v1` package.
  - Refactor the existing usages.
  - Persist the side panel state in the local storage.
  - https://github.com/wso2/product-is/issues/19315
  - Close the Navbar when a fresh user tries out the new Self Sign Up composer.

### Patch Changes

- Updated dependencies [[`a8ab43d1fb107db42ebcb9b4c894a6caa3368fe9`](https://github.com/wso2/identity-apps/commit/a8ab43d1fb107db42ebcb9b4c894a6caa3368fe9)]:
  - @wso2is/admin.server-configurations.v1@2.33.0
  - @wso2is/admin.flow-builder-core.v1@0.2.0
  - @wso2is/admin.core.v1@2.41.0

## 0.1.0

### Minor Changes

- [#7803](https://github.com/wso2/identity-apps/pull/7803) [`4dc7fa24e95b337cc3372864c2b86c89e654a50b`](https://github.com/wso2/identity-apps/commit/4dc7fa24e95b337cc3372864c2b86c89e654a50b) Thanks [@brionmario](https://github.com/brionmario)! - 🎉 Introduce Self Registration Sign-up Composer - https://github.com/wso2/product-is/issues/21562

### Patch Changes

- Updated dependencies [[`4dc7fa24e95b337cc3372864c2b86c89e654a50b`](https://github.com/wso2/identity-apps/commit/4dc7fa24e95b337cc3372864c2b86c89e654a50b)]:
  - @wso2is/admin.flow-builder-core.v1@0.1.0
  - @wso2is/admin.core.v1@2.40.7
