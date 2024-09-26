'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const robotValues = Object.values(robot);
  const uniqueRobotValues = new Set(robotValues);
  const inversedRobot = {};

  if (robotValues.length !== uniqueRobotValues.size) {
    return null;
  }

  for (const [key, value] of Object.entries(robot)) {
    inversedRobot[value] = key;
  }

  return inversedRobot;
}

module.exports = inverseRobot;
