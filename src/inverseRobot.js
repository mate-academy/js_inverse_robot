'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const invRobot = {};

  for (const key in robot) {
    const invRobotKey = robot[key];
    const invRobotValue = key;

    if (invRobot.hasOwnProperty(invRobotKey)) {
      return null;
    }

    invRobot[invRobotKey] = invRobotValue;
  }

  return invRobot;
}
module.exports = inverseRobot;
