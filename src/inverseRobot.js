'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  let inversus = {};

  for (const key in robot) {
    if (robot[key] in inversus) {
      inversus = null;

      return inversus;
    }

    inversus[robot[key]] = key;
  }

  return inversus;
}

module.exports = inverseRobot;
