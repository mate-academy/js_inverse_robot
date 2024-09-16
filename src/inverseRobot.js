'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const fixedRobot = {};

  for (const prop in robot) {
    if (fixedRobot.hasOwnProperty(robot[prop])) {
      return null;
    } else {
      fixedRobot[robot[prop]] = prop;
    }
  }

  return fixedRobot;
}

module.exports = inverseRobot;
