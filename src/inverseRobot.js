'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const invertedRobot = {};

  for (const key in robot) {
    if (!invertedRobot.hasOwnProperty(robot[key])) {
      invertedRobot[robot[key]] = key;
    } else {
      return null;
    }
  }

  return invertedRobot;
}

module.exports = inverseRobot;
