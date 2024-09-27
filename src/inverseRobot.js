'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  if (robot === {}) {
    return;
  }

  const fixedRobot = {};
  const keys = Object.values(robot);
  const values = Object.keys(robot);

  for (let i = 0; i < keys.length; i++) {
    if (fixedRobot.hasOwnProperty(keys[i])) {
      return null;
    }
    fixedRobot[keys[i]] = values[i];
  }

  return fixedRobot;
}

module.exports = inverseRobot;
