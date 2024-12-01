'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const normalRobot = {};

  for (const i in robot) {
    if (normalRobot.hasOwnProperty(robot[i])) {
      return null;
    }
    normalRobot[robot[i]] = i;
  }

  return normalRobot;
}

module.exports = inverseRobot;
