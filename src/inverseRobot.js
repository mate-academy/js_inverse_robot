'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const inversRobot = {};
  let inverseRobotKey = '';

  for (const key in robot) {
    inverseRobotKey = robot[key];

    if (inversRobot.hasOwnProperty(inverseRobotKey)) {
      return null;
    }
    inversRobot[inverseRobotKey] = key;
  }

  return inversRobot;
}

module.exports = inverseRobot;
