'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const fixedRobot = {};

  for (const key in robot) {
    const fixedRobotKey = robot[key];

    if (fixedRobot.hasOwnProperty(fixedRobotKey)) {
      return null;
    }

    fixedRobot[fixedRobotKey] = key;
  }

  return fixedRobot;
}

module.exports = inverseRobot;
