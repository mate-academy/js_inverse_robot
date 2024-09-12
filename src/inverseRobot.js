'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const properRobot = {};

  for (const key in robot) {
    if (properRobot.hasOwnProperty(robot[key])) {
      return null;
    }
    properRobot[robot[key]] = key;
  }

  return properRobot;
}

module.exports = inverseRobot;
