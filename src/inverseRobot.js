'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const inversedRobot = {};

  for (const key in robot) {
    if (inversedRobot[robot[key]] === undefined) {
      inversedRobot[robot[key]] = key;
    } else {
      return null;
    }
  }

  return inversedRobot;
}

module.exports = inverseRobot;
