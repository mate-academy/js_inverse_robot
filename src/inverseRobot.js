'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const inversResult = {};

  for (const key in robot) {
    if (inversResult[robot[key]]) {
      return null;
    } else {
      inversResult[robot[key]] = key;
    }
  }

  return inversResult;
}

module.exports = inverseRobot;
