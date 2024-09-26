'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const robotKeys = Object.values(robot);
  const robotValues = Object.keys(robot);
  const invertedRobot = {};

  for (let i = 0; i < robotKeys.length; i++) {
    if (invertedRobot.hasOwnProperty(robotKeys[i])) {
      return null;
    }

    invertedRobot[robotKeys[i]] = robotValues[i];
  }

  return invertedRobot;
}

module.exports = inverseRobot;
