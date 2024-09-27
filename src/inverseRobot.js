'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const inversus = {};

  for (const key in robot) {
    if (robot[key] in inversus) {
      return null;
    }

    inversus[robot[key]] = key;
  }

  return inversus;
}

module.exports = inverseRobot;
