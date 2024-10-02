'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const robotValues = Object.values(robot);
  const robotUniqueValues = new Set(robotValues);
  const repairedRobot = {};

  if (robotUniqueValues.size !== robotValues.length) {
    return null;
  }

  for (const [key, value] of Object.entries(robot)) {
    repairedRobot[value] = key;
  }

  return repairedRobot;
}

module.exports = inverseRobot;
