'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const inversedRobot = {};
  let prevValue = '';

  for (const key in robot) {
    prevValue = key;

    if (Object.prototype.hasOwnProperty.call(inversedRobot, [robot[key]])) {
      return null;
    }
    inversedRobot[robot[key]] = prevValue;
  }

  return inversedRobot;
}

module.exports = inverseRobot;
