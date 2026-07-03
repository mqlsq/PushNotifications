const path = require('path');
const fs = require('fs');
const { notarize } = require('@electron/notarize');

module.exports = async function (context) {
  if (process.platform !== 'darwin') {
    return;
  }

  console.log('afterSign hook triggered', context);

  const appId = 'com.onmyway133.PushNotifications';
  const appPath = path.join(context.appOutDir, `${context.packager.appInfo.productFilename}.app`);

  if (!fs.existsSync(appPath)) {
    throw new Error('Cannot find application at: ' + appPath);
  }

  console.log(`Notarizing ${appId} found at ${appPath}`);

  try {
    await notarize({
      appPath: appPath,
      appleId: process.env.appleId,
      appleIdPassword: process.env.appleIdPassword,
      teamId: process.env.appleTeamId,
    });
  } catch (error) {
    console.error(error);
  }

  console.log(`Done notarizing ${appId}`);
};
