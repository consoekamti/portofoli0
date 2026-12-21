/* ============================================================
   Google Drive Media Registry — media.js
   Source folder: https://drive.google.com/drive/folders/1SvtRH95EA3wAH-GZV1ptGI65GYcyKNAl
   ============================================================ */

const DRIVE_ASSETS_FOLDER_ID = '1SvtRH95EA3wAH-GZV1ptGI65GYcyKNAl';

const DRIVE_FILE_IDS = {
  // Root
  'Assets/CV_Thompson.pdf': '1b57FQ2BV5-noQffiPbx2XhCdm6w85JPF',
  'Assets/stickman-placeholder.svg': '1MrD54GwWU2-cvSM_G2ikZzhVGCQ4UTn4',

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
  'Assets/experience/exp_12/1.jpeg': '1X38ciGjbu4XTiwn-KtD6ho_RuMZS1KAd',
  'Assets/experience/exp_12/2.jpeg': '1fI76jr_zrPXWpO-_WeFUyjQAYjoIhSQW',

  // Achievements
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
