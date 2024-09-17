'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const newRobot = {};

  for (const key in robot) {
    const valueForNewRobot = key;
    const keyForNewRobot = robot[key];

    if (newRobot[keyForNewRobot] === undefined) {
      newRobot[keyForNewRobot] = valueForNewRobot;
    } else {
      return null;
    }
  }

  return newRobot;
}

module.exports = inverseRobot;
