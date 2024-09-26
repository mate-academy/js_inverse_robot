'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const newRobot = {};

  for (const el in robot) {
    const robotProp = robot[el];

    if (newRobot[robotProp]) {
      return null;
    }
    newRobot[robotProp] = el;
  }

  return newRobot;
}

module.exports = inverseRobot;
