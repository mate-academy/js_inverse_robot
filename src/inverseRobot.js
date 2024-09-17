'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const inversedProperties = {};

  for (const key in robot) {
    if (inversedProperties.hasOwnProperty(robot[key])) {
      return null;
    }

    inversedProperties[robot[key]] = key;
  }

  return inversedProperties;
}

module.exports = inverseRobot;
