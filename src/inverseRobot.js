'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const inversedRobot = {};

  for (const itemRobot in robot) {
    if (inversedRobot.hasOwnProperty(robot[itemRobot])) {
      return null;
    }
    inversedRobot[robot[itemRobot]] = itemRobot;
  }

  return inversedRobot;
}

module.exports = inverseRobot;
