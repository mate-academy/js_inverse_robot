'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const rightRobot = {};

  for (const detail in robot) {
    if (rightRobot.hasOwnProperty(robot[detail])) {
      return null;
    }
    rightRobot[robot[detail]] = detail;
  }

  return rightRobot;
}

module.exports = inverseRobot;
