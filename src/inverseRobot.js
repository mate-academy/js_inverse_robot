'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const inversedRobot = {};

  for (const key of Object.keys(robot)) {
    if (inversedRobot.hasOwnProperty(robot[key])) {
      return null;
    }

    inversedRobot[robot[key]] = key;
  }

  return inversedRobot;
}

module.exports = inverseRobot;
