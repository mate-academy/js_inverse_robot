'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const reversRobot = {};
  for (const key in robot) {
    const keys = key;
    if (reversRobot.hasOwnProperty(robot[key])) {
      return null;
    }
    reversRobot[robot[key]] = keys;
  }
  return reversRobot;
}

module.exports = inverseRobot;
