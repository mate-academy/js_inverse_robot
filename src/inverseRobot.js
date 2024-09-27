'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const newRobot = {};

  for (const key in robot) {
    const newRobotKey = robot[key];

    if (newRobot.hasOwnProperty(newRobotKey)) {
      return null;
    }

    newRobot[newRobotKey] = key;
  }

  return newRobot;
}

module.exports = inverseRobot;
