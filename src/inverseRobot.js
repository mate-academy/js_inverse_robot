'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const fixedRobot = {};

  for (const key in robot) {
    if (!fixedRobot.hasOwnProperty(robot[key])) {
      fixedRobot[robot[key]] = key;
    } else {
      return null;
    }
  }

  return fixedRobot;
}

module.exports = inverseRobot;
