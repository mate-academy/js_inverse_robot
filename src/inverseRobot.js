'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const inversedRobot = {};

  //
  for (const i in robot) {
    if (inversedRobot.hasOwnProperty(robot[i]) === true) {
      return null;
    } else {
      inversedRobot[robot[i]] = i;
    }
  }

  return inversedRobot;
}

module.exports = inverseRobot;
