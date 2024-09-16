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

  for (const key in robot) {
    newRobot[robot[key]] = key;
  }

  const newRobotKeys = Object.keys(newRobot);

  if (robotKeys.length === newRobotKeys.length) {
    return newRobot;
  }

  return null;
}

module.exports = inverseRobot;
