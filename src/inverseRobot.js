'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const robotKeys = Object.keys(robot);
  const robotValues = Object.values(robot);
  const newRobot = {};

  for (let i = 0; i < robotKeys.length; i++) {
    if (newRobot.hasOwnProperty(robotValues[i])) {
      return null;
    } else {
      newRobot[robotValues[i]] = robotKeys[i];
    }
  }

  return newRobot;
}
module.exports = inverseRobot;
