'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const fixedRobot = Object.entries(robot).map(([key, value]) => [value, key]);
  const newRobot = Object.fromEntries(fixedRobot);

  if (Object.keys(newRobot).length < Object.values(robot).length) {
    return null;
  }

  return newRobot;
}

module.exports = inverseRobot;
