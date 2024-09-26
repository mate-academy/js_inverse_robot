'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const inversRobot = {};

  for (const key in robot) {
    const priviousVal = robot[key];

    if (inversRobot.hasOwnProperty(priviousVal)) {
      return null;
    }
    inversRobot[priviousVal] = key;
  }

  return inversRobot;
}

module.exports = inverseRobot;
