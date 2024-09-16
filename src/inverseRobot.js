'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const resRobot = {};

  for (const key in robot) {
    if (resRobot.hasOwnProperty(robot[key])) {
      return null;
    } else {
      resRobot[robot[key]] = key;
    }
  }

  return resRobot;
}

module.exports = inverseRobot;
