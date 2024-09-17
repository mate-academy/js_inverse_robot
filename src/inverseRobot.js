'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const inversedRobot = {};
  const oldRobotValues = Object.values(robot);
  const oldRobotKeys = Object.keys(robot);

  for (let i = 0; i < oldRobotValues.length; i++) {
    if (inversedRobot.hasOwnProperty(oldRobotValues[i])) {
      return null;
    }

    inversedRobot[oldRobotValues[i]] = oldRobotKeys[i];
  }

  return inversedRobot;
}

module.exports = inverseRobot;
