'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const resultInverseRobot = {};

  for (const [key, value] of Object.entries(robot)) {
    if (resultInverseRobot[value]) {
      return null;
    }
    resultInverseRobot[value] = key;
  }

  return resultInverseRobot;
}

module.exports = inverseRobot;
