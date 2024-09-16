'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const robotKeys = Object.keys(robot);
  const robotValues = Object.values(robot);
  const inversedRobot = {};

  for (let i = 0; i < robotKeys.length; i++) {
    if (Object.prototype.hasOwnProperty.call(inversedRobot, robotValues[i])) {
      return null;
    } else {
      inversedRobot[robotValues[i]] = robotKeys[i];
    }
  }

  return inversedRobot;
}

module.exports = inverseRobot;
