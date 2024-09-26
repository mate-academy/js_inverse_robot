'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const newRobot = {};
  const robotValues = Object.values(robot);
  const robotKeys = Object.keys(robot);
  const uniqueRobotValues = new Set(robotValues);

  if (uniqueRobotValues.size < robotValues.length) {
    return null;
  }

  for (let i = 0; i < robotValues.length; i++) {
    newRobot[robotValues[i]] = robotKeys[i];
  }

  return newRobot;
}

module.exports = inverseRobot;
