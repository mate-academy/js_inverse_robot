'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const inversedValues = {};

  for (const options in robot) {
    if (robot[options] in inversedValues) {
      return null;
    }

    inversedValues[robot[options]] = options;
  }

  return inversedValues;
}

module.exports = inverseRobot;
