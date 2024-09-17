'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const newKeys = Object.values(robot);
  const newValues = Object.keys(robot);
  const newRobot = {};

  for (let i = 0; i < newValues.length; i++) {
    if (newKeys.includes(newKeys[i], i + 1)) {
      return null;
    }
    newRobot[newKeys[i]] = newValues[i];
  }

  return newRobot;
}

module.exports = inverseRobot;
