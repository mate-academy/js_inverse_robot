'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const repaired = {};

  const robotValues = Object.values(robot);
  const robotUniqueValues = new Set(robotValues);

  if (robotUniqueValues.size !== robotValues.length) {
    return null;
  }

  for (const [key, value] of Object.entries(robot)) {
    repaired[value] = key;
  }

  return repaired;
}

module.exports = inverseRobot;
