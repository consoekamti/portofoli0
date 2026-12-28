/* ============================================================
   Google Drive Media Registry — media.js
   Source folder: https://drive.google.com/drive/folders/1SvtRH95EA3wAH-GZV1ptGI65GYcyKNAl
   ============================================================ */

const DRIVE_ASSETS_FOLDER_ID = '1SvtRH95EA3wAH-GZV1ptGI65GYcyKNAl';

const DRIVE_FILE_IDS = {
  // Root
  'Assets/CV - Thompson Ray Sihite.pdf': '1kocS2ytYZCis3Z1ZzlO4jURJl2ETGXu_',
  'Assets/stickman-placeholder.svg': '1MrD54GwWU2-cvSM_G2ikZzhVGCQ4UTn4',

  // Hero Layers
  'Assets/hero/hero-bg-dark.jpg': '1L3eq1OGG5JSQ1NO6qzujBFSSO9hXWnAC',
  'Assets/hero/hero-bg-light.jpg': '13Ncn7rV3LgjhFQ_0TyLJimDLjBBjZkIC',
  'Assets/hero/layer-foreground-left.png': '1HCFH6h98f04dQoeR11MzcDTEN3qPgEW0',
  'Assets/hero/layer-foreground-right.png': '1CR7NXR5MLDl5ws94gykjoE64_2VJIm4S',
  'Assets/hero/layer-midground-gate.png': '1RiOcBoUJXEWOvoCmI8ntDE1FNEI6zHGD',

  // Textures
  'Assets/textures/batik-kawung-dark.svg': '1dp3HkDjVq8KUuSXySJmZ_yBi9BNHckAF',
  'Assets/textures/batik-kawung-light.svg': '1y0_2Jh3HaaAoT_apE8gefb95h1GdNq1d',
  'Assets/textures/batik-parang-dark.svg': '19pjCdDYqEXrQPSi8b-nY0-6nsYLlMj2h',
  'Assets/textures/batik-parang-light.svg': '12r5Wf_J0jxdOzNUUs73malZqvvw0UBnR',
  'Assets/textures/blueprint-reticle-dark.svg': '1yfQhIqXL7dxK_CBwJk071qcU-SgGOdhx',
  'Assets/textures/blueprint-reticle-light.svg': '15jO8n6e2BxnXMG5YNQJfliZNMhunfpxk',

  // Profile
  'Assets/profile/pp_1.png': '1mhRXCfuvytzGpRJPA7g2r_99WFM_kHq3',
  'Assets/profile/pp_2.png': '16UWE-dVRRyZxH3uXOW8FztHP68WlEe4P',
  'Assets/profile/pp_3.png': '1WiOYniRmSktcLetSiQBoZOTPSzBPwCYT',
  'Assets/profile/pp_4.png': '1FNyis_CxgrtSqi1MP0m9SBBIIDdbWaPy',
  'Assets/profile/pp_5.png': '1DpPqzcP1On2id68U4IY2vsBI3tzfOFet',

  // Education
  'Assets/education/college.jpg': '1kS3B4tg8FWhCtlYcxT7kh25LDNnoEckv',
  'Assets/education/school.jpg': '1E61FBdjzVnFUstfIBgK52yu3zWK6WGKc',
  'Assets/education/smp.jpg': '1O9bTZ9EdHfNbiR349fSS5evLF4mkDvfv',

  // Experience
  'Assets/experience/exp_1/1.jpeg': '1vxx7_o3K9fNArqORTul2mkTja2GGZYBS',
  'Assets/experience/exp_1/2.jpeg': '1LG0CHkvNT8-pFIDSm1xAdXnewgP0FQNJ',
  'Assets/experience/exp_1/3.jpeg': '1EfDLHbHfI2pPD-cg2bZM1Vy1VtCimR3N',
  'Assets/experience/exp_1/4.jpeg': '1XNneRN9gO67OKqLMFvdfN9_ezVFD3DM4',

  'Assets/experience/exp_2/1.jpeg': '1Bk2drKCKrTugWs_UwMOy4tEmc2kpBfZV',
  'Assets/experience/exp_2/2.jpeg': '1qMucpXQQIZkzI1Q9vKuAOHqrH5PiI5cH',
  'Assets/experience/exp_2/3.jpeg': '15Xazhlg33lwacnGxtbx6xPpy4frcCx97',
  'Assets/experience/exp_2/4.jpeg': '1mAnWgayPGMqAf1bxRV0-uvlyEoyFrhQF',

  'Assets/experience/exp_3/1.jpg': '1bQ0UY153mg4kjLEEg1TOcmI9hFzdXzzp',
  'Assets/experience/exp_3/2.jpg': '1lrKwD0Fi3OWbXKy3QY29m0-hf2fo2DUz',
  'Assets/experience/exp_3/3.jpg': '1v5s845wx8dHTkMpq1Y4SJNCLP15aqTOm',

  'Assets/experience/exp_12/1.jpeg': '1X38ciGjbu4XTiwn-KtD6ho_RuMZS1KAd',
  'Assets/experience/exp_12/2.jpeg': '1fI76jr_zrPXWpO-_WeFUyjQAYjoIhSQW',

  // Achievements
  'Assets/achievement/ach_1/1.jpeg': '1hgZ2W6UC20a4hCFMFrljaa7sS4xnuf4h',
  'Assets/achievement/ach_1/2.jpeg': '17UZSEIglL9OcKACXXg8u1c6Blot-Vd3p',
  'Assets/achievement/ach_1/3.jpeg': '17khnEMGTZD8kqIHKUoAkyp7RhAzWKAJh',
  'Assets/achievement/ach_1/4.jpeg': '1ciq_RzmZsASOaLpxeu0PHKVH8xI3_p-m',
  'Assets/achievement/ach_1/5.jpeg': '15i48k2ZhPhx0tn0ixMtz3WnDCcv2QUgt',
  'Assets/achievement/ach_1/6.jpeg': '1GRRCKFaizDCsrKOuGmy9KcICqtGbkWJC',
  'Assets/achievement/ach_1/7.jpeg': '1A9eSMbhfEPPiS4m3QTyrDFpPx83QABEK',

  'Assets/achievement/ach_2/1.jpeg': '1etDB83MuDHvmfo0Wnmo_f3qdidelso9s',
  'Assets/achievement/ach_2/2.jpeg': '1ZvrxcSNJ3mVNroxopD-xImW0AZrB_6uD',
  'Assets/achievement/ach_2/3.jpeg': '1PvESnCUG4t9URUNWNYfZcqLYOJn7HFEe',
  'Assets/achievement/ach_2/4.jpeg': '1PlFlniQvz65b-obcAqb-H3VRpioZ04yW',

  'Assets/achievement/ach_3/1.jpeg': '1pt9iLkydGJpM_lj633syW4ytI9EWcfGF',
  'Assets/achievement/ach_3/2.jpeg': '1aIBwmvp-yot5_Uc-a4SDrgo7L2hhYOth',
  'Assets/achievement/ach_3/3.jpeg': '1o9d04uMES36kcXCUMXCHRK488IQMLnao',
  'Assets/achievement/ach_3/4.jpeg': '1nYdfoTl9_cF2zezlSjVS4WVkt3YeIbEM',
  'Assets/achievement/ach_3/5.jpeg': '1Pi4AmCX8lS5xRa8MRcfn1YYljgaqGifM',

  'Assets/achievement/ach_4/1.jpeg': '1yunuPC6-Zu4FBtL2waLpdd6j0QKbAcQ-',
  'Assets/achievement/ach_4/2.jpeg': '1yxyBrw6v27HjASdCBTGF3HD-7ynfha4i',
  'Assets/achievement/ach_4/3.jpeg': '1l78cCRfPyAz79P7aeFlgSs3bAxs17i5Y',
  'Assets/achievement/ach_4/4.jpeg': '1PYkRyHjP9laEH37ktBka4GQNUOM-osms',
  'Assets/achievement/ach_4/5.jpeg': '1_Cf1s_ilOykx2RLMTdaR83aA3CaNCytk',
  'Assets/achievement/ach_4/6.jpeg': '13L0pt_IM-wlpolQZ_wkWqrjEr2mY4KgO',

  'Assets/achievement/ach_5/1.jpeg': '1GHiAgCH5HTiYMlrhAqOK-VkOpx0W9SdA',
  'Assets/achievement/ach_5/2.jpeg': '1JP45jNPQA_6IEAtMOlQK9LzhcRi-ips5',
  'Assets/achievement/ach_5/3.jpeg': '19dJubLFSoVuOR6Kea_LrTtyng5MesMLN',
  'Assets/achievement/ach_5/4.jpeg': '1PY79lv0XIDhBH0QXmO4WXxgDBMDCm8yq',

  'Assets/achievement/ach_6/1.jpeg': '12v7hoYR4x7dsPSmYbkYiQ1JTcQr5gDXS',
  'Assets/achievement/ach_6/2.jpeg': '12R4JnwnPUXfBOo63C3d8ZLcIPBprQIlP',
  'Assets/achievement/ach_6/3.jpeg': '1qRyd-7N5FpHd97KtbiOtu1qWow0HWqiX',
  'Assets/achievement/ach_6/4.jpeg': '1Q3UgSU1nvJZV2iCDFQe7x3ddyZBPcCmO',
  'Assets/achievement/ach_6/5.jpeg': '1iK6DO3Zpnk7Cm3zLJnAfdxvbEp3SC8hl',

  'Assets/achievement/ach_7/1.jpeg': '1u5e7IgNe8cljCkH8Xv9Gw20jecCckiFf',
  'Assets/achievement/ach_7/2.jpeg': '1WJXJkt0K0QHIn-mqgxV5jm4381MVbD9I',
  'Assets/achievement/ach_7/3.jpeg': '1KIXKMbPY006_LXStuaSoAFaUBmKghXnn',
  'Assets/achievement/ach_7/4.jpeg': '1DfNRDOiHMZ-KqL8ffjgGO0FV06sOtRmv',

  'Assets/achievement/ach_9/1.jpeg': '1S0jre2SE4xHdKL7grbtN1brpp3_tdJfD',
  'Assets/achievement/ach_9/2.jpeg': '1280vcB0oKiIRzST6O_6YlRSTehxe-ntu',
  'Assets/achievement/ach_9/3.jpeg': '15Si98NBWEF9fS4-zvocW1elehrJwJcX3',
  'Assets/achievement/ach_9/4.jpeg': '1tX4qI6YbfPHRJNp7z4rNup34HGfIkCeC',

  'Assets/achievement/ach_12/1.jpeg': '1tpPBeyCYCMPB357y1fLNX70ZwHKEeflB',
  'Assets/achievement/ach_12/2.jpeg': '1b4YzAjaxaZ4dpCtgz5aoTuAYq_wgEERa',
  'Assets/achievement/ach_12/3.jpeg': '1PXZYZZgZhdTDMQFhBN9aJ1iDh9VqeyeO',
  'Assets/achievement/ach_12/4.jpeg': '1fRjGPbNSmLJU4RUELJqQUscp3UhnSOBs',
  'Assets/achievement/ach_12/5.jpeg': '1CT-wk9WTnLpv8TmgWtnefAIiCWaXJjzz',
  'Assets/achievement/ach_12/6.jpeg': '1cxdI3SvqeXPF03rqYt93c6_xeHsn1zFZ',
  'Assets/achievement/ach_12/7.jpeg': '1REh_jF3pmhQGtW8wpKzS11vVyIDlOAWE',
  'Assets/achievement/ach_12/8.jpeg': '1Up9_LvIA-tOXi-p0wgylJJxekqM9nCgA',

  'Assets/achievement/ach_13/1.jpeg': '1KHhLs2b7WnMp_iwSA4gLpTfDu5RsA85b',
  'Assets/achievement/ach_13/2.jpeg': '1PJ_0N1KZztSlDgn3NRT0_XSl8St86kP_',
  'Assets/achievement/ach_13/3.jpeg': '1sg6GeSB4HfYvcziCWSvUB4iSHfeAL50U',
  'Assets/achievement/ach_13/4.jpeg': '1kK2R2vuVddn-_y5H-q_j5lXCGdc1G2sc',
  'Assets/achievement/ach_13/5.jpeg': '1TS2_ZqcXAp4vklFru9v0bY9eS17_bizS',
  'Assets/achievement/ach_13/6.jpeg': '1hAZddY2sBQRVPgkmFKDRJs_wUU7_EBOS',

  'Assets/achievement/ach_14/1.jpeg': '1xLQ3bzsXFkfM24I4h3KilAo8O_vAcBcE',
  'Assets/achievement/ach_14/2.jpeg': '15AlV209u50J_RLBiNhYwbr2Pr3_o5Z6F',
  'Assets/achievement/ach_14/3.jpeg': '1qOwtvcBzuEvROMyKibQsEIEWWswYdxrK',

  'Assets/achievement/ach_15/1.jpeg': '1jWD4axqFOojvVJUlIOgN1v5jxs_Vdpyy',
  'Assets/achievement/ach_15/2.jpeg': '19YQqGxWkRWGLQBxR5M4snM3YCKMZASUP',
  'Assets/achievement/ach_15/3.jpeg': '1qjueUtWYlyAAPi6xokafrGmf_8FEQPfU',
  'Assets/achievement/ach_15/4.jpeg': '12xVMXxwMWsLRYuQFKbfc594xN6inJxS6',

  // Projects
  'Assets/project/project_3/1.jpeg': '1SvOPvCF5QjjEF1-O5PIFcoSkfqJNvMcL',
  'Assets/project/project_3/2.jpeg': '1_Q8fI_wi_-MdKYowOtPkKUyVneYE2Avg',
  'Assets/project/project_3/3.jpeg': '1TvB0w0iJPTuSDt-aAdl3Y-93Tev7gsS5',
  'Assets/project/project_3/4.jpeg': '1vSYtVGwVHd2CuSK8nulrScrmgO3YTcPy',
  'Assets/project/project_3/5.jpeg': '1VLwLIaCbVfonoqG-2_7BeZgBj09HFGKJ',
  'Assets/project/project_3/6.jpeg': '15rr0nc_UW1oUgSwqCM9GsrSWTpcsX09c',

  'Assets/project/project_5/1.jpeg': '1A3hDGnLw57nSRCSfv10jgzcZVb1aKcmU',
  'Assets/project/project_5/2.jpeg': '1X-ODujvcoP5kkGEFka_jCsxHJ9bbwEL0',
  'Assets/project/project_5/3.jpeg': '1KzkEs1tVGEr7byjiMrtRYDv26-u-Kehk',

  'Assets/project/project_6/1.jpeg': '1LElfrb-VTKpL1HwURLzQf_SS-PCbZIQ1',
  'Assets/project/project_6/2.jpeg': '1qH27ntBCD3Gh0JDmPqpq9mgUxTdJUkUc',
  'Assets/project/project_6/3.jpeg': '11b0t60Csdt6UzJ54Lrg-_J83xDNs1A5B',
  'Assets/project/project_6/4.jpeg': '1yfN8CyM65XN9zVxlYexUOfjJW2fUovOg'
};

function googleDriveImage(fileId, size = 'w1600') {
  if (!fileId) return '';
  return size
    ? `https://lh3.googleusercontent.com/d/${fileId}=${size}`
    : `https://lh3.googleusercontent.com/d/${fileId}`;
}

function getDriveMediaUrl(assetPath, size = 'w1600') {
  if (!assetPath) return '';
  const normalized = assetPath.replace(/\\/g, '/').replace(/^\.\//, '');
  const key = normalized.startsWith('Assets/') ? normalized : `Assets/${normalized}`;
  const fileId = DRIVE_FILE_IDS[key];
  return fileId ? googleDriveImage(fileId, size) : '';
}

function getDriveFileViewUrl(assetPath) {
  if (!assetPath) return '';
  const normalized = assetPath.replace(/\\/g, '/').replace(/^\.\//, '');
  const key = normalized.startsWith('Assets/') ? normalized : `Assets/${normalized}`;
  const fileId = DRIVE_FILE_IDS[key];
  return fileId ? `https://drive.google.com/file/d/${fileId}/view` : '';
}

window.DRIVE_ASSETS_FOLDER_ID = DRIVE_ASSETS_FOLDER_ID;
window.DRIVE_FILE_IDS = DRIVE_FILE_IDS;
window.googleDriveImage = googleDriveImage;
window.getDriveMediaUrl = getDriveMediaUrl;
window.getDriveFileViewUrl = getDriveFileViewUrl;
