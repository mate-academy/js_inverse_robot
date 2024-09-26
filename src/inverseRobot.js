'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const repairRobot = {};

  for (const detail in robot) {
    if (!repairRobot.hasOwnProperty(robot[detail])) {
      repairRobot[robot[detail]] = detail;
    } else {
      return null;
    }
  }

  return repairRobot;
}

module.exports = inverseRobot;
