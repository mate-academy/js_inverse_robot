'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const arrayOfProperties = Object.values(robot);
  const inversedRobot = {};
  const differentProperties = new Set(arrayOfProperties).size;

  if (arrayOfProperties.length !== differentProperties) {
    return null;
  }

  for (const property in robot) {
    inversedRobot[robot[property]] = property;
  }

  return inversedRobot;
}

module.exports = inverseRobot;
