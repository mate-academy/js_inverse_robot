'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const reversRobot = {};

  for (const key in robot) {
    if (robot[key] in reversRobot) {
      return null;
    }
    reversRobot[robot[key]] = key;
  }

  // write code here
  return reversRobot;
}

module.exports = inverseRobot;
