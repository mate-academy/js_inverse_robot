'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const inversedRobot = {};
  let key;

  for (const detail in robot) {
    if (!inversedRobot.hasOwnProperty(robot[detail])) {
      key = robot[detail];
      inversedRobot[key] = detail;
    } else {
      return null;
    }
  }

  return inversedRobot;
}

module.exports = inverseRobot;
