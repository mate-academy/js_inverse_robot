'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const invRob = {};

  for (const i in robot) {
    if (robot[i] in invRob) {
      return null;
    }
    invRob[robot[i]] = i;
  }

  return invRob;
}

module.exports = inverseRobot;
