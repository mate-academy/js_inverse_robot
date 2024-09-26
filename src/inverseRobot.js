'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const secondRobot = {};

  for (const key in robot) {
    if (robot.hasOwnProperty(secondRobot[robot[key]])) {
      return null;
    }

    secondRobot[robot[key]] = key;
  }

  return secondRobot;
}

module.exports = inverseRobot;
