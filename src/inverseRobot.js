'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const inversesRobot = {};

  for (const key in robot) {
    if (inversesRobot.hasOwnProperty(robot[key])) {
      return null;
    }

    inversesRobot[robot[key]] = key;
  }

  return inversesRobot;
}

module.exports = inverseRobot;
