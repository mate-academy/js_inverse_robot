'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const uniqueKeys = Object.keys(robot).reverse();
  const uniqueValues = Object.values(robot).reverse();

  const inversedRobor = {};

  for (let i = 0; i < uniqueKeys.length; i++) {
    if (uniqueValues[i] in inversedRobor) {
      return null;
    } else {
      inversedRobor[uniqueValues[i]] = uniqueKeys[i];
    }
  }

  return inversedRobor;
}

module.exports = inverseRobot;
