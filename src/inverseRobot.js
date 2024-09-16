'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const newRobot = {};
  const robotKeys = Object.keys(robot);
  const robotValues = Object.values(robot);

  for (let i = 0; i < robotKeys.length; i++) {
    if (newRobot[robotValues[i]]) {
      return null;
    }
    newRobot[robotValues[i]] = robotKeys[i];
  }

  return newRobot;
}

module.exports = inverseRobot;
